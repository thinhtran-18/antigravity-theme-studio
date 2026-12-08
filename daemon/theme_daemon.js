#!/usr/bin/env node
'use strict';

/**
 * Antigravity Custom Theme Daemon (Windows / macOS / Linux)
 * Connects to Antigravity CDP (DevToolsActivePort), injects dist/theme_payload.js,
 * persists user theme preferences in theme_config.json, and hot-reloads on rebuild.
 */

const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

if (typeof globalThis.WebSocket !== 'function') {
    console.error('[theme-daemon] Node.js >= 22 with built-in WebSocket is required.');
    process.exit(1);
}

const ROOT_DIR = path.resolve(__dirname, '..');
const PID_FILE = path.join(ROOT_DIR, 'daemon.pid');
const CONFIG_FILE = process.env.AGY_CONFIG_PATH || path.join(ROOT_DIR, 'theme_config.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PAYLOAD_PATH = path.join(DIST_DIR, 'theme_payload.js');
const LOG_FILE = path.join(ROOT_DIR, 'daemon.log');
const BRAIN_DIR = path.join(os.homedir(), '.gemini', 'antigravity', 'brain');
const DEFAULT_CONFIG = {};

const WINDOW_5H_MS = 5 * 60 * 60 * 1000;
const WINDOW_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const transcriptCache = new Map();

function getModelContextLimit(modelName) {
    const m = String(modelName || '').toLowerCase();
    if (m.includes('claude')) return 200000;
    if (m.includes('gemini')) return 1000000;
    return 1000000;
}

function parseTranscriptFile(filePath) {
    let st;
    try {
        st = fs.statSync(filePath);
    } catch (_) {
        transcriptCache.delete(filePath);
        return null;
    }
    const cached = transcriptCache.get(filePath);
    if (cached && cached.mtimeMs === st.mtimeMs && cached.size === st.size) {
        return cached;
    }
    const entries = [];
    let lastContext = null;
    let turns = 0;
    try {
        const raw = fs.readFileSync(filePath, 'utf8');
        const lines = raw.split('\n');
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (!line || !line.includes('PLANNER_RESPONSE')) continue;
            try {
                const obj = JSON.parse(line);
                if (obj.type !== 'PLANNER_RESPONSE') continue;
                const model = String(obj.model || '');
                const input = Number(obj.input_tokens) || 0;
                const cacheRead = Number(obj.cache_read_tokens) || 0;
                const output = Number(obj.output_tokens) || 0;
                const ts = Date.parse(obj.created_at || '');
                turns++;
                if (input > 0 || cacheRead > 0 || output > 0) {
                    lastContext = {
                        model,
                        input,
                        cacheRead,
                        output,
                        total: input + cacheRead + output,
                        ts: Number.isFinite(ts) ? ts : st.mtimeMs,
                        turns,
                    };
                }
                if (Number.isFinite(ts) && /gemini/i.test(model)) {
                    entries.push({ ts, model, input, cacheRead, output });
                }
            } catch (_) {}
        }
    } catch (_) {
        return null;
    }
    const record = { mtimeMs: st.mtimeMs, size: st.size, entries, lastContext };
    transcriptCache.set(filePath, record);
    return record;
}

function extractConversationIdFromUrl(urlStr) {
    const m = String(urlStr || '').match(/\/c\/([a-f0-9-]{8,64})/i);
    return m ? m[1] : '';
}

function collectTelemetry(conversationId) {
    const now = Date.now();
    const cutoff5h = now - WINDOW_5H_MS;
    const cutoffWeek = now - WINDOW_WEEK_MS;

    const q5 = { turns: 0, totalTokens: 0, activeTokens: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, oldestTs: 0 };
    const qw = { turns: 0, totalTokens: 0, activeTokens: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, oldestTs: 0 };

    try {
        if (fs.existsSync(BRAIN_DIR)) {
            const dirs = fs.readdirSync(BRAIN_DIR);
            for (let i = 0; i < dirs.length; i++) {
                const fPath = path.join(BRAIN_DIR, dirs[i], '.system_generated', 'logs', 'transcript.jsonl');
                let st;
                try {
                    st = fs.statSync(fPath);
                } catch (_) {
                    continue;
                }
                if (st.mtimeMs < cutoffWeek) continue;
                const rec = parseTranscriptFile(fPath);
                if (!rec || !rec.entries.length) continue;
                for (let j = 0; j < rec.entries.length; j++) {
                    const e = rec.entries[j];
                    if (e.ts < cutoffWeek) continue;
                    const active = e.input + e.output;
                    const total = active + e.cacheRead;
                    qw.turns++;
                    qw.inputTokens += e.input;
                    qw.outputTokens += e.output;
                    qw.cacheReadTokens += e.cacheRead;
                    qw.activeTokens += active;
                    qw.totalTokens += total;
                    if (!qw.oldestTs || e.ts < qw.oldestTs) qw.oldestTs = e.ts;

                    if (e.ts >= cutoff5h) {
                        q5.turns++;
                        q5.inputTokens += e.input;
                        q5.outputTokens += e.output;
                        q5.cacheReadTokens += e.cacheRead;
                        q5.activeTokens += active;
                        q5.totalTokens += total;
                        if (!q5.oldestTs || e.ts < q5.oldestTs) q5.oldestTs = e.ts;
                    }
                }
            }
        }
    } catch (err) {
        log(`Telemetry scan error: ${err.message}`);
    }

    q5.resetInMs = q5.oldestTs ? Math.max(0, q5.oldestTs + WINDOW_5H_MS - now) : 0;
    qw.resetInMs = qw.oldestTs ? Math.max(0, qw.oldestTs + WINDOW_WEEK_MS - now) : 0;

    let context = null;
    if (conversationId && /^[a-f0-9-]{8,64}$/i.test(conversationId)) {
        const convPath = path.join(BRAIN_DIR, conversationId, '.system_generated', 'logs', 'transcript.jsonl');
        const rec = parseTranscriptFile(convPath);
        if (rec && rec.lastContext) {
            const lc = rec.lastContext;
            const maxTokens = getModelContextLimit(lc.model);
            context = {
                conversationId,
                model: lc.model,
                input: lc.input,
                cacheRead: lc.cacheRead,
                output: lc.output,
                total: lc.total,
                maxTokens,
                pct: Math.min(100, Math.round((lc.total / maxTokens) * 1000) / 10),
                turns: lc.turns,
                updatedAt: lc.ts,
            };
        } else {
            context = {
                conversationId,
                model: '',
                input: 0,
                cacheRead: 0,
                output: 0,
                total: 0,
                maxTokens: 1000000,
                pct: 0,
                turns: 0,
                updatedAt: now,
            };
        }
    }

    return {
        updatedAt: now,
        quota5h: q5,
        quotaWeek: qw,
        context,
    };
}

function resolvePortFile() {
    if (process.env.AGY_PORT_FILE) {
        return process.env.AGY_PORT_FILE;
    }

    const home = os.homedir();
    let candidates;
    if (process.platform === 'win32') {
        const appData = process.env.APPDATA || path.join(home, 'AppData', 'Roaming');
        candidates = [
            path.join(appData, 'antigravity', 'DevToolsActivePort'),
            path.join(appData, 'Antigravity', 'DevToolsActivePort'),
        ];
    } else if (process.platform === 'darwin') {
        const appSupport = path.join(home, 'Library', 'Application Support');
        candidates = [
            path.join(appSupport, 'antigravity', 'DevToolsActivePort'),
            path.join(appSupport, 'Antigravity', 'DevToolsActivePort'),
        ];
    } else {
        const xdgConfig = process.env.XDG_CONFIG_HOME || path.join(home, '.config');
        candidates = [
            path.join(xdgConfig, 'antigravity', 'DevToolsActivePort'),
            path.join(xdgConfig, 'Antigravity', 'DevToolsActivePort'),
        ];
    }

    return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}

function log(msg) {
    const line = `[${new Date().toISOString()}] ${msg}\n`;
    try {
        if (fs.existsSync(LOG_FILE) && fs.statSync(LOG_FILE).size > 512 * 1024) {
            fs.writeFileSync(LOG_FILE, '');
        }
        fs.appendFileSync(LOG_FILE, line);
    } catch (_) {}
    if (process.stdout.isTTY || process.env.AGY_DAEMON_STDOUT === '1') {
        process.stdout.write(line);
    }
}

function isPidAlive(pid) {
    try {
        process.kill(pid, 0);
        return true;
    } catch (_) {
        return false;
    }
}

function acquirePidLock() {
    if (fs.existsSync(PID_FILE)) {
        const existingPid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
        if (existingPid && existingPid !== process.pid && isPidAlive(existingPid)) {
            log(`Another daemon instance is already running (PID ${existingPid}). Exiting.`);
            process.exit(0);
        }
    }
    fs.writeFileSync(PID_FILE, String(process.pid), 'utf8');
}

function removePidLock() {
    try {
        if (fs.existsSync(PID_FILE)) {
            const pid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
            if (pid === process.pid) {
                fs.unlinkSync(PID_FILE);
            }
        }
    } catch (_) {}
}

function readConfig() {
    try {
        if (fs.existsSync(CONFIG_FILE)) {
            const parsed = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
            if (parsed && typeof parsed === 'object') {
                return { ...DEFAULT_CONFIG, ...parsed };
            }
        }
    } catch (err) {
        log(`Failed reading theme_config.json: ${err.message}`);
    }
    return { ...DEFAULT_CONFIG };
}

function saveConfig(next) {
    try {
        const merged = { ...readConfig(), ...next };
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf8');
        return merged;
    } catch (err) {
        log(`Failed saving theme_config.json: ${err.message}`);
        return null;
    }
}

let missingPayloadLogged = false;
function buildInjectedSource() {
    if (!fs.existsSync(PAYLOAD_PATH)) {
        if (!missingPayloadLogged) {
            log(`Payload not built yet (${PAYLOAD_PATH}). Run: python scripts/build_payload.py`);
            missingPayloadLogged = true;
        }
        return null;
    }
    missingPayloadLogged = false;

    const cfgJson = JSON.stringify(readConfig());
    const payloadCode = fs.readFileSync(PAYLOAD_PATH, 'utf8');
    return `window.__AGY_INITIAL_CONFIG__ = ${cfgJson};\n${payloadCode}`;
}

function getPortInfo() {
    const portFile = resolvePortFile();
    if (!fs.existsSync(portFile)) return null;
    const lines = fs
        .readFileSync(portFile, 'utf8')
        .trim()
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    const port = parseInt(lines[0], 10);
    if (!Number.isFinite(port) || port <= 0) return null;
    return { port, token: lines[1] || '' };
}

function fetchJson(url) {
    return new Promise((resolve, reject) => {
        const req = http.get(url, { timeout: 2000 }, (res) => {
            let body = '';
            res.on('data', (chunk) => {
                body += chunk;
            });
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body));
                } catch (err) {
                    reject(err);
                }
            });
        });
        req.on('timeout', () => req.destroy(new Error('HTTP timeout')));
        req.on('error', reject);
    });
}

const sessions = new Map();
let lastPort = null;
let reloadTimer = null;

function createSession(target) {
    const ws = new globalThis.WebSocket(target.webSocketDebuggerUrl);
    let nextId = 1;
    const pending = new Map();
    const session = { id: target.id, ws, target };
    sessions.set(target.id, session);

    function send(method, params = {}) {
        return new Promise((resolve, reject) => {
            if (ws.readyState !== 1) {
                reject(new Error('WebSocket is not open'));
                return;
            }
            const id = nextId++;
            pending.set(id, { resolve, reject });
            ws.send(JSON.stringify({ id, method, params }));
        });
    }

    session.preloadScriptId = null;

    async function syncPreloadScript(src) {
        try {
            if (session.preloadScriptId) {
                await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: session.preloadScriptId }).catch(() => {});
                session.preloadScriptId = null;
            }
            const res = await send('Page.addScriptToEvaluateOnNewDocument', { source: src });
            if (res && res.identifier) {
                session.preloadScriptId = res.identifier;
            }
        } catch (_) {}
    }

    session.lastConvId = extractConversationIdFromUrl(target.url);

    session.pushTelemetry = async (convIdOverride) => {
        try {
            const convId = convIdOverride || session.lastConvId || '';
            const data = collectTelemetry(convId);
            const expr = `window.__AGY_TELEMETRY__ = ${JSON.stringify(data)}; if (typeof window.__AGY_ON_TELEMETRY__ === 'function') window.__AGY_ON_TELEMETRY__(window.__AGY_TELEMETRY__);`;
            await send('Runtime.evaluate', { expression: expr, awaitPromise: false });
        } catch (_) {}
    };

    session.reinject = async () => {
        const src = buildInjectedSource();
        if (!src) return;
        await syncPreloadScript(src);
        try {
            await send('Runtime.evaluate', { expression: src, awaitPromise: false });
            await session.pushTelemetry();
        } catch (_) {}
    };

    ws.addEventListener('message', async (event) => {
        let msg;
        try {
            msg = JSON.parse(String(event.data));
        } catch (_) {
            return;
        }

        if (msg.id && pending.has(msg.id)) {
            const p = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) p.reject(new Error(msg.error.message || 'CDP error'));
            else p.resolve(msg.result);
            return;
        }

        if (msg.method === 'Runtime.bindingCalled' && msg.params && msg.params.name === 'agySaveThemeConfig') {
            try {
                const payload = JSON.parse(msg.params.payload || '{}');
                saveConfig(payload);
                for (const other of sessions.values()) {
                    if (other.id !== target.id) {
                        other.reinject();
                    }
                }
            } catch (err) {
                log(`Config binding error: ${err.message}`);
            }
            return;
        }

        if (msg.method === 'Runtime.bindingCalled' && msg.params && msg.params.name === 'agyRequestTelemetry') {
            try {
                const payload = JSON.parse(msg.params.payload || '{}');
                if (payload && typeof payload.conversationId === 'string') {
                    session.lastConvId = payload.conversationId;
                }
                await session.pushTelemetry(session.lastConvId);
            } catch (err) {
                log(`Telemetry binding error: ${err.message}`);
            }
            return;
        }

        if (msg.method === 'Page.frameNavigated' && msg.params && msg.params.frame && !msg.params.frame.parentId) {
            if (msg.params.frame.url) {
                session.lastConvId = extractConversationIdFromUrl(msg.params.frame.url);
            }
            await session.reinject();
        }
    });

    ws.addEventListener('open', async () => {
        try {
            await send('Page.enable');
            await send('Runtime.enable');
            try {
                await send('Runtime.addBinding', { name: 'agySaveThemeConfig' });
            } catch (_) {}
            try {
                await send('Runtime.addBinding', { name: 'agyRequestTelemetry' });
            } catch (_) {}

            const src = buildInjectedSource();
            if (src) {
                await syncPreloadScript(src);
                await send('Runtime.evaluate', { expression: src, awaitPromise: false });
                await session.pushTelemetry();
            }
            log(`Attached target ${target.id} (${target.url})`);
        } catch (err) {
            log(`Attach error for ${target.id}: ${err.message}`);
        }
    });

    const cleanup = () => {
        for (const p of pending.values()) {
            p.reject(new Error('WebSocket closed'));
        }
        pending.clear();
        sessions.delete(target.id);
    };
    ws.addEventListener('close', cleanup);
    ws.addEventListener('error', cleanup);
}

let isScanning = false;
let scanTimer = null;
const SCAN_ACTIVE_MS = 2000;
const SCAN_IDLE_MS = 4000;

function scheduleNextScan(delayMs) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scanPages, delayMs);
}

async function scanPages() {
    if (isScanning) return;
    isScanning = true;
    let nextDelay = SCAN_IDLE_MS;
    try {
    const info = getPortInfo();
    if (!info) return;
    nextDelay = SCAN_ACTIVE_MS;

    if (lastPort !== null && lastPort !== info.port) {
        for (const s of sessions.values()) {
            try {
                s.ws.close();
            } catch (_) {}
        }
        sessions.clear();
    }
    lastPort = info.port;

    let targets;
    try {
        targets = await fetchJson(`http://127.0.0.1:${info.port}/json`);
    } catch (_) {
        return;
    }
    if (!Array.isArray(targets)) return;

    const pages = targets.filter((t) => {
        if (!t || t.type !== 'page' || !t.webSocketDebuggerUrl) return false;
        const url = String(t.url || '');
        if (url.startsWith('devtools://') || url.startsWith('chrome-extension://')) return false;
        return url.includes('127.0.0.1') || url.includes('workbench') || url.includes('launchpad');
    });

    const liveIds = new Set(pages.map((p) => p.id));
    for (const [id, session] of sessions.entries()) {
        if (!liveIds.has(id)) {
            try {
                session.ws.close();
            } catch (_) {}
            sessions.delete(id);
        }
    }

    for (const page of pages) {
        if (!sessions.has(page.id)) {
            createSession(page);
        }
    }
    } finally {
        isScanning = false;
        scheduleNextScan(nextDelay);
    }
}

function watchPayload() {
    try {
        if (!fs.existsSync(DIST_DIR)) {
            fs.mkdirSync(DIST_DIR, { recursive: true });
        }
        fs.watch(DIST_DIR, (_eventType, filename) => {
            if (filename && filename !== 'theme_payload.js') return;
            clearTimeout(reloadTimer);
            reloadTimer = setTimeout(() => {
                log('Detected dist/theme_payload.js update; hot-reloading attached pages.');
                for (const s of sessions.values()) {
                    s.reinject();
                }
            }, 250);
        });
    } catch (err) {
        log(`fs.watch skipped: ${err.message}`);
    }
}

let telemetryTimer = null;
function startTelemetryLoop() {
    if (telemetryTimer) clearInterval(telemetryTimer);
    telemetryTimer = setInterval(() => {
        if (sessions.size === 0) return;
        for (const s of sessions.values()) {
            s.pushTelemetry();
        }
    }, 5000);
}

function shutdown(signal) {
    log(`Shutting down on ${signal}.`);
    if (scanTimer) clearTimeout(scanTimer);
    if (telemetryTimer) clearInterval(telemetryTimer);
    for (const s of sessions.values()) {
        try {
            s.ws.close();
        } catch (_) {}
    }
    sessions.clear();
    removePidLock();
    process.exit(0);
}

acquirePidLock();
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('exit', removePidLock);

log(`Theme daemon started (PID ${process.pid}, platform=${process.platform}, portFile=${resolvePortFile()}).`);
watchPayload();
startTelemetryLoop();
scanPages();
