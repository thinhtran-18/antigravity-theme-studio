# Antigravity Theme Studio

Custom glassmorphic theme engine & live UI enhancer for **Google Antigravity** — featuring 120fps zero-live-blur themes, animated wallpaper blink & chibi overlays, live **Gemini 5h / Weekly Quota `%` + reset countdowns**, and a real-time **Session Context Window** meter right inside the composer bar.

Packaged as both a standalone cross-platform CDP daemon (zero `npm install`, zero binary patching) and a drop-in **Antigravity AI Agent Skill** (`SKILL.md`).

![Antigravity Theme Studio Preview](docs/preview.png)

---

## Key Features

### 1. Live Composer Status Bar (Quota & Context Window)
Rendered horizontally right beside the model selector in the composer footer:

- **Gemini 5h Quota (`5h 97% [bar] 1h41m`):**
  - Reads live `remainingFraction` & `resetTime` directly from Antigravity's in-page React state.
  - Displays `% left`, color-coded mini progress bar (green / amber / red), and real-time reset countdown.
  - Automatically hides when a non-Gemini model (e.g., Claude) is selected.
- **Gemini Weekly Quota (`Wk 60% [bar] 4d10h`):**
  - Passively syncs exact `Weekly Limit Remaining` `%` & reset countdown from **Settings → Models** (or the Usage popover) and persists it in `theme_config.json`.
  - Automatically hides for Claude/non-Gemini models.
- **Session Context Window (`Ctx 204k/1M [bar]`):**
  - Reads exact `input_tokens + cache_read_tokens + output_tokens` for the active conversation from local `transcript.jsonl` (mtime-cached, `<1ms`).
  - Color-shifts at `>= 60%` (amber) and `>= 85%` (red, with `/compact` reminder).
- **Detail Popover & Toggles:**
  - Click any pill to view full token breakdown (`Input · Cache · Output · turns`), reset countdowns, 1-click **Đồng bộ Models**, and quick jump to **Custom Theme Studio**.
  - Toggle each of the 3 pills individually (`Quota 5h`, `Quota Week`, `Context Window`) or all at once inside **Custom Theme Studio**.

### 2. Custom Theme Studio (120fps Zero Live Blur)
- **Zero Live Blur Architecture:** Uses pre-baked offscreen canvas frosted glass (`syncPrebakedGlass`) instead of CSS `backdrop-filter: blur(...)`, keeping Electron scrolling smooth at 60–120fps.
- **Wallpaper Resolution & Sharpening:** Offscreen high-quality resampler + Unsharp Mask sharpener (720p, 1080p, 2K, 4K, Original) with live dimension badge.
- **3 Built-in Theme Presets:**
  - `Celestial Violet Gold` — 2K artwork with optional **natural eye-blink animation** overlay and violet-gold SVG flourishes.
  - `WLOP Cosmic` — 2K starlight wallpaper with cosmic SVG ornaments.
  - `Midnight Obsidian` — Ultra-light pure-CSS gradient preset (no wallpaper image).
- **Split-Browser Safe:** Automatically cuts an `evenodd` `clip-path` hole around Antigravity's embedded split browser (`data-has-browser-hole`) so web pages stay sharp and untinted.
- **Chat Avatars & Chibi Animations:** Custom User & AI Agent circular/rounded avatars (auto-compressed WebP, adjustable size & corner radius) plus animated Chibi badges (`chat` & `working` modes with independent scale sliders).
- **Mix & Match Bubbles & Composer Frames:** Pick User Chat Bubble styles independently from the active wallpaper, plus 4 composer frame styles (`Synced Ornament`, `Amber Gold Double Border`, `Translucent Crystal Glass`, `Minimal Clean`).
- **Config Export / Import JSON & Reset:** Share or back up your entire setup as JSON.

---

## Prerequisites

- **Google Antigravity** running with CDP debugging enabled (`--remote-debugging-port=0` → `DevToolsActivePort`).
- **Node.js >= 22** (uses built-in `globalThis.WebSocket`, no `npm install` required).
- **Python 3.9+** (`Pillow` optional, recommended for auto-compressing >2K custom wallpapers to WebP).

---

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/thinhtran-18/antigravity-theme-studio.git
cd antigravity-theme-studio
```

### 2. Build the Runtime Payload

```bash
python scripts/build_payload.py
```

Compiles `themes/themes.json`, `themes/assets/*`, and `engine/core.js` into gitignored `dist/theme_payload.js`.

### 3. Install & Run the Background Daemon

**Windows (1-Click or PowerShell):**

Double-click **`agy-theme.bat`** (builds payload if missing, patches `--remote-debugging-port=0` onto Antigravity shortcuts, registers Startup, and starts the hidden daemon), or run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1
```

Pass `-NoStartup` to run only for the current session without adding a Windows Startup shortcut.

**macOS / Linux (Bash):**

```bash
bash scripts/install-unix.sh
```

- **macOS:** installs `~/Library/LaunchAgents/io.antigravity.custom-theme.plist`.
- **Linux:** installs a `systemd --user` service (or falls back to `nohup`).
- Use `--foreground`, `stop`, or `status` for manual control.

### 4. Sync Weekly Quota Once

1. The **`5h`** and **`Ctx`** pills populate automatically on attach.
2. Click **`Wk --%`** → **Đồng bộ Models** (or open **Settings → Models** once) so `Wk` captures your current Gemini `Weekly Limit Remaining` `%` and reset countdown.

### 5. Verify Live via CDP

```bash
node scripts/verify_cdp.js
```

Confirms `themeActive: true`, `hasLiveBlurRule: false`, and active composer/sidebar injection.

### 6. Uninstall Cleanly

```bash
node scripts/uninstall.js
```

Stops the daemon, removes Startup/LaunchAgent/systemd entries, and immediately restores Antigravity's default UI on open windows.

---

## Troubleshooting (After Antigravity Updates)

Antigravity v2.33.0+ requires `--remote-debugging-port=0` to expose `DevToolsActivePort`, and auto-updates can reset shortcuts:

- **Windows:** Re-run `powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1`, fully **Quit** Antigravity from the System Tray, and reopen it from the **Start Menu** (re-pin Taskbar icon from Start Menu if pinned).
- **macOS / Linux:** Launch Antigravity with `--remote-debugging-port=0` (or set `AGY_PORT_FILE=/path/to/DevToolsActivePort`).

---

## Use as an Antigravity Agent Skill

Clone or copy this repo into:
- Global skills: `~/.gemini/config/skills/antigravity-custom-theme/`
- Or workspace skills: `.agents/skills/antigravity-custom-theme/`

Then ask Antigravity with any wallpaper image and mood (e.g., *"Use `antigravity-custom-theme` to create a dark emerald theme from this image"*).

---

## Repository Structure

```text
antigravity-theme-studio/
├── SKILL.md                    # Agent skill workflow & rules
├── README.md                   # Documentation
├── LICENSE                     # MIT
├── agy-theme.bat               # Windows 1-click build & launch helper
├── daemon/
│   └── theme_daemon.js         # Cross-platform CDP injector, telemetry & hot-reload daemon
├── engine/
│   └── core.js                 # Zero-Live-Blur UI engine, Composer Status Bar & Theme Studio modal
├── themes/
│   ├── themes.json             # Built-in presets (Celestial Violet Gold, WLOP Cosmic, Midnight Obsidian)
│   └── assets/                 # WebP wallpapers, blink masks, chibi sprites, SVG ornaments
├── references/
│   └── theme-schema.md         # themes.json schema & contrast guidelines
└── scripts/
    ├── build_payload.py        # Compiles themes + engine into dist/theme_payload.js
    ├── install-win.ps1         # Windows shortcut patcher & hidden daemon installer
    ├── install-unix.sh         # macOS LaunchAgent / Linux systemd installer
    ├── verify_cdp.js           # Live CDP diagnostic & Zero-Live-Blur assertion check
    └── uninstall.js            # Clean cross-platform removal
```

---

## Credits & License

- Built upon the [antigravity-custom-theme-skill](https://github.com/giakiet22102006/antigravity-custom-theme-skill) architecture (MIT).
- Licensed under **MIT** — see [LICENSE](LICENSE).
