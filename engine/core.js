(() => {
  const THEMES = /*__THEMES_PLACEHOLDER__*/{};
  const THEME_KEYS = Object.keys(THEMES);
  const DEFAULT_THEME_KEY = THEME_KEYS[0] || 'Default';

  const STORAGE_THEME = 'agy_theme_v3';
  const STORAGE_BUBBLE = 'agy_bubble_v3';
  const STORAGE_INPUT = 'agy_input_v3';
  const STORAGE_DIMMING = 'agy_dimming_v3';
  const STORAGE_WP_ENABLED = 'agy_wp_enabled_v3';
  const STORAGE_CUSTOM_WP = 'agy_custom_wp_v3';
  const STORAGE_USER_AVATAR = 'agy_user_avatar_v3';
  const STORAGE_AGENT_AVATAR = 'agy_agent_avatar_v3';
  const STORAGE_GLASS_BLUR = 'agy_glass_blur_v3';
  const STORAGE_AVATAR_SIZE = 'agy_avatar_size_v3';
  const STORAGE_AVATAR_RADIUS = 'agy_avatar_radius_v3';
  const STORAGE_WP_RES = 'agy_wp_res_v3';
  const STORAGE_WP_SHARP = 'agy_wp_sharp_v3';
  const STORAGE_USER_CHIBI = 'agy_user_chibi_v3';
  const STORAGE_WORK_CHIBI = 'agy_work_chibi_v3';
  const STORAGE_CHIBI_MODE = 'agy_chibi_mode_v3';
  const STORAGE_USER_CHIBI_SIZE = 'agy_user_chibi_size_v3';
  const STORAGE_WORK_CHIBI_SIZE = 'agy_work_chibi_size_v3';
  const STORAGE_WP_BLINK = 'agy_wp_blink_v3';
  const STORAGE_SHOW_QUOTA_5H = 'agy_show_quota_5h_v3';
  const STORAGE_SHOW_QUOTA_WEEK = 'agy_show_quota_week_v3';
  const STORAGE_SHOW_CTX_WINDOW = 'agy_show_ctx_window_v3';
  const STORAGE_SYNCED_QUOTA = 'agy_synced_quota_v3';
  const STORAGE_LIVE_MEDIA_FILE = 'agy_live_media_file_v3';
  const STORAGE_LIVE_MEDIA_TYPE = 'agy_live_media_type_v3';
  const STORAGE_VIDEO_QUALITY = 'agy_video_quality_v3';
  const STORAGE_LIVE_PLAYING = 'agy_live_playing_v3';
  const STORAGE_BG_MODE = 'agy_bg_mode_v3';

  const VIDEO_QUALITY_OPTIONS = {
    'auto': 'Tự động theo màn hình',
    'ultra': 'Gốc / 4K (60fps)',
    'qhd': '2K QHD 1440p (60fps)',
    'high': 'Full HD 1080p (60fps)',
    'balanced': 'Cân bằng HD 720p (30fps)',
    'eco': 'Tiết kiệm 540p (24fps)'
  };

  const CHIBI_MODES = {
    'always': ' Giống video (Hiện ở Chat & Working/Worked)',
    'working_only': 'Chỉ hiện Chibi trắng lúc đang Working',
    'off': 'Tắt hoạt ảnh Chibi'
  };

  const WP_RES_OPTIONS = {
    '1280': 'HD 720p (1280px)',
    '1920': 'Full HD 1080p (1920px)',
    '2560': '2K QHD (2560px)',
    '3840': '4K UHD (3840px)',
    'max': 'Original / Max (Gốc tối đa)'
  };

  const CHECK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  const INPUT_STYLES = {
    'sync': {
      label: 'Synced Ornament Frame',
      desc: 'Follows the active theme borders & decorative SVG ornament'
    },
    'double_gold': {
      label: 'Amber Gold Double Border',
      desc: 'Warm metallic double border with corner filigree'
    },
    'glass': {
      label: 'Translucent Crystal Glass',
      desc: 'Lets more of your background artwork shine through'
    },
    'minimal': {
      label: 'Minimal Clean',
      desc: 'Sleek subtle border without top decorative stickers'
    }
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeCssUrl(url) {
    return String(url || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/'/g, '%27');
  }

  function parseFiniteInt(val, fallback) {
    if (val === undefined || val === null || val === '') return fallback;
    const n = parseInt(val, 10);
    return Number.isFinite(n) ? n : fallback;
  }

  function getState() {
    const init = window.__AGY_INITIAL_CONFIG__ || {};
    const rawTheme = localStorage.getItem(STORAGE_THEME) || init.themeName || DEFAULT_THEME_KEY;
    const themeName = THEMES[rawTheme] ? rawTheme : DEFAULT_THEME_KEY;
    const rawBubble = localStorage.getItem(STORAGE_BUBBLE) || init.bubbleName || themeName;
    const bubbleName = THEMES[rawBubble] ? rawBubble : themeName;
    const inputStyle = localStorage.getItem(STORAGE_INPUT) || init.inputStyle || 'sync';
    const dimming = parseFiniteInt(localStorage.getItem(STORAGE_DIMMING) ?? init.dimming, 69);
    const wpEnabled = localStorage.getItem(STORAGE_WP_ENABLED) !== null
      ? localStorage.getItem(STORAGE_WP_ENABLED) !== 'false'
      : (init.wpEnabled !== undefined ? init.wpEnabled : true);
    const customWp = localStorage.getItem(STORAGE_CUSTOM_WP) || init.customWp || '';
    const userAvatar = localStorage.getItem(STORAGE_USER_AVATAR) ?? init.userAvatar ?? '';
    const agentAvatar = localStorage.getItem(STORAGE_AGENT_AVATAR) ?? init.agentAvatar ?? '';
    const glassBlur = parseFiniteInt(localStorage.getItem(STORAGE_GLASS_BLUR) ?? init.glassBlur, 3);
    const avatarSize = parseFiniteInt(localStorage.getItem(STORAGE_AVATAR_SIZE) ?? init.avatarSize, 32);
    const avatarRadius = parseFiniteInt(localStorage.getItem(STORAGE_AVATAR_RADIUS) ?? init.avatarRadius, 50);
    const rawWpRes = localStorage.getItem(STORAGE_WP_RES) || init.wpRes || '3840';
    const wpRes = WP_RES_OPTIONS[rawWpRes] ? rawWpRes : '3840';
    const wpSharp = Math.min(100, Math.max(0, parseFiniteInt(localStorage.getItem(STORAGE_WP_SHARP) ?? init.wpSharp, 30)));
    const userChibi = localStorage.getItem(STORAGE_USER_CHIBI) ?? init.userChibi ?? '';
    const workingChibi = localStorage.getItem(STORAGE_WORK_CHIBI) ?? init.workingChibi ?? '';
    const rawChibiMode = localStorage.getItem(STORAGE_CHIBI_MODE) || init.chibiMode || 'always';
    const chibiMode = CHIBI_MODES[rawChibiMode] ? rawChibiMode : 'always';
    const clampSize = (v) => Math.min(200, Math.max(50, v));
    const userChibiSize = clampSize(parseFiniteInt(localStorage.getItem(STORAGE_USER_CHIBI_SIZE) ?? init.userChibiSize, 100));
    const workChibiSize = clampSize(parseFiniteInt(localStorage.getItem(STORAGE_WORK_CHIBI_SIZE) ?? init.workChibiSize, 100));
    const wpBlink = localStorage.getItem(STORAGE_WP_BLINK) !== null
      ? localStorage.getItem(STORAGE_WP_BLINK) !== 'false'
      : (init.wpBlink !== undefined ? Boolean(init.wpBlink) : true);
    const showQuota5h = localStorage.getItem(STORAGE_SHOW_QUOTA_5H) !== null
      ? localStorage.getItem(STORAGE_SHOW_QUOTA_5H) !== 'false'
      : (init.showQuota5h !== undefined ? Boolean(init.showQuota5h) : true);
    const showQuotaWeek = localStorage.getItem(STORAGE_SHOW_QUOTA_WEEK) !== null
      ? localStorage.getItem(STORAGE_SHOW_QUOTA_WEEK) !== 'false'
      : (init.showQuotaWeek !== undefined ? Boolean(init.showQuotaWeek) : true);
    const showContextWindow = localStorage.getItem(STORAGE_SHOW_CTX_WINDOW) !== null
      ? localStorage.getItem(STORAGE_SHOW_CTX_WINDOW) !== 'false'
      : (init.showContextWindow !== undefined ? Boolean(init.showContextWindow) : true);
    const liveMediaFile = localStorage.getItem(STORAGE_LIVE_MEDIA_FILE) !== null
      ? localStorage.getItem(STORAGE_LIVE_MEDIA_FILE)
      : (init.liveMediaFile || '');
    const liveMediaType = localStorage.getItem(STORAGE_LIVE_MEDIA_TYPE) !== null
      ? localStorage.getItem(STORAGE_LIVE_MEDIA_TYPE)
      : (init.liveMediaType || '');
    const rawVq = localStorage.getItem(STORAGE_VIDEO_QUALITY) || init.videoQuality || 'auto';
    const videoQuality = VIDEO_QUALITY_OPTIONS[rawVq] ? rawVq : 'auto';
    const liveMediaPlaying = localStorage.getItem(STORAGE_LIVE_PLAYING) !== null
      ? localStorage.getItem(STORAGE_LIVE_PLAYING) !== 'false'
      : (init.liveMediaPlaying !== undefined ? Boolean(init.liveMediaPlaying) : true);
    const rawBgMode = localStorage.getItem(STORAGE_BG_MODE) || init.bgMode || (liveMediaFile ? 'live' : 'static');
    const bgMode = rawBgMode === 'live' ? 'live' : 'static';
    return { themeName, bubbleName, inputStyle, dimming, wpEnabled, customWp, userAvatar, agentAvatar, glassBlur, avatarSize, avatarRadius, wpRes, wpSharp, userChibi, workingChibi, chibiMode, userChibiSize, workChibiSize, wpBlink, showQuota5h, showQuotaWeek, showContextWindow, liveMediaFile, liveMediaType, videoQuality, liveMediaPlaying, bgMode };
  }

  // Compress custom wallpaper uploads according to selected wpRes while staying within localStorage 5MB limit
  function compressWallpaperFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        try {
          const curSt = getState();
          const maxDim = curSt.wpRes === 'max' ? 4096 : (parseInt(curSt.wpRes, 10) || 3840);
          const natW = img.naturalWidth || 1920;
          const natH = img.naturalHeight || 1080;
          const longest = Math.max(natW, natH);
          const scale = longest > maxDim ? maxDim / longest : 1;
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            callback(rawUrl);
            return;
          }
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL('image/webp', 0.92);
          if (out && out.length > 3800000) {
            out = canvas.toDataURL('image/webp', 0.84);
          }
          if (out && out.startsWith('data:image/webp') && (scale < 1 || out.length < rawUrl.length || rawUrl.length > 3800000)) {
            callback(out);
          } else {
            callback(rawUrl);
          }
        } catch (e) {
          callback(rawUrl);
        }
      };
      img.onerror = () => callback(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  // Downscale user/agent avatar uploads to 192x192 WebP once so theme_config.json stays tiny
  function compressAvatarFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 192;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const natW = img.naturalWidth || size;
          const natH = img.naturalHeight || size;
          const side = Math.min(natW, natH);
          const sx = Math.max(0, Math.floor((natW - side) / 2));
          const sy = Math.max(0, Math.floor((natH - side) / 2));
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          const out = canvas.toDataURL('image/webp', 0.88);
          callback(out && out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/png'));
        } catch (e) {
          callback(String(reader.result || ''));
        }
      };
      img.onerror = () => callback(String(reader.result || ''));
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  function updateWpDimsBadge(text) {
    const badge = document.getElementById('agy-wp-dims-badge');
    if (badge && text) badge.textContent = text;
  }

  // Offscreen high-quality resampler + Unsharp Mask sharpener (cached as zero-copy blob: URL; zero live CSS filter lag)
  function syncEnhancedWallpaper(wpUrl, wpRes, wpSharp) {
    const shell = document.querySelector('.agy-shell');
    if (!wpUrl) {
      if (shell) shell.style.removeProperty('--agy-active-wp');
      updateWpDimsBadge('Chưa có ảnh');
      return;
    }
    const sharpNum = Math.min(100, Math.max(0, Number(wpSharp) || 0));
    const resKey = WP_RES_OPTIONS[wpRes] ? wpRes : '3840';
    const key = `${wpUrl.slice(0, 64)}|${wpUrl.length}|${resKey}|${sharpNum}`;
    const prev = window.__AGY_SHARP_WP_CACHE__;
    if (prev && prev.key === key) {
      if (shell) {
        if (prev.blobUrl) shell.style.setProperty('--agy-active-wp', 'url("' + prev.blobUrl + '")');
        else shell.style.removeProperty('--agy-active-wp');
      }
      updateWpDimsBadge(prev.dimsText);
      return;
    }

    if (window.__AGY_SHARP_TIMER__) clearTimeout(window.__AGY_SHARP_TIMER__);
    window.__AGY_SHARP_TIMER__ = setTimeout(() => {
      window.__AGY_SHARP_TIMER__ = 0;
      const img = new Image();
      img.onload = () => {
        try {
          const natW = img.naturalWidth || 1920;
          const natH = img.naturalHeight || 1080;
          const longest = Math.max(natW, natH);

          if (resKey === 'max' && sharpNum <= 0) {
            if (window.__AGY_SHARP_WP_CACHE__ && window.__AGY_SHARP_WP_CACHE__.blobUrl) {
              try { URL.revokeObjectURL(window.__AGY_SHARP_WP_CACHE__.blobUrl); } catch (e) {}
            }
            const dimsText = `${natW} × ${natH} px`;
            window.__AGY_SHARP_WP_CACHE__ = { key, blobUrl: '', dimsText };
            const curShell = document.querySelector('.agy-shell');
            if (curShell) curShell.style.removeProperty('--agy-active-wp');
            updateWpDimsBadge(dimsText);
            return;
          }

          const targetMax = resKey === 'max' ? Math.min(4096, longest) : (parseInt(resKey, 10) || 3840);
          const scale = targetMax / longest;
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));

          let curSource = img;
          let curW = natW;
          let curH = natH;
          // Multi-step progressive upscale for crisp bicubic interpolation without staircase artifacts
          while (curW * 1.65 < w) {
            const stepW = Math.round(curW * 1.5);
            const stepH = Math.round(curH * 1.5);
            const stepCanvas = document.createElement('canvas');
            stepCanvas.width = stepW;
            stepCanvas.height = stepH;
            const sctx = stepCanvas.getContext('2d');
            if (!sctx) break;
            sctx.imageSmoothingEnabled = true;
            sctx.imageSmoothingQuality = 'high';
            sctx.drawImage(curSource, 0, 0, stepW, stepH);
            curSource = stepCanvas;
            curW = stepW;
            curH = stepH;
          }

          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d', { willReadFrequently: sharpNum > 0 });
          if (!ctx) return;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(curSource, 0, 0, w, h);

          if (sharpNum > 0) {
            const blurCanvas = document.createElement('canvas');
            blurCanvas.width = w;
            blurCanvas.height = h;
            const bctx = blurCanvas.getContext('2d', { willReadFrequently: true });
            if (bctx) {
              bctx.filter = 'blur(1.2px)';
              bctx.drawImage(canvas, 0, 0, w, h);
              const srcData = ctx.getImageData(0, 0, w, h);
              const blurData = bctx.getImageData(0, 0, w, h);
              const s = srcData.data;
              const b = blurData.data;
              const amount = (sharpNum / 100) * 1.35;
              const len = s.length;
              for (let i = 0; i < len; i += 4) {
                const dr = s[i] - b[i];
                const dg = s[i + 1] - b[i + 1];
                const db = s[i + 2] - b[i + 2];
                if (dr > 1 || dr < -1) {
                  const vr = s[i] + dr * amount;
                  s[i] = vr < 0 ? 0 : (vr > 255 ? 255 : vr);
                }
                if (dg > 1 || dg < -1) {
                  const vg = s[i + 1] + dg * amount;
                  s[i + 1] = vg < 0 ? 0 : (vg > 255 ? 255 : vg);
                }
                if (db > 1 || db < -1) {
                  const vb = s[i + 2] + db * amount;
                  s[i + 2] = vb < 0 ? 0 : (vb > 255 ? 255 : vb);
                }
              }
              ctx.putImageData(srcData, 0, 0);
            }
          }

          canvas.toBlob((blob) => {
            if (!blob) return;
            const prevCache = window.__AGY_SHARP_WP_CACHE__;
            if (prevCache && prevCache.blobUrl) {
              try { URL.revokeObjectURL(prevCache.blobUrl); } catch (e) {}
            }
            const blobUrl = URL.createObjectURL(blob);
            const dimsText = `${w} × ${h} px`;
            window.__AGY_SHARP_WP_CACHE__ = { key, blobUrl, dimsText };
            const curShell = document.querySelector('.agy-shell');
            if (curShell) curShell.style.setProperty('--agy-active-wp', 'url("' + blobUrl + '")');
            updateWpDimsBadge(dimsText);
          }, 'image/webp', 0.94);
        } catch (e) {}
      };
      img.src = wpUrl;
    }, 90);
  }

  // Pre-bake L-shaped header/sidebar glass blur once per theme/dimming change to avoid per-frame GPU backdrop readback
  function syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, tintBg, blurStr) {
    const shell = document.querySelector('.agy-shell');
    if (!wpUrl) {
      if (window.__AGY_SHARP_TIMER__) {
      clearTimeout(window.__AGY_SHARP_TIMER__);
      window.__AGY_SHARP_TIMER__ = 0;
    }
    if (window.__AGY_SHARP_WP_CACHE__ && window.__AGY_SHARP_WP_CACHE__.blobUrl) {
      try { URL.revokeObjectURL(window.__AGY_SHARP_WP_CACHE__.blobUrl); } catch (e) {}
    }
    window.__AGY_SHARP_WP_CACHE__ = null;
    window.__AGY_LAST_GLASS__ = null;
      if (shell) shell.style.removeProperty('--agy-l-glass-bg');
      return;
    }
    const key = `${wpUrl.slice(0, 64)}|${wpUrl.length}|${overlayRgb}|${overlayAlpha.toFixed(3)}|${tintBg}|${blurStr}`;
    window.__AGY_BLUR_CACHE__ = window.__AGY_BLUR_CACHE__ || {};
    const cached = window.__AGY_BLUR_CACHE__[key];
    if (cached) {
      window.__AGY_LAST_GLASS__ = { key, url: cached };
      if (shell) shell.style.setProperty('--agy-l-glass-bg', 'url("' + cached + '")');
      return;
    }
    window.__AGY_LAST_GLASS__ = { key, url: null };
    const img = new Image();
    img.onload = () => {
      try {
        const w = 640;
        const h = Math.max(180, Math.round((img.naturalHeight || 1440) * (w / (img.naturalWidth || 2560))));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const pxMatch = String(blurStr !== undefined ? blurStr : '3px').match(/(\d+(?:\.\d+)?)/);
        const scaledBlur = Math.max(0, Math.min(16, Math.round((pxMatch ? parseFloat(pxMatch[1]) : 3) * 0.75)));
        ctx.filter = scaledBlur > 0 ? `blur(${scaledBlur}px)` : 'none';
        ctx.drawImage(img, -12, -12, w + 24, h + 24);
        ctx.filter = 'none';
        ctx.fillStyle = `rgba(${overlayRgb}, ${overlayAlpha})`;
        ctx.fillRect(0, 0, w, h);
        if (tintBg) {
          ctx.fillStyle = tintBg;
          ctx.fillRect(0, 0, w, h);
        }
        const baked = canvas.toDataURL('image/webp', 0.85);
        window.__AGY_BLUR_CACHE__[key] = baked;
        if (window.__AGY_LAST_GLASS__ && window.__AGY_LAST_GLASS__.key === key) {
          window.__AGY_LAST_GLASS__.url = baked;
          const curShell = document.querySelector('.agy-shell');
          if (curShell) curShell.style.setProperty('--agy-l-glass-bg', 'url("' + baked + '")');
        }
      } catch (e) {}
    };
    img.src = wpUrl;
  }

  function applyTheme(overrides = {}) {
    const st = { ...getState(), ...overrides };
    try {
      localStorage.setItem(STORAGE_THEME, st.themeName);
      localStorage.setItem(STORAGE_BUBBLE, st.bubbleName);
      localStorage.setItem(STORAGE_INPUT, st.inputStyle);
      localStorage.setItem(STORAGE_DIMMING, String(st.dimming));
      localStorage.setItem(STORAGE_WP_ENABLED, String(st.wpEnabled));
      if (overrides.customWp !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_WP, overrides.customWp);
      }
      if (overrides.userAvatar !== undefined) {
        localStorage.setItem(STORAGE_USER_AVATAR, overrides.userAvatar);
      }
      if (overrides.agentAvatar !== undefined) {
        localStorage.setItem(STORAGE_AGENT_AVATAR, overrides.agentAvatar);
      }
      if (overrides.glassBlur !== undefined) {
        localStorage.setItem(STORAGE_GLASS_BLUR, String(overrides.glassBlur));
      }
      if (overrides.avatarSize !== undefined) {
        localStorage.setItem(STORAGE_AVATAR_SIZE, String(overrides.avatarSize));
      }
      if (overrides.avatarRadius !== undefined) {
        localStorage.setItem(STORAGE_AVATAR_RADIUS, String(overrides.avatarRadius));
      }
      if (overrides.wpRes !== undefined) {
        localStorage.setItem(STORAGE_WP_RES, String(overrides.wpRes));
      }
      if (overrides.wpSharp !== undefined) {
        localStorage.setItem(STORAGE_WP_SHARP, String(overrides.wpSharp));
      }
      if (overrides.userChibi !== undefined) {
        localStorage.setItem(STORAGE_USER_CHIBI, overrides.userChibi);
      }
      if (overrides.workingChibi !== undefined) {
        localStorage.setItem(STORAGE_WORK_CHIBI, overrides.workingChibi);
      }
      if (overrides.chibiMode !== undefined) {
        localStorage.setItem(STORAGE_CHIBI_MODE, overrides.chibiMode);
      }
      if (overrides.userChibiSize !== undefined) {
        localStorage.setItem(STORAGE_USER_CHIBI_SIZE, String(overrides.userChibiSize));
      }
      if (overrides.workChibiSize !== undefined) {
        localStorage.setItem(STORAGE_WORK_CHIBI_SIZE, String(overrides.workChibiSize));
      }
      if (overrides.wpBlink !== undefined) {
        localStorage.setItem(STORAGE_WP_BLINK, String(overrides.wpBlink));
      }
      if (overrides.showQuota5h !== undefined) {
        localStorage.setItem(STORAGE_SHOW_QUOTA_5H, String(overrides.showQuota5h));
      }
      if (overrides.showQuotaWeek !== undefined) {
        localStorage.setItem(STORAGE_SHOW_QUOTA_WEEK, String(overrides.showQuotaWeek));
      }
      if (overrides.showContextWindow !== undefined) {
        localStorage.setItem(STORAGE_SHOW_CTX_WINDOW, String(overrides.showContextWindow));
      }
      if (overrides.liveMediaFile !== undefined) {
        localStorage.setItem(STORAGE_LIVE_MEDIA_FILE, String(overrides.liveMediaFile));
      }
      if (overrides.liveMediaType !== undefined) {
        localStorage.setItem(STORAGE_LIVE_MEDIA_TYPE, String(overrides.liveMediaType));
      }
      if (overrides.videoQuality !== undefined) {
        localStorage.setItem(STORAGE_VIDEO_QUALITY, String(overrides.videoQuality));
      }
      if (overrides.liveMediaPlaying !== undefined) {
        localStorage.setItem(STORAGE_LIVE_PLAYING, String(overrides.liveMediaPlaying));
      }
      if (overrides.bgMode !== undefined) {
        localStorage.setItem(STORAGE_BG_MODE, String(overrides.bgMode));
      }
    } catch (e) {}

    if (window.agySaveThemeConfig) {
      try {
        window.agySaveThemeConfig(JSON.stringify(st));
      } catch (e) {}
    }

    const mainTheme = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
    const bubbleTheme = THEMES[st.bubbleName] || mainTheme;
    const wpUrl = st.customWp || mainTheme.wallpaper || '';

    const oldLegacy = document.getElementById('antigravity-ho-ly-chibi-theme');
    if (oldLegacy) oldLegacy.remove();

    const styleRoot = document.head || document.documentElement;
    if (!styleRoot) return;
    let styleEl = document.getElementById('antigravity-custom-theme-active');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'antigravity-custom-theme-active';
      styleRoot.appendChild(styleEl);
    }

    const overlayAlpha = mainTheme.clearBackdrop
      ? Math.min(0.92, Math.max(0.0, ((st.dimming - 10) / 82) * 0.85))
      : Math.min(0.92, Math.max(0.12, (st.dimming / 100) * 0.78));
    const overlayRgb = mainTheme.overlayRgb || '10, 7, 6';
    const bgPosition = mainTheme.bgPosition || 'center center';
    const secondaryGlowStop = mainTheme.secondaryGlow
      ? `, radial-gradient(circle at 22% 72%, ${mainTheme.secondaryGlow} 0%, transparent 55%)`
      : '';

    const isLiveActive = Boolean(st.wpEnabled && st.bgMode === 'live' && st.liveMediaFile && window.__AGY_MEDIA_BASE__);
    let bgLayers = '';
    if (isLiveActive) {
      bgLayers = 'none';
    } else if (wpUrl) {
      const activeWpRef = `var(--agy-active-wp, url("${wpUrl}"))`;
      bgLayers = mainTheme.clearBackdrop
        ? `linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%), ${activeWpRef}`
        : `radial-gradient(circle at 75% 40%, ${mainTheme.glow} 0%, transparent 65%)${secondaryGlowStop}, linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha * 0.85}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%), ${activeWpRef}`;
    } else {
      bgLayers = mainTheme.pureBg || `radial-gradient(circle at 75% 30%, ${mainTheme.glow} 0%, transparent 60%), linear-gradient(160deg, rgba(${overlayRgb}, 0.96) 0%, #070910 100%)`;
    }

    const wpCss = st.wpEnabled ? `
      .agy-shell {
        background-image: ${bgLayers} !important;
        ${isLiveActive ? 'background-color: #070910 !important;' : ''}
        background-size: cover !important;
        background-position: ${bgPosition} !important;
        background-repeat: no-repeat !important;
        image-rendering: auto !important;
      }
      /* Keep transparent scrollers on GPU composited-scrolling layers */
      .agy-shell .overflow-y-auto {
        will-change: scroll-position;
      }
      .agy-sheet,
      .agy-inset-shell,
      .browser-hole-opaque,
      [data-main-content-body="true"],
      [data-side-panel-body="true"],
      [class*="agy-inset-shell"],
      [class*="--shell-canvas"],
      .agy-shell div.absolute.bottom-0.pointer-events-none,
      .agy-shell [class*="z-50"] .pointer-events-none.right-full,
      .agy-shell .bg-background:not(.settings-modal-container):not(.settings-modal-container *):not(#agy-custom-theme-modal-backdrop *) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      /* Browser split-pane hole cutout: keep wallpaper & L-glass visible outside [data-browser-hole] without covering live BrowserView */
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"]::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-image: ${bgLayers};
        background-size: cover;
        background-position: ${bgPosition};
        background-repeat: no-repeat;
        clip-path: var(--agy-hole-clip, none);
        will-change: transform;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] > :not([data-has-browser-hole="true"]):not([data-browser-hole]:not([data-browser-hole="false"])):not(.settings-modal-container),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] .browser-hole-opaque:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-pane-id]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-tiling-pane]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-main-content-header]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-side-panel-strip]:not([data-has-browser-hole="true"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] :is([data-main-content-body], [data-side-panel-body]):not([data-has-browser-hole="true"]) {
        box-shadow: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-split-sash] {
        background: ${mainTheme.borderColor || 'rgba(56, 189, 248, 0.14)'} !important;
        background-image: none !important;
      }
    ` : `
      .agy-shell {
        background: #111113 !important;
      }
    `;

    const defaultCornerSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M2 20 L2 6 Q2 2 6 2 L20 2' stroke='%23fbbf24' stroke-width='1.5' fill='none' opacity='0.65'/%3E%3Ccircle cx='6' cy='6' r='2' fill='%23fbbf24' opacity='0.75'/%3E%3C/svg%3E";
    const cornerFiligreeUrl = bubbleTheme.cornerSvg || defaultCornerSvg;

    const bubbleStickerCss = bubbleTheme.sticker ? (bubbleTheme.isOrnament ? `
      .group\\/user-input-step {
        padding-top: 18px !important;
      }
      .agy-user-bubble-frame::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: ${bubbleTheme.stickerRight}px;
        width: ${bubbleTheme.stickerW}px;
        height: ${bubbleTheme.stickerH}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 25;
        pointer-events: none;
        transition: transform 0.2s ease;
      }
    ` : `
      .group\\/user-input-step {
        padding-top: ${Math.max(36, Math.abs(bubbleTheme.stickerTop) + 8)}px !important;
      }
      .agy-user-bubble-frame::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: ${bubbleTheme.stickerRight}px;
        width: ${bubbleTheme.stickerW}px;
        height: ${bubbleTheme.stickerH}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        z-index: 25;
        pointer-events: none;
        transition: transform 0.2s ease;
      }
    `) : `
      .agy-user-bubble-frame::before { display: none !important; }
    `;

    const showInputSticker = st.inputStyle !== 'minimal' && bubbleTheme.sticker;
    const inputStickerCss = showInputSticker ? (bubbleTheme.isOrnament ? `
      .surface-composer {
        margin-top: 16px !important;
        overflow: visible !important;
      }
      .surface-composer::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: 16px;
        width: ${bubbleTheme.stickerW + 8}px;
        height: ${bubbleTheme.stickerH + 2}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 30;
        pointer-events: none;
      }
      .surface-composer::after {
        content: "";
        position: absolute;
        bottom: 3px;
        left: 4px;
        width: 16px;
        height: 16px;
        background-image: url("${cornerFiligreeUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        transform: rotate(180deg);
        z-index: 25;
        pointer-events: none;
        opacity: 0.78;
      }
    ` : `
      .surface-composer {
        margin-top: 28px !important;
        overflow: visible !important;
      }
      .surface-composer::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop - 4}px;
        right: 16px;
        width: ${bubbleTheme.stickerW + 6}px;
        height: ${bubbleTheme.stickerH + 6}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        z-index: 30;
        pointer-events: none;
      }
      .surface-composer::after { display: none !important; }
    `) : `
      .surface-composer::before,
      .surface-composer::after { display: none !important; }
    `;

    const inputCardBg =
      st.inputStyle === 'glass'
        ? (bubbleTheme.inputGlassBg || 'rgba(20, 15, 13, 0.52)')
        : st.inputStyle === 'double_gold'
        ? 'linear-gradient(145deg, rgba(44, 28, 20, 0.90) 0%, rgba(24, 15, 12, 0.92) 100%)'
        : (bubbleTheme.inputCardBg || 'rgba(28, 19, 16, 0.88)');

    const inputOuterBorder =
      st.inputStyle === 'double_gold'
        ? 'linear-gradient(135deg, #f59e0b 0%, rgba(217, 119, 6, 0.35) 50%, #fbbf24 100%)'
        : bubbleTheme.frameBg;

    const sidebarBg = mainTheme.sidebarBg || 'rgba(14, 10, 8, 0.68)';
    const sidebarHoverBg = mainTheme.sidebarHoverBg || 'rgba(255, 255, 255, 0.08)';
    const btnBg = mainTheme.btnBg || 'rgba(48, 30, 22, 0.62)';
    const modalBg = mainTheme.modalBg || 'rgba(14, 12, 12, 0.96)';
    const innerBubbleBorder = bubbleTheme.isScroll
      ? '2px solid #78350f'
      : (bubbleTheme.innerBorder || '1px solid rgba(255, 255, 255, 0.06)');

    const isLight = Boolean(mainTheme.isLight);
    const uiInk = mainTheme.uiTextColor || (isLight ? '#0f172a' : 'rgba(248, 250, 252, 0.96)');
    const uiMutedInk = mainTheme.uiMutedColor || (isLight ? '#334155' : 'rgba(241, 245, 249, 0.92)');
    const uiShadow = isLight ? 'none' : '0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.68)';
    const pillBg = mainTheme.pillBg || (isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(6, 11, 24, 0.78)');
    const pillHoverBg = mainTheme.pillHoverBg || (isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(10, 18, 38, 0.92)');
    const pillText = mainTheme.pillTextColor || (isLight ? '#0f172a' : '#f8fafc');
    const pillBorder = mainTheme.pillBorder || (isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.16)');
    const preCodeBg = isLight ? `rgba(${overlayRgb}, 0.72)` : `rgba(${overlayRgb}, 0.56)`;

    const effectiveUserAvatar = st.userAvatar === 'none' ? '' : (st.userAvatar || mainTheme.userAvatar || '');
    const effectiveAgentAvatar = st.agentAvatar === 'none' ? '' : (st.agentAvatar || mainTheme.agentAvatar || '');
    const effectiveUserChibi = (st.chibiMode === 'off' || st.userChibi === 'none') ? '' : (st.userChibi || bubbleTheme.userChibi || mainTheme.userChibi || '');
    const effectiveWorkingChibi = (st.chibiMode === 'off' || st.workingChibi === 'none') ? '' : (st.workingChibi || mainTheme.workingChibi || '');
    const thoughtCloudUrl = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 52'%3E%3Cpath d='M22 36c-7.2 0-13-4.9-13-11 0-4.8 3.6-8.9 8.7-10.4C19.8 9.6 25.4 6 32 6c7.6 0 13.9 4.7 15.1 10.9 4.5 1.3 7.9 5 7.9 9.6 0 5.5-5.2 9.5-11.8 9.5H22z' fill='%23ffffff' stroke='%23cbd5e1' stroke-width='2.2'/%3E%3Ccircle cx='15' cy='42' r='3.6' fill='%23ffffff' stroke='%23cbd5e1' stroke-width='1.8'/%3E%3Ccircle cx='9' cy='47' r='2.2' fill='%23ffffff' stroke='%23cbd5e1' stroke-width='1.5'/%3E%3Ccircle cx='24' cy='22' r='2.6' fill='%23475569'/%3E%3Ccircle cx='32' cy='22' r='2.6' fill='%23475569'/%3E%3Ccircle cx='40' cy='22' r='2.6' fill='%23475569'/%3E%3C/svg%3E";
    const avSize = Math.min(52, Math.max(22, Number(st.avatarSize) || 32));
    const avAgentSize = Math.max(22, avSize - 2);
    const avRadius = Math.min(50, Math.max(0, Number.isFinite(Number(st.avatarRadius)) ? Number(st.avatarRadius) : 50));

    const uS = (st.userChibiSize || 100) / 100;
    const wS = (st.workChibiSize || 100) / 100;
    const uW = Math.round(72 * uS), uH = Math.round(82 * uS);
    const uTop = Math.round(44 * uS) - uH;
    const uLeft = -Math.round(34 * uS);
    const uPadTop = Math.max(42, -uTop + 4);
    const uMargin = Math.round(36 * uS);
    const uPadLeft = Math.round(30 * uS);
    const wW = Math.round(106 * wS), wH = Math.round(112 * wS);
    const wCloudLeft = Math.round(88 * wS), wCloudW = Math.round(44 * wS), wCloudH = Math.round(36 * wS);

    const chibiCss = `
      @keyframes agyUserChibiBob {
        0%, 100% { transform: translate3d(0, 0, 0) rotate(-10deg); }
        50% { transform: translate3d(0, -4.5px, 0) rotate(-3.5deg); }
      }
      @keyframes agyWorkingChibiActive {
        0%, 100% { transform: translate3d(0, 0, 0) rotate(-4deg) scale(1); }
        25% { transform: translate3d(0, -6px, 0) rotate(3.5deg) scale(1.03); }
        50% { transform: translate3d(0, -1px, 0) rotate(-2.5deg) scale(0.99); }
        75% { transform: translate3d(0, -5px, 0) rotate(4deg) scale(1.025); }
      }
      @keyframes agyWorkingChibiIdle {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        50% { transform: translate3d(0, -3px, 0) scale(1.015); }
      }
      @keyframes agyThoughtFloat {
        0%, 100% { transform: translate3d(0, 0, 0) scale(0.96); opacity: 0.92; }
        50% { transform: translate3d(0, -4px, 0) scale(1.05); opacity: 1; }
      }
      ${effectiveUserChibi ? `
      .agy-shell [data-testid="user-input-step"],
      .agy-shell [data-testid="user-input-step"] > div,
      .agy-shell [data-testid="user-input-step"] > div > div {
        overflow: visible !important;
      }
      .agy-shell .group\\/user-input-step {
        padding-top: ${uPadTop}px !important;
      }
      .agy-shell .agy-user-bubble-frame {
        margin-left: ${uMargin}px !important;
        overflow: visible !important;
      }
      .agy-shell .agy-user-bubble {
        padding-left: ${uPadLeft}px !important;
      }
      ` : ''}
      ${effectiveWorkingChibi ? (st.chibiMode === 'working_only' ? `
      .agy-shell [data-testid="agent-response"]:has(.animate-shimmer-text) [data-step-list="true"],
      .agy-shell [data-testid="agent-response"] [data-step-list="true"]:has([data-testid="worked-for-collapsible"].hidden) {
        position: relative !important;
        padding-top: ${wH}px !important;
        overflow: visible !important;
      }
      .agy-shell [data-testid="agent-response"]:has(.animate-shimmer-text) [data-step-list="true"]::before,
      .agy-shell [data-testid="agent-response"] [data-step-list="true"]:has([data-testid="worked-for-collapsible"].hidden)::before {
        content: "";
        position: absolute;
        top: -2px;
        left: 2px;
        width: ${wW}px;
        height: ${wH}px;
        background-image: url("${effectiveWorkingChibi}");
        background-size: contain;
        background-position: bottom left;
        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 26;
        transform-origin: 50% 100%;
        animation: agyWorkingChibiActive 1.15s ease-in-out infinite;
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 10px ${mainTheme.glow});
        will-change: transform;
      }
      .agy-shell [data-testid="agent-response"]:has(.animate-shimmer-text) [data-step-list="true"]::after,
      .agy-shell [data-testid="agent-response"] [data-step-list="true"]:has([data-testid="worked-for-collapsible"].hidden)::after {
        content: "";
        position: absolute;
        top: 0px;
        left: ${wCloudLeft}px;
        width: ${wCloudW}px;
        height: ${wCloudH}px;
        background-image: url("${thoughtCloudUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 27;
        animation: agyThoughtFloat 1.5s ease-in-out infinite;
        filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.45));
      }
      ` : `
      .agy-shell [data-testid="agent-response"] [data-step-list="true"] {
        position: relative !important;
        padding-top: ${wH}px !important;
        overflow: visible !important;
      }
      .agy-shell [data-testid="agent-response"] [data-step-list="true"]::before {
        content: "";
        position: absolute;
        top: -2px;
        left: 2px;
        width: ${wW}px;
        height: ${wH}px;
        background-image: url("${effectiveWorkingChibi}");
        background-size: contain;
        background-position: bottom left;
        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 26;
        transform-origin: 50% 100%;
        animation: agyWorkingChibiIdle 3.6s ease-in-out infinite;
        filter: drop-shadow(0 5px 12px rgba(0, 0, 0, 0.52));
        will-change: transform;
      }
      .agy-shell [data-testid="agent-response"]:has(.animate-shimmer-text) [data-step-list="true"]::before,
      .agy-shell [data-testid="agent-response"] [data-step-list="true"]:has([data-testid="worked-for-collapsible"].hidden)::before {
        animation: agyWorkingChibiActive 1.15s ease-in-out infinite !important;
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.58)) drop-shadow(0 0 12px ${mainTheme.glow}) !important;
      }
      .agy-shell [data-testid="agent-response"]:has(.animate-shimmer-text) [data-step-list="true"]::after,
      .agy-shell [data-testid="agent-response"] [data-step-list="true"]:has([data-testid="worked-for-collapsible"].hidden)::after {
        content: "";
        position: absolute;
        top: 0px;
        left: ${wCloudLeft}px;
        width: ${wCloudW}px;
        height: ${wCloudH}px;
        background-image: url("${thoughtCloudUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 27;
        animation: agyThoughtFloat 1.5s ease-in-out infinite;
        filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.45));
      }
      `) : ''}
    `;

    const avatarCss = `
      ${effectiveUserAvatar ? `
      .agy-shell [data-testid="user-message"] {
        position: relative !important;
        padding-right: ${avSize + 10}px !important;
      }
      .agy-shell [data-testid="user-message"]::after {
        content: "";
        position: absolute;
        right: 0;
        bottom: 6px;
        width: ${avSize}px;
        height: ${avSize}px;
        border-radius: ${avRadius}%;
        background-image: url("${effectiveUserAvatar}");
        background-size: cover;
        background-position: center;
        border: 1.5px solid ${mainTheme.primary};
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4), 0 0 8px ${mainTheme.glow};
        pointer-events: none;
      }
      ` : ''}
      ${effectiveAgentAvatar ? `
      .agy-shell [data-testid="agent-response"] {
        position: relative !important;
        padding-left: ${avAgentSize + 22}px !important;
        min-height: ${avAgentSize + 20}px !important;
      }
      .agy-shell [data-testid="agent-response"]::before {
        content: "";
        position: absolute;
        top: 12px;
        left: 12px;
        width: ${avAgentSize}px;
        height: ${avAgentSize}px;
        border-radius: ${avRadius}%;
        background-image: url("${effectiveAgentAvatar}");
        background-size: cover;
        background-position: center;
        border: 1.5px solid ${mainTheme.secondary || mainTheme.primary};
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4), 0 0 8px ${mainTheme.secondaryGlow || mainTheme.glow};
        pointer-events: none;
      }
      ` : ''}
    `;

    const sidebarEnhanceCss = (mainTheme.sidebarEnhanceText || isLight || st.wpEnabled) ? `
      .agy-shell .bg-sidebar a,
      .agy-shell .bg-sidebar span,
      .agy-shell .bg-sidebar button {
        color: ${uiInk} !important;
        text-shadow: ${isLight ? 'none' : '0 1px 3px rgba(0, 0, 0, 0.88)'};
      }
      .agy-shell .bg-sidebar .text-muted-foreground,
      .agy-shell .bg-sidebar .text-secondary-foreground {
        color: ${uiMutedInk} !important;
      }
      ${!isLight ? `
      .agy-shell [data-testid="new-conversation-button"],
      .agy-shell [data-testid="conversation-row-sidebar"][data-selected="true"] {
        background: ${btnBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        color: #ffffff !important;
      }
      ` : ''}
    ` : '';

    const aiCardCss = mainTheme.aiCardBg ? `
      /* Translucent reading card for AI responses (zero live backdrop-filter for max 120fps scroll) */
      .agy-shell [data-testid="agent-response"] {
        background: ${mainTheme.aiCardBg} !important;
        color: ${uiInk} !important;
        backdrop-filter: none !important;
        border: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.1)')} !important;
        border-radius: 14px !important;
        padding: 12px 16px !important;
        box-shadow: ${isLight ? '0 4px 14px rgba(15, 23, 42, 0.08)' : '0 4px 14px rgba(0, 0, 0, 0.28)'} !important;
        box-sizing: border-box !important;
        overflow: visible !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-bleed,
      .agy-shell [data-testid="agent-response"] .md-table-host {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        margin-inline: 0 !important;
        left: auto !important;
        right: auto !important;
        transform: none !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-scroll,
      .agy-shell [data-testid="agent-response"] :has(> table):not(.md-table-frame) {
        display: block !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        padding-bottom: 2px !important;
        box-sizing: border-box !important;
        /* Keep standard scrollbar-width: auto so Chromium does not disable ::-webkit-scrollbar */
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-frame {
        /* .md-table-frame sits INSIDE .md-table-scroll; forcing width:100% + overflow:hidden hid overflow from .md-table-scroll */
        width: fit-content !important;
        min-width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        transform: none !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-math-display, .katex-display) {
        display: block !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-bottom: 4px !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] :not(.md-math-display):not(.katex-display) > .katex {
        display: inline-block !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        vertical-align: middle !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar {
        height: 8px !important;
        display: block !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-track {
        background: ${isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-thumb {
        background: ${isLight ? 'rgba(15, 23, 42, 0.34)' : 'rgba(148, 163, 184, 0.48)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-thumb:hover {
        background: ${isLight ? 'rgba(15, 23, 42, 0.54)' : 'rgba(148, 163, 184, 0.72)'} !important;
      }
      .agy-shell [data-testid="agent-response"] table {
        width: 100% !important;
        min-width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        table-layout: auto !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] :is(th, td) {
        max-width: none !important;
        white-space: normal !important;
        word-break: normal !important;
        overflow-wrap: break-word !important;
        padding: 8px 12px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(td, th) .inline-pill-wrap {
        min-width: 0 !important;
      }
      .agy-shell [data-main-content-body="true"],
      .agy-shell [data-testid="agent-response"] :is(p, li, ul, ol, h1, h2, h3, h4, h5, h6, strong, em, blockquote, td, th, summary) {
        color: ${uiInk} !important;
      }
      ${!isLight ? `
      .agy-shell [data-testid="agent-response"] :not(pre) > code {
        color: #fef08a !important;
        background: rgba(255, 255, 255, 0.13) !important;
        border-radius: 5px;
        padding: 1px 5px;
      }
      .agy-shell [data-testid="agent-response"] a,
      .agy-shell [data-testid="agent-response"] [role="link"] {
        color: #f5d0fe !important;
      }
      .agy-shell [data-main-content-body="true"] button {
        color: ${uiInk} !important;
      }
      ` : `
      .agy-shell [data-testid="agent-response"] :is(span, code) {
        color: ${uiInk};
      }
      `}
      .agy-shell [data-main-content-body="true"] h1,
      .agy-shell [data-main-content-body="true"] h2 {
        text-shadow: ${isLight ? 'none' : '0 2px 10px rgba(0, 0, 0, 0.85)'};
      }
    ` : '';

    const useUnifiedGlass = Boolean(st.wpEnabled && !isLiveActive && wpUrl && mainTheme.unifiedGlass);
    if (useUnifiedGlass && typeof syncShellMetrics === 'function') {
      syncShellMetrics();
    }
    if (st.wpEnabled && wpUrl && !isLiveActive) {
      syncEnhancedWallpaper(wpUrl, st.wpRes, st.wpSharp);
    } else {
      syncEnhancedWallpaper('', st.wpRes, st.wpSharp);
    }
    if (useUnifiedGlass) {
      const effectiveBlur = Number.isFinite(st.glassBlur) ? `${st.glassBlur}px` : (mainTheme.headerBlur || '3px');
      syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, mainTheme.headerBg || '', effectiveBlur);
    } else {
      syncPrebakedGlass(null);
    }

    const sidePanelCss = st.wpEnabled ? `
      /* Frosted pre-baked glass + dark/light reading scrim for right-side Artifact / Text / Diff split panels */
      ${useUnifiedGlass ? `
      .agy-shell[data-agy-side-glass="1"]::before {
        clip-path: polygon(
          evenodd,
          0 0,
          100% 0,
          100% var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) 100%,
          0 100%,
          0 0,
          var(--agy-side-l, 100%) var(--agy-side-t, 75px),
          var(--agy-side-r, 100%) var(--agy-side-t, 75px),
          var(--agy-side-r, 100%) var(--agy-side-b, 100%),
          var(--agy-side-l, 100%) var(--agy-side-b, 100%),
          var(--agy-side-l, 100%) var(--agy-side-t, 75px)
        ) !important;
      }
      ` : ''}
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: ${mainTheme.aiCardBg || `rgba(${overlayRgb}, 0.72)`} !important;
        ${isLight ? `color: ${uiInk} !important;` : ''}
        backdrop-filter: none !important;
        border-left: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)')} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
      }
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) pre {
        background: ${preCodeBg} !important;
        border: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)')} !important;
        border-radius: 10px !important;
      }
      .agy-shell [data-side-panel-body="true"] :is(h1, h2, h3, h4) {
        ${isLight ? `color: ${uiInk} !important;` : ''}
        text-shadow: ${isLight ? 'none' : '0 1px 6px rgba(0, 0, 0, 0.85)'};
      }
    ` : '';

    const activeBlinkCfg = (st.wpEnabled && st.wpBlink && !st.customWp && mainTheme.blinkConfig) ? mainTheme.blinkConfig : null;
    const blinkScrim = mainTheme.clearBackdrop
      ? `linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%)`
      : `linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha * 0.85}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%)`;
    const blinkCss = activeBlinkCfg ? `
      @keyframes agyWpBlinkHalf {
        0%, 90.0%, 99.0%, 100% { opacity: 0; }
        91.5%, 97.0% { opacity: 1; }
      }
      @keyframes agyWpBlinkClosed {
        0%, 91.5%, 97.0%, 100% { opacity: 0; }
        93.0%, 95.2% { opacity: 1; }
      }
      #agy-wp-blink-root {
        position: absolute !important;
        inset: 0 !important;
        z-index: 1 !important;
        pointer-events: none !important;
        overflow: hidden !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] #agy-wp-blink-root {
        clip-path: var(--agy-hole-clip, none) !important;
      }
      #agy-wp-blink-patch {
        position: absolute !important;
        left: var(--agy-blink-l, -9999px) !important;
        top: var(--agy-blink-t, -9999px) !important;
        width: var(--agy-blink-w, 0px) !important;
        height: var(--agy-blink-h, 0px) !important;
        pointer-events: none !important;
        -webkit-mask-image: url("${activeBlinkCfg.mask}") !important;
        mask-image: url("${activeBlinkCfg.mask}") !important;
        -webkit-mask-size: 100% 100% !important;
        mask-size: 100% 100% !important;
        -webkit-mask-repeat: no-repeat !important;
        mask-repeat: no-repeat !important;
      }
      #agy-wp-blink-patch > .agy-blink-half,
      #agy-wp-blink-patch > .agy-blink-closed {
        position: absolute !important;
        inset: 0 !important;
        background-size: 100% 100% !important;
        background-repeat: no-repeat !important;
        opacity: 0;
        will-change: opacity;
      }
      #agy-wp-blink-patch > .agy-blink-half {
        background-image: ${blinkScrim}, url("${activeBlinkCfg.half}") !important;
        animation: agyWpBlinkHalf 4.6s linear infinite !important;
      }
      #agy-wp-blink-patch > .agy-blink-closed {
        background-image: ${blinkScrim}, url("${activeBlinkCfg.closed}") !important;
        animation: agyWpBlinkClosed 4.6s linear infinite !important;
      }
    ` : '';

    const headerCss = mainTheme.headerBg ? `
      /* Frosted top titlebar & seamless L-shaped unified glass (zero live backdrop-filter) */
      ${useUnifiedGlass ? `
      .agy-shell {
        position: relative !important;
      }
      .agy-shell > div:first-of-type:not(#agy-live-bg-root) {
        position: relative !important;
        z-index: 4 !important;
      }
      .agy-shell > div:not(:first-of-type):not(#agy-wp-blink-root):not(#agy-live-bg-root) {
        position: relative !important;
        z-index: 3 !important;
      }
      .agy-shell::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background-color: ${mainTheme.headerBg};
        background-image: var(--agy-l-glass-bg, none);
        background-size: cover;
        background-position: ${bgPosition};
        background-repeat: no-repeat;
        backdrop-filter: none !important;
        will-change: transform;
        clip-path: polygon(
          0 0,
          100% 0,
          100% var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) 100%,
          0 100%
        );
      }
      .agy-shell [class*="@container/titlebar"] {
        background: transparent !important;
        backdrop-filter: none !important;
        border-bottom: 1px solid ${mainTheme.headerBorder || 'rgba(56, 189, 248, 0.10)'} !important;
      }
      ` : `
      .agy-shell [class*="@container/titlebar"] {
        background: ${mainTheme.headerBg} !important;
        backdrop-filter: none !important;
        border-bottom: 1px solid ${mainTheme.headerBorder || 'rgba(56, 189, 248, 0.15)'} !important;
      }
      `}
      .agy-shell [data-testid="title-menu-bar"] button,
      .agy-shell [class*="@container/titlebar"] button,
      .agy-shell [class*="@container/titlebar"] a,
      .agy-shell [class*="@container/titlebar"] [data-testid="breadcrumb-segment"],
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button,
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] span {
        color: ${uiInk} !important;
        text-shadow: ${uiShadow};
      }
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button.border {
        background: ${isLight ? 'rgba(255, 255, 255, 0.56)' : 'rgba(6, 11, 24, 0.36)'} !important;
        border-color: ${pillBorder} !important;
      }
    ` : '';

    const sidebarOuterCss = useUnifiedGlass ? `
      .agy-shell aside,
      .agy-shell [data-sidebar="true"],
      .agy-shell .bg-sidebar:not(.surface-opaque) {
        background: transparent !important;
        backdrop-filter: none !important;
      }
    ` : `
      .agy-shell aside,
      .agy-shell [data-sidebar="true"],
      .agy-shell .bg-sidebar:not(.surface-opaque) {
        background: ${sidebarBg} !important;
        backdrop-filter: none !important;
      }
    `;

    const darkTokenOverrideCss = (st.wpEnabled && !isLight) ? `
      :root, html {
        color-scheme: dark !important;
        --foreground: ${uiInk} !important;
        --secondary-foreground: #f8fafc !important;
        --muted-foreground: ${uiMutedInk} !important;
        --placeholder: rgba(241, 245, 249, 0.72) !important;
        --primary-foreground: #ffffff !important;
        --link: #f0abfc !important;
        --code-foreground: #fef08a !important;
        --error: #f87171 !important;
        --warning: #fbbf24 !important;
        --success: #4ade80 !important;
        --background: rgba(${overlayRgb}, 0.86) !important;
        --content: rgba(${overlayRgb}, 0.86) !important;
        --card: ${mainTheme.cardBg || `rgba(${overlayRgb}, 0.86)`} !important;
        --sidebar: rgba(${overlayRgb}, 0.80) !important;
        --shell: rgb(${overlayRgb}) !important;
        --secondary: rgba(255, 255, 255, 0.13) !important;
        --muted: rgba(255, 255, 255, 0.09) !important;
        --sidebar-secondary: rgba(255, 255, 255, 0.15) !important;
        --sidebar-muted: rgba(255, 255, 255, 0.11) !important;
        --border: rgba(255, 255, 255, 0.16) !important;
        --card-border: ${mainTheme.aiCardBorder || 'rgba(255, 255, 255, 0.18)'} !important;
        --glass: rgba(${overlayRgb}, 0.88) !important;
        --glass-border: rgba(255, 255, 255, 0.16) !important;
        --onyx-frame: rgba(${overlayRgb}, 0.90) !important;
        --onyx-well: rgba(255, 255, 255, 0.08) !important;
        --onyx-raised: ${btnBg} !important;
        --onyx-key: rgba(255, 255, 255, 0.14) !important;
      }
      body {
        color: ${uiInk} !important;
        --syntax-comment: #94a3b8 !important;
        --syntax-punctuation: #e2e8f0 !important;
        --syntax-property: #f472b6 !important;
        --syntax-deleted: #f87171 !important;
        --syntax-inserted: #4ade80 !important;
        --syntax-tag: #f472b6 !important;
        --syntax-constant: #c084fc !important;
        --syntax-number: #fbbf24 !important;
        --syntax-string: #86efac !important;
        --syntax-attr-name: #fde047 !important;
        --syntax-builtin: #67e8f9 !important;
        --syntax-operator: #cbd5e1 !important;
        --syntax-variable: #fdba74 !important;
        --syntax-attr-value: #86efac !important;
        --syntax-keyword: #c084fc !important;
        --syntax-function: #93c5fd !important;
        --syntax-class-name: #fde047 !important;
        --syntax-regex: #fdba74 !important;
        --syntax-default-fg: #f8fafc !important;
      }
      .surface-composer [contenteditable="true"],
      .surface-composer [contenteditable="true"] *,
      .surface-composer textarea,
      .surface-composer input {
        color: #ffffff !important;
        caret-color: #ffffff !important;
      }
      .surface-composer button,
      .surface-composer [role="button"],
      .surface-composer button span {
        color: #ffffff !important;
      }
    ` : '';

    styleEl.textContent = `
      ${darkTokenOverrideCss}
      ${wpCss}

      /* Translucent themed glass sidebar (unified via ::before when unifiedGlass is active) */
      ${sidebarOuterCss}
      .agy-shell .bg-sidebar:not(.surface-opaque) .bg-sidebar:not(.surface-opaque),
      .agy-shell [data-sidebar="true"] .bg-sidebar:not(.surface-opaque),
      .agy-shell .bg-sidebar:not(.surface-opaque) [class*="group/headerbtn"],
      .agy-shell .bg-sidebar:not(.surface-opaque) [class*="group/section-header"] {
        background: transparent !important;
        backdrop-filter: none !important;
      }
      /* Keep floating menubar dropdowns & opaque popovers readable (never inherit transparent sidebar bg) */
      .agy-shell .surface-opaque.bg-sidebar,
      .agy-shell .surface-opaque.border-menu-border {
        background: ${modalBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, ${isLight ? '0.18' : '0.65'}) !important;
        backdrop-filter: none !important;
      }
      /* Preserve virtual list positioning; hide sticky headers only while scrolled */
      .agy-shell .bg-sidebar .agy-scrolled > .w-full.relative > .bg-sidebar[style*="position: sticky"] {
        opacity: 0 !important;
        pointer-events: none !important;
        transition: opacity 0.14s ease !important;
      }
      .agy-shell .bg-sidebar [class*="group/headerbtn"]:hover,
      .agy-shell .bg-sidebar a:hover {
        background: ${sidebarHoverBg} !important;
      }
      ${sidebarEnhanceCss}
      ${aiCardCss}
      ${sidePanelCss}
      ${avatarCss}
      ${chibiCss}
      ${blinkCss}
      ${headerCss}

      /* "+ New Conversation" button glow */
      .agy-button-custom.border.border-border {
        background: ${btnBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3) !important;
      }

      /* User Chat Bubble Double-Border Frame & Ornament */
      .agy-user-bubble-frame {
        background: ${bubbleTheme.frameBg} !important;
        border-radius: ${bubbleTheme.isScroll ? '6px' : '14px'} !important;
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.45), 0 0 12px ${bubbleTheme.glow} !important;
        position: relative !important;
        overflow: visible !important;
        padding: 1.2px !important;
      }

      .agy-user-bubble-frame::after {
        content: "";
        position: absolute;
        ${effectiveUserChibi ? `
        top: ${uTop}px;
        left: ${uLeft}px;
        width: ${uW}px;
        height: ${uH}px;
        background-image: url("${effectiveUserChibi}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 28;
        opacity: 1;
        transform-origin: 60% 90%;
        animation: agyUserChibiBob 3.2s ease-in-out infinite;
        filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.55));
        will-change: transform;
        ` : `
        top: 3px;
        left: 3px;
        width: ${bubbleTheme.isOrnament ? '16px' : '14px'};
        height: ${bubbleTheme.isOrnament ? '16px' : '14px'};
        background-image: url("${cornerFiligreeUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        pointer-events: none;
        opacity: ${bubbleTheme.isOrnament ? '0.85' : '0.65'};
        `}
      }

      .agy-user-bubble {
        background: ${bubbleTheme.bg} !important;
        border-radius: ${bubbleTheme.isScroll ? '5px' : '13px'} !important;
        padding: 8px 16px !important;
        color: ${bubbleTheme.textColor} !important;
        border: ${innerBubbleBorder} !important;
        overflow: visible !important;
        font-weight: 450 !important;
      }

      .agy-user-bubble * {
        color: ${bubbleTheme.textColor} !important;
      }

      /* Double-Border Input Composer */
      .surface-composer {
        background: ${inputOuterBorder} !important;
        border-radius: 16px !important;
        padding: 1.5px !important;
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5), 0 0 14px ${bubbleTheme.glow} !important;
        position: relative !important;
      }

      .surface-composer-card {
        background: ${inputCardBg} !important;
        backdrop-filter: none !important;
        border-radius: 14.5px !important;
        border: ${bubbleTheme.innerBorder || '1px solid rgba(255, 255, 255, 0.07)'} !important;
      }

      /* High-contrast pill badges for top composer bar (adaptive light/dark theme) */
      .surface-composer [data-testid="project-selector-trigger"],
      .surface-composer [data-testid="branch-pill-trigger"],
      .surface-composer [aria-label="Select Environment"],
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"] {
        background: ${pillBg} !important;
        color: ${pillText} !important;
        border: 1px solid ${pillBorder} !important;
        border-radius: 9999px !important;
        font-weight: 500 !important;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25) !important;
        margin: 1px 2px !important;
        transition: background-color 0.15s ease, border-color 0.15s ease !important;
      }
      .surface-composer [data-testid="branch-pill-trigger"],
      .surface-composer [aria-label="Select Environment"],
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button:not([data-testid="project-selector-trigger"]),
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"]:not([data-testid="project-selector-trigger"]) {
        padding-left: 8px !important;
        padding-right: 7px !important;
        gap: 4px !important;
      }
      .surface-composer [data-testid="project-selector-trigger"]:hover,
      .surface-composer [data-testid="branch-pill-trigger"]:hover,
      .surface-composer [aria-label="Select Environment"]:hover,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button:hover,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"]:hover {
        background: ${pillHoverBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        color: ${pillText} !important;
      }
      .surface-composer [data-testid="project-selector-trigger"] *,
      .surface-composer [data-testid="branch-pill-trigger"] *,
      .surface-composer [aria-label="Select Environment"] *,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button *,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"] * {
        color: ${pillText} !important;
      }
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] .ml-auto > * {
        background: ${pillBg} !important;
        color: ${pillText} !important;
        border-radius: 9999px !important;
        padding: 2px 8px !important;
      }

      ${bubbleStickerCss}
      ${inputStickerCss}

      @media (max-width: 640px) {
        .agy-user-bubble-frame::before,
        .surface-composer::before {
          transform: scale(0.78);
          transform-origin: bottom right;
        }
      }

      .settings-modal-container {
        background: ${modalBg} !important;
        border: 1px solid ${mainTheme.borderColor} !important;
        box-shadow: 0 12px 48px rgba(0, 0, 0, 0.75), 0 0 24px ${mainTheme.glow} !important;
        backdrop-filter: none !important;
      }

      #agy-custom-theme-modal-dialog {
        background: ${modalBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px ${mainTheme.glow} !important;
      }
      #agy-custom-theme-modal-header {
        background: ${mainTheme.modalHeaderBg || 'rgba(22, 16, 14, 0.85)'} !important;
      }
      #agy-custom-theme-badge {
        color: ${mainTheme.primary} !important;
        border-color: ${mainTheme.borderColor} !important;
        background: ${mainTheme.glow} !important;
      }
      #agy-custom-theme-sidebar-btn svg {
        color: ${mainTheme.primary} !important;
      }
      .group\/plugin-row > [data-testid="plugins-button"] {
        padding-right: 0.625rem !important;
      }
      #agy-composer-status-bar {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-left: 6px;
        flex-shrink: 0;
        min-width: 0;
        max-width: 100%;
      }
      #agy-composer-status-bar .agy-stat-pill {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 24px;
        padding: 0 8px;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        background: ${mainTheme.isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.07)'} !important;
        border: 1px solid ${mainTheme.isLight ? 'rgba(15, 23, 42, 0.14)' : mainTheme.borderColor} !important;
        color: ${mainTheme.isLight ? '#1e293b' : '#e4e4e7'} !important;
        transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.12s ease;
      }
      #agy-composer-status-bar .agy-stat-pill:hover {
        background: ${mainTheme.isLight ? 'rgba(15, 23, 42, 0.11)' : 'rgba(255, 255, 255, 0.13)'} !important;
        border-color: ${mainTheme.primary} !important;
      }
      #agy-composer-status-bar .agy-stat-dot {
        width: 6px;
        height: 6px;
        border-radius: 9999px;
        flex-shrink: 0;
      }
      #agy-composer-status-bar .agy-stat-k {
        opacity: 0.72;
        font-weight: 500;
      }
      #agy-composer-status-bar .agy-stat-v {
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      #agy-composer-status-bar .agy-stat-mini-bar {
        width: 24px;
        height: 4px;
        border-radius: 9999px;
        overflow: hidden;
        background: ${mainTheme.isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)'};
        flex-shrink: 0;
      }
      #agy-composer-status-bar .agy-stat-mini-fill {
        display: block;
        height: 100%;
        border-radius: 9999px;
        transition: width 0.25s ease;
      }
      #agy-composer-status-bar .agy-stat-reset {
        font-size: 10px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        opacity: 0.75;
        letter-spacing: -0.01em;
      }
      #agy-live-bg-root {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        z-index: 0;
        pointer-events: none;
        overflow: hidden;
        clip-path: var(--agy-hole-clip, none);
        contain: layout paint;
      }
      #agy-live-bg-root > video,
      #agy-live-bg-root > canvas,
      #agy-live-bg-root > img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
      }
      #agy-live-bg-scrim {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha * 0.85}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%);
      }
      .agy-shell > :not(#agy-live-bg-root):not(#agy-wp-blink-root) {
        position: relative;
        z-index: 1;
      }
      ${isLiveActive ? `
      .agy-shell::before {
        display: none !important;
        background-image: none !important;
      }
      .agy-shell [data-testid="sidebar-split"] > :first-child {
        background: rgba(${overlayRgb}, 0.40) !important;
        background-image: none !important;
        border-right: 1px solid rgba(255, 255, 255, 0.08) !important;
      }
      .agy-shell [class*="@container/titlebar"] {
        background: rgba(${overlayRgb}, 0.36) !important;
        background-image: none !important;
      }
      .agy-shell [data-testid="agent-response"] > div,
      .agy-shell .agy-chat-frame {
        background-color: rgba(${overlayRgb}, 0.62) !important;
      }
      ` : ''}
      #agy-stat-popover {
        position: fixed;
        z-index: 2147483000;
        width: 312px;
        border-radius: 12px;
        padding: 12px 14px;
        background: ${modalBg};
        border: 1px solid ${mainTheme.borderColor};
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55), 0 0 18px ${mainTheme.glow};
        color: ${mainTheme.isLight ? '#0f172a' : '#f4f4f5'};
        font-size: 12px;
        line-height: 1.45;
      }
    `.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();

    syncTitleBarOverlay(st);
    scheduleTitleBarSync(st);
    if (typeof syncShellMetrics === 'function') {
      syncShellMetrics();
    }
    if (typeof syncComposerStatusBar === 'function') {
      syncComposerStatusBar();
    }
    if (typeof syncLiveMediaLayer === 'function') {
      syncLiveMediaLayer(st);
    }
  }

  function syncTitleBarOverlay(stOverride) {
    const st = stOverride || getState();
    const activeTh = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
      try {
        window.electronNative.setTitleBarOverlay({
          color: st.wpEnabled ? '#00000000' : '#111114',
          symbolColor: (st.wpEnabled && activeTh.isLight) ? '#0f172a' : '#f8fafc'
        });
      } catch (e) {}
    }
  }

  function clearTitleBarTimers() {
    if (Array.isArray(window.__AGY_TBO_TIMERS__)) {
      window.__AGY_TBO_TIMERS__.forEach(id => clearTimeout(id));
    }
    window.__AGY_TBO_TIMERS__ = [];
  }

  function scheduleTitleBarSync(stOverride) {
    clearTitleBarTimers();
    const st = stOverride || getState();
    syncTitleBarOverlay(st);
    [300, 900, 2000, 4000, 7000].forEach(ms => {
      window.__AGY_TBO_TIMERS__.push(setTimeout(() => syncTitleBarOverlay(), ms));
    });
  }

  function removeCustomTheme() {
    clearTitleBarTimers();
    if (window.__AGY_TICK_TIMER__) {
      clearTimeout(window.__AGY_TICK_TIMER__);
      window.__AGY_TICK_TIMER__ = 0;
    }
    if (window.__AGY_TICK_RAF__) {
      cancelAnimationFrame(window.__AGY_TICK_RAF__);
      window.__AGY_TICK_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RAF__) {
      cancelAnimationFrame(window.__AGY_SHELL_RAF__);
      window.__AGY_SHELL_RAF__ = 0;
    }
    if (window.__AGY_MODAL_OBSERVER__) {
      try { window.__AGY_MODAL_OBSERVER__.disconnect(); } catch (e) {}
      window.__AGY_MODAL_OBSERVER__ = null;
    }
    if (window.__AGY_SHELL_RO__) {
      try { window.__AGY_SHELL_RO__.disconnect(); } catch (e) {}
      window.__AGY_SHELL_RO__ = null;
    }
    if (window.__AGY_SCROLL_AC__) {
      try { window.__AGY_SCROLL_AC__.abort(); } catch (e) {}
      window.__AGY_SCROLL_AC__ = null;
    }
    if (window.__AGY_SHARP_TIMER__) {
      clearTimeout(window.__AGY_SHARP_TIMER__);
      window.__AGY_SHARP_TIMER__ = 0;
    }
    if (window.__AGY_SHARP_WP_CACHE__ && window.__AGY_SHARP_WP_CACHE__.blobUrl) {
      try { URL.revokeObjectURL(window.__AGY_SHARP_WP_CACHE__.blobUrl); } catch (e) {}
    }
    window.__AGY_SHARP_WP_CACHE__ = null;
    window.__AGY_LAST_GLASS__ = null;
    window.__AGY_HOLE_EL__ = null;
    window.__AGY_SIDE_EL__ = null;
    window.__AGY_SIDEBAR_PANE_EL__ = null;
    const styleEl = document.getElementById('antigravity-custom-theme-active');
    if (styleEl) styleEl.remove();
    const navBtn = document.getElementById('agy-custom-theme-sidebar-btn');
    if (navBtn) navBtn.remove();
    const settingsBtn = document.getElementById('agy-custom-theme-settings-btn');
    if (settingsBtn) settingsBtn.remove();
    const modal = document.getElementById('agy-custom-theme-modal-backdrop');
    if (modal) modal.remove();
    const blinkRoot = document.getElementById('agy-wp-blink-root');
    if (blinkRoot) blinkRoot.remove();
    const statBar = document.getElementById('agy-composer-status-bar');
    if (statBar) statBar.remove();
    const statPop = document.getElementById('agy-stat-popover');
    if (statPop) statPop.remove();
    if (typeof destroyLiveMediaLayer === 'function') destroyLiveMediaLayer();
    document.querySelectorAll('[data-agy-scroll-bound]').forEach(el => {
      delete el.dataset.agyScrollBound;
      el.classList.remove('agy-scrolled');
    });
    const shell = document.querySelector('.agy-shell');
    if (shell) {
      delete shell.dataset.agyHoleActive;
      delete shell.dataset.agySideGlass;
      delete shell.dataset.agyTboMounted;
      ['--agy-active-wp', '--agy-blink-l', '--agy-blink-t', '--agy-blink-w', '--agy-blink-h', '--agy-hole-clip', '--agy-l-glass-bg', '--agy-sidebar-w', '--agy-hdr-h', '--agy-side-l', '--agy-side-t', '--agy-side-r', '--agy-side-b'].forEach(prop => {
        shell.style.removeProperty(prop);
      });
    }
    if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
      try {
        window.electronNative.setTitleBarOverlay({ color: '#111114', symbolColor: '#f8fafc' });
      } catch (e) {}
    }
  }

  window.__ANTIGRAVITY_APPLY_CUSTOM_THEME__ = applyTheme;
  window.__ANTIGRAVITY_REMOVE_CUSTOM_THEME__ = removeCustomTheme;
  window.__ANTIGRAVITY_OPEN_THEME_MODAL__ = openCustomThemeModal;

  function openCustomThemeModal() {
    const stInit = getState();
    const initTheme = THEMES[stInit.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const modalLight = Boolean(initTheme.isLight);
    let backdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'agy-custom-theme-modal-backdrop';
      backdrop.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 32px;
        background: rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(10px);
      `;

      backdrop.innerHTML = `
        <div id="agy-custom-theme-modal-dialog" style="background: rgba(16, 12, 11, 0.97); border: 1.2px solid rgba(212, 148, 106, 0.35); border-radius: 18px; width: 100%; max-width: 900px; height: 86vh; max-height: 860px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px rgba(224, 142, 85, 0.25); font-family: system-ui, -apple-system, sans-serif;">
          <div id="agy-custom-theme-modal-header" style="display: flex; justify-content: space-between; align-items: center; padding: 18px 26px; border-bottom: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)'}; background: rgba(22, 16, 14, 0.85);">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span id="agy-theme-modal-title" style="font-size: 17px; font-weight: 600; color: ${modalLight ? '#0f172a' : '#f4f4f5'}; letter-spacing: -0.2px;">Custom Theme Studio</span>
              <span id="agy-custom-theme-badge" style="font-size: 11.5px; padding: 2.5px 9px; border-radius: 9999px; background: rgba(224, 142, 85, 0.2); color: #e08e55; font-weight: 500; border: 1px solid rgba(224, 142, 85, 0.3);">${THEME_KEYS.length} Preset${THEME_KEYS.length > 1 ? 's' : ''}</span>
            </div>
            <button id="agy-theme-modal-close-btn" type="button" style="background: ${modalLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'}; border: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.1)'}; color: ${modalLight ? '#334155' : '#d4d4d8'}; cursor: pointer; width: 30px; height: 30px; border-radius: 8px; font-size: 15px; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;">✕</button>
          </div>
          <div id="agy-theme-modal-body" style="flex: 1; overflow-y: auto; height: 100%;"></div>
        </div>
      `;

      document.body.appendChild(backdrop);

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.style.display = 'none';
      });
      backdrop.querySelector('#agy-theme-modal-close-btn').addEventListener('click', () => {
        backdrop.style.display = 'none';
      });
      const keyOpts = window.__AGY_SCROLL_AC__ ? { signal: window.__AGY_SCROLL_AC__.signal } : undefined;
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.style.display !== 'none') {
          backdrop.style.display = 'none';
        }
      }, keyOpts);
    }

    backdrop.style.display = 'flex';
    const body = backdrop.querySelector('#agy-theme-modal-body');
    renderThemePanels(body);
  }

  function renderThemePanels(container) {
    const st = getState();
    const mainTheme = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
    const effUserAv = st.userAvatar === 'none' ? '' : (st.userAvatar || mainTheme.userAvatar || '');
    const effAgentAv = st.agentAvatar === 'none' ? '' : (st.agentAvatar || mainTheme.agentAvatar || '');
    const isLightModal = Boolean(mainTheme.isLight);
    const mText = isLightModal ? '#0f172a' : '#f4f4f5';
    const mHeading = isLightModal ? '#0f172a' : '#ffffff';
    const mLabel = isLightModal ? '#334155' : '#d4d4d8';
    const mMuted = isLightModal ? '#475569' : '#a1a1aa';
    const mDivider = isLightModal ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)';
    const mBorder = isLightModal ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.12)';
    const mBtnBg = isLightModal ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.08)';
    const mCardBg = mainTheme.cardBg || (isLightModal ? 'rgba(255, 255, 255, 0.84)' : 'rgba(14, 12, 12, 0.78)');
    const mCardSelBg = mainTheme.cardSelectedBg || (isLightModal ? 'rgba(226, 232, 240, 0.90)' : 'rgba(42, 34, 30, 0.68)');
    const mCardSelBorder = isLightModal ? `1.5px solid ${mainTheme.primary}` : '1.5px solid #f4f4f5';
    const mInputBg = isLightModal ? 'rgba(15, 23, 42, 0.05)' : 'rgba(0, 0, 0, 0.35)';
    const modalTitleEl = document.getElementById('agy-theme-modal-title');
    if (modalTitleEl) modalTitleEl.style.color = mText;
    const modalHeaderEl = document.getElementById('agy-custom-theme-modal-header');
    if (modalHeaderEl) modalHeaderEl.style.borderBottomColor = mDivider;
    const modalCloseEl = document.getElementById('agy-theme-modal-close-btn');
    if (modalCloseEl) {
      modalCloseEl.style.background = mBtnBg;
      modalCloseEl.style.borderColor = mBorder;
      modalCloseEl.style.color = mLabel;
    }

    container.innerHTML = `
      <div id="agy-theme-scroll-container" style="padding: 24px 32px 48px 32px; max-width: 860px; margin: 0 auto; overflow-y: auto; height: 100%; color: ${mText};">
        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <div style="font-size: 14.5px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Chế độ hình nền</div>
            <div style="font-size: 12px; color: ${mMuted};">Chọn dùng ảnh tĩnh hoặc video/ảnh động — bật chế độ này sẽ tự tắt hoàn toàn chế độ kia.</div>
          </div>
          <div style="display: inline-flex; padding: 3px; border-radius: 10px; background: ${mInputBg}; border: 1px solid ${mBorder}; gap: 4px;">
            <button id="agy-mode-static-btn" type="button" style="padding: 6px 14px; border-radius: 7px; font-size: 12.5px; font-weight: 600; cursor: pointer; border: ${st.bgMode === 'static' ? '1px solid ' + mainTheme.borderColor : '1px solid transparent'}; background: ${st.bgMode === 'static' ? mainTheme.glow : 'transparent'}; color: ${st.bgMode === 'static' ? mainTheme.primary : mMuted}; transition: all 0.15s ease;">
              Ảnh tĩnh (Static)
            </button>
            <button id="agy-mode-live-btn" type="button" style="padding: 6px 14px; border-radius: 7px; font-size: 12.5px; font-weight: 600; cursor: pointer; border: ${st.bgMode === 'live' ? '1px solid ' + mainTheme.borderColor : '1px solid transparent'}; background: ${st.bgMode === 'live' ? mainTheme.glow : 'transparent'}; color: ${st.bgMode === 'live' ? mainTheme.primary : mMuted}; transition: all 0.15s ease;">
              Video / Ảnh động (Live)
            </button>
          </div>
        </div>

        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 16px 20px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14.5px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">${st.bgMode === 'live' ? 'Độ tối, Kính mờ & Cấu hình' : 'Wallpaper, Pre-Baked Blur & Config'}</div>
              <div style="font-size: 12.5px; color: ${mMuted};">Balance artwork clarity, 120fps pre-baked frosted glass blur, or share config JSON.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: ${mLabel}; cursor: pointer;">
                <input id="agy-wp-toggle" type="checkbox" ${st.wpEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                Backdrop
              </label>
              <label title="Hiệu ứng chớp mắt tự nhiên trên ảnh nền (siêu nhẹ, 0% CPU)" style="display: ${(st.bgMode === 'static' && mainTheme.blinkConfig) ? 'flex' : 'none'}; align-items: center; gap: 6px; font-size: 12.5px; color: ${mLabel}; cursor: pointer;">
                <input id="agy-wp-blink-toggle" type="checkbox" ${st.wpBlink ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                Chớp mắt
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
                Dim
                <input id="agy-dim-slider" type="range" min="15" max="92" value="${st.dimming}" style="width: 96px; cursor: pointer; accent-color: ${isLightModal ? mainTheme.primary : '#ffffff'}; height: 5px;" />
                <span id="agy-dim-val" style="min-width: 32px; text-align: right;">${st.dimming}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
                Blur
                <input id="agy-blur-slider" type="range" min="0" max="16" value="${st.glassBlur}" style="width: 78px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-blur-val" style="min-width: 30px; text-align: right;">${st.glassBlur}px</span>
              </label>
              <label style="display: ${st.bgMode === 'static' ? 'inline-block' : 'none'}; padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Custom Image
                <input id="agy-wp-upload" type="file" accept="image/*" style="display: none;" />
              </label>
              <button id="agy-export-btn" type="button" style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Export JSON
              </button>
              <button id="agy-import-toggle" type="button" style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Import JSON
              </button>
              <button id="agy-reset-btn" type="button" style="padding: 5px 10px; border-radius: 8px; background: rgba(239, 68, 68, 0.14); border: 1px solid rgba(239, 68, 68, 0.35); color: ${isLightModal ? '#b91c1c' : '#fca5a5'}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Reset
              </button>
            </div>
          </div>
          <div id="agy-import-box" style="display: none; flex-direction: column; gap: 8px; padding-top: 8px; border-top: 1px solid ${mDivider};">
            <textarea id="agy-import-text" rows="3" placeholder='Paste exported theme config JSON here (e.g. {"themeName":"WLOP Cosmic","dimming":45,...})' style="width: 100%; box-sizing: border-box; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mainTheme.borderColor}; border-radius: 8px; padding: 8px 10px; font-family: monospace; font-size: 12px; resize: vertical;"></textarea>
            <div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px;">
              <span id="agy-import-msg" style="font-size: 12px; color: ${isLightModal ? '#b91c1c' : '#fca5a5'};"></span>
              <button id="agy-import-apply" type="button" style="padding: 5px 12px; border-radius: 7px; background: ${mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 12px; border: none; cursor: pointer;">Apply JSON</button>
            </div>
          </div>
          <div style="display: ${st.bgMode === 'static' ? 'flex' : 'none'}; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; padding-top: 10px; border-top: 1px solid ${mDivider};">
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span style="font-size: 13px; font-weight: 600; color: ${mText};">Độ phân giải & Sắc nét ảnh:</span>
              <span id="agy-wp-dims-badge" style="font-size: 11.5px; padding: 2px 8px; border-radius: 9999px; background: ${mainTheme.glow}; color: ${mainTheme.primary}; border: 1px solid ${mainTheme.borderColor}; font-weight: 500;">${escapeHtml((window.__AGY_SHARP_WP_CACHE__ && window.__AGY_SHARP_WP_CACHE__.dimsText) || 'Đang xử lý...')}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mLabel};">
                Độ phân giải
                <select id="agy-wp-res-select" style="padding: 4px 9px; border-radius: 7px; background: ${mInputBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; outline: none;">
                  ${Object.entries(WP_RES_OPTIONS).map(([val, label]) => `<option value="${val}" ${st.wpRes === val ? 'selected' : ''} style="background: #140a20; color: #f8fafc;">${escapeHtml(label)}</option>`).join('')}
                </select>
              </label>
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mLabel};">
                Độ sắc nét
                <input id="agy-sharp-slider" type="range" min="0" max="100" value="${st.wpSharp}" style="width: 105px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-sharp-val" style="min-width: 34px; text-align: right; color: ${mText}; font-weight: 500;">${st.wpSharp}%</span>
              </label>
            </div>
          </div>
        </div>

        <div id="agy-live-media-card" style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 14px; display: ${st.bgMode === 'live' ? 'flex' : 'none'}; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 2px;">
                <span style="font-size: 14px; font-weight: 600; color: ${mText};">Hình nền động (Video / GIF Live Wallpaper)</span>
                <span id="agy-live-dims-badge" style="font-size: 11px; padding: 2px 8px; border-radius: 9999px; background: ${mainTheme.glow}; color: ${mainTheme.primary}; border: 1px solid ${mainTheme.borderColor}; font-weight: 500;">${escapeHtml(st.liveMediaFile ? (window.__AGY_LIVE_MEDIA_META__ || st.liveMediaFile) : 'Đang tắt')}</span>
              </div>
              <div style="font-size: 12px; color: ${mMuted};">Hỗ trợ .mp4, .webm, .gif, .webp (tự tạm dừng khi ẩn cửa sổ) — gợi ý kho nền động miễn phí tại <strong style="color: ${mLabel};">motionbgs.com</strong>.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <label style="padding: 5px 12px; border-radius: 8px; background: ${mainTheme.glow}; border: 1px solid ${mainTheme.borderColor}; color: ${mainTheme.primary}; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap;">
                + Import Video / GIF
                <input id="agy-live-upload" type="file" accept="video/*,.mp4,.webm,.mov,.m4v,.mkv,.ogv,.gif,.webp,.apng" style="display: none;" />
              </label>
              <button id="agy-live-clear-btn" type="button" style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mLabel}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Tắt nền động
              </button>
            </div>
          </div>
          <div id="agy-live-dropzone" style="border: 1.2px dashed ${mainTheme.borderColor}; border-radius: 9px; padding: 9px 12px; text-align: center; font-size: 11.5px; color: ${mMuted}; background: ${mInputBg}; cursor: pointer; transition: border-color 0.15s ease, background-color 0.15s ease;">
            Kéo thả file Video (.mp4, .webm, .mov, .mkv) hoặc Ảnh động (.gif, .webp) vào đây — hoặc bấm <strong>+ Import Video / GIF</strong> (tối đa 500MB)
          </div>
          <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mLabel};">
              Thư viện
              <select id="agy-live-select" style="max-width: 210px; padding: 4px 9px; border-radius: 7px; background: ${mInputBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; outline: none;">
                <option value="" style="background: #140a20; color: #f8fafc;">-- Dùng ảnh tĩnh --</option>
                ${st.liveMediaFile ? `<option value="${escapeHtml(st.liveMediaFile)}" selected style="background: #140a20; color: #f8fafc;">${escapeHtml(st.liveMediaFile)}</option>` : ''}
              </select>
            </label>
            <button id="agy-live-delete-btn" type="button" title="Xóa file đang chọn khỏi user_media" style="padding: 4px 9px; border-radius: 7px; background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.30); color: ${isLightModal ? '#b91c1c' : '#fca5a5'}; font-size: 11.5px; cursor: pointer;">
              Xóa file
            </button>
            <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mLabel};">
              Chất lượng video
              <select id="agy-video-quality-select" style="padding: 4px 9px; border-radius: 7px; background: ${mInputBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; outline: none;">
                ${Object.entries(VIDEO_QUALITY_OPTIONS).map(([val, label]) => `<option value="${val}" ${st.videoQuality === val ? 'selected' : ''} style="background: #140a20; color: #f8fafc;">${escapeHtml(label)}</option>`).join('')}
              </select>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer; margin-left: auto;">
              <input id="agy-live-play-toggle" type="checkbox" ${st.liveMediaPlaying ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              Đang phát
            </label>
          </div>
          <div id="agy-live-status-msg" style="display: none; font-size: 11.5px; color: ${mainTheme.primary};"></div>
        </div>

        <div id="agy-live-media-card" style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 14px; display: ${st.bgMode === 'live' ? 'flex' : 'none'}; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Thanh trạng thái ô nhập (Quota & Context)</div>
              <div style="font-size: 12px; color: ${mMuted};">Hiển thị ngang cạnh nút chọn model. Quota 5h & Week chỉ hiện cho các model Gemini.</div>
            </div>
            <button id="agy-toggle-stat-all" type="button" style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
              ${(st.showQuota5h && st.showQuotaWeek && st.showContextWindow) ? 'Tắt tất cả' : 'Bật tất cả'}
            </button>
          </div>
          <div style="display: flex; align-items: center; gap: 18px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: ${mLabel}; cursor: pointer;">
              <input id="agy-toggle-q5h" type="checkbox" ${st.showQuota5h ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              Quota 5h (Gemini)
            </label>
            <label style="display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: ${mLabel}; cursor: pointer;">
              <input id="agy-toggle-qweek" type="checkbox" ${st.showQuotaWeek ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              Quota Week (Gemini)
            </label>
            <label style="display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: ${mLabel}; cursor: pointer;">
              <input id="agy-toggle-ctx" type="checkbox" ${st.showContextWindow ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              Context Window (Session)
            </label>
          </div>
        </div>

        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 24px; display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Chat Avatars (User & AI Agent)</div>
              <div style="font-size: 12px; color: ${mMuted};">Profile badges rendered beside chat messages (auto-compressed WebP).</div>
            </div>
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <div id="agy-user-av-preview" style="width: 30px; height: 30px; border-radius: ${st.avatarRadius}%; border: 1.5px solid ${mainTheme.primary}; background: ${mBtnBg} ${effUserAv ? `url('${safeCssUrl(effUserAv)}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: ${mMuted};">${effUserAv ? '' : 'U'}</div>
                <label style="padding: 4px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                  User
                  <input id="agy-user-av-upload" type="file" accept="image/*" style="display: none;" />
                </label>
                <button id="agy-user-av-clear" type="button" style="padding: 4px 8px; border-radius: 7px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Off</button>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <div id="agy-agent-av-preview" style="width: 30px; height: 30px; border-radius: ${st.avatarRadius}%; border: 1.5px solid ${mainTheme.secondary || mainTheme.primary}; background: ${mBtnBg} ${effAgentAv ? `url('${safeCssUrl(effAgentAv)}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: ${mMuted};">${effAgentAv ? '' : 'AI'}</div>
                <label style="padding: 4px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                  Agent
                  <input id="agy-agent-av-upload" type="file" accept="image/*" style="display: none;" />
                </label>
                <button id="agy-agent-av-clear" type="button" style="padding: 4px 8px; border-radius: 7px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Off</button>
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap; padding-top: 6px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: ${mMuted};">
              Size
              <input id="agy-av-size" type="range" min="22" max="52" value="${st.avatarSize}" style="width: 100px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-av-size-val" style="min-width: 34px;">${st.avatarSize}px</span>
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: ${mMuted};">
              Corner Radius
              <input id="agy-av-rad" type="range" min="0" max="50" value="${st.avatarRadius}" style="width: 100px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-av-rad-val" style="min-width: 34px;">${st.avatarRadius}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: ${mLabel}; margin-left: auto;">
              Hoạt ảnh Chibi
              <select id="agy-chibi-mode-select" style="padding: 4px 9px; border-radius: 7px; background: ${mInputBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; outline: none;">
                ${Object.entries(CHIBI_MODES).map(([val, label]) => `<option value="${val}" ${st.chibiMode === val ? 'selected' : ''} style="background: #140a20; color: #f8fafc;">${escapeHtml(label.trim())}</option>`).join('')}
              </select>
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: ${mMuted}; width: 100%;">
              Chibi đỏ (chat)
              <input id="agy-uchibi-size" type="range" min="50" max="200" value="${st.userChibiSize}" style="width: 120px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-uchibi-size-val" style="min-width: 40px;">${st.userChibiSize}%</span>
              <span style="margin-left: 14px;">Chibi trắng (working)</span>
              <input id="agy-wchibi-size" type="range" min="50" max="200" value="${st.workChibiSize}" style="width: 120px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-wchibi-size-val" style="min-width: 40px;">${st.workChibiSize}%</span>
            </label>
          </div>
        </div>

        <div style="margin-bottom: 28px;">
          <div style="font-size: 15px; font-weight: 600; color: ${mHeading}; margin-bottom: 4px;">User Chat Bubble</div>
          <div style="font-size: 12.5px; color: ${mMuted}; margin-bottom: 14px;">Mix and match bubble frame & ornament independently from the active wallpaper.</div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${THEME_KEYS.map(name => {
              const th = THEMES[name];
              const safeName = escapeHtml(name);
              const isSelected = name === st.bubbleName;
              const stickerTop = th.isOrnament ? Math.round((th.stickerTop || 0) * 0.85) : Math.round((th.stickerTop || 0) * 0.74);
              const stickerW = Math.round((th.stickerW || 0) * 0.78);
              const stickerH = th.isOrnament ? Math.round((th.stickerH || 0) * 0.8) : Math.round((th.stickerH || 0) * 0.78);
              return `
                <div class="agy-bubble-card" data-name="${safeName}" style="position: relative; border-radius: 12px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${isSelected ? mCardSelBg : mCardBg}; padding: 24px 18px 14px 18px; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; min-height: 112px; transition: border-color 0.15s ease, background-color 0.15s ease;">
                  <div style="display: flex; justify-content: center; align-items: center; width: 100%; margin-top: 6px; margin-bottom: 10px;">
                    <div style="position: relative; width: 192px; height: 46px; padding: 1.2px; border-radius: ${th.isScroll ? '6px' : '12px'}; background: ${th.frameBg}; box-shadow: 0 4px 14px rgba(0,0,0,0.45), 0 0 10px ${th.glow};">
                      <div style="position: relative; width: 100%; height: 100%; background: ${th.bg}; border: ${th.innerBorder || '1px solid ' + th.borderColor}; border-radius: ${th.isScroll ? '4px' : '11px'}; display: flex; align-items: center; padding: 0 16px;">
                        ${th.sticker ? `<div style="position: absolute; top: ${stickerTop}px; right: 8px; width: ${stickerW}px; height: ${stickerH}px; background-image: url('${safeCssUrl(th.sticker)}'); background-size: contain; background-position: ${th.isOrnament ? 'center' : 'bottom center'}; background-repeat: no-repeat; pointer-events: none;"></div>` : ''}
                        <span style="font-size: 13.5px; font-weight: 500; color: ${th.textColor};">Hello ✨</span>
                      </div>
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 13.5px; font-weight: 500; color: ${mText};">${safeName}</span>
                    <div class="agy-card-check-slot">${isSelected ? CHECK_SVG : ''}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div style="margin-bottom: 28px;">
          <div style="font-size: 15px; font-weight: 600; color: ${mHeading}; margin-bottom: 4px;">Composer Style</div>
          <div style="font-size: 12.5px; color: ${mMuted}; margin-bottom: 14px;">Customize the chat input frame without affecting keyboard shortcuts or attachments.</div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${Object.entries(INPUT_STYLES).map(([key, item]) => {
              const isSelected = key === st.inputStyle;
              const activeBubbleTh = THEMES[st.bubbleName] || mainTheme;
              const previewStickerStyle = activeBubbleTh.isOrnament
                ? 'top: -12px; right: 10px; width: 72px; height: 22px; background-position: center;'
                : 'top: -22px; right: 10px; width: 32px; height: 28px; background-position: bottom center;';
              const previewInnerBg = key === 'glass'
                ? (activeBubbleTh.inputGlassBg || 'rgba(20, 15, 13, 0.45)')
                : (activeBubbleTh.inputCardBg || 'rgba(26, 18, 15, 0.92)');
              return `
                <div class="agy-input-card" data-style="${key}" style="border-radius: 12px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${isSelected ? mCardSelBg : mCardBg}; padding: 16px 18px; cursor: pointer; display: flex; flex-direction: column; gap: 12px; transition: border-color 0.15s ease, background-color 0.15s ease;">
                  <div class="agy-input-preview-outer" style="position: relative; margin-top: 8px; padding: 1.5px; border-radius: 10px; background: ${key === 'double_gold' ? 'linear-gradient(135deg, #f59e0b, #fbbf24)' : activeBubbleTh.frameBg};">
                    <div class="agy-input-preview-sticker" style="position: absolute; ${previewStickerStyle} background-image: url('${safeCssUrl(activeBubbleTh.sticker || '')}'); background-size: contain; background-repeat: no-repeat; display: ${key !== 'minimal' && activeBubbleTh.sticker ? 'block' : 'none'}; pointer-events: none;"></div>
                    <div class="agy-input-preview-inner" style="background: ${previewInnerBg}; border-radius: 9px; padding: 8px 12px; font-size: 12px; color: #a1a1aa; display: flex; justify-content: space-between; align-items: center;">
                      <span>Ask anything, @ to mention...</span>
                      <span class="agy-input-preview-turbo" style="color: ${activeBubbleTh.primary}; font-size: 11px;">Send →</span>
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                      <div style="font-size: 13.5px; font-weight: 500; color: ${mText};">${escapeHtml(item.label)}</div>
                      <div style="font-size: 11.5px; color: ${mMuted};">${escapeHtml(item.desc)}</div>
                    </div>
                    <div class="agy-card-check-slot">${isSelected ? CHECK_SVG : ''}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div>
          <div style="font-size: 15px; font-weight: 600; color: ${mHeading}; margin-bottom: 4px;">Theme Presets (${THEME_KEYS.length})</div>
          <div style="font-size: 12.5px; color: ${mMuted}; margin-bottom: 14px;">Complete backdrop, palette, unified L-glass, and matching ornaments.</div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${THEME_KEYS.map(name => {
              const th = THEMES[name];
              const safeName = escapeHtml(name);
              const isSelected = name === st.themeName;
              const thumbBg = th.wallpaper
                ? `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(14,12,12,0.85)), url('${safeCssUrl(th.wallpaper)}')`
                : (th.pureBg || th.bg);
              const thumbOrnamentStyle = th.isOrnament
                ? 'right: 10px; bottom: 8px; width: 76px; height: 24px; background-position: center;'
                : 'right: 12px; bottom: 4px; width: 42px; height: 38px; background-position: bottom center;';
              return `
                <div class="agy-preset-card" data-name="${safeName}" style="border-radius: 12px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${mCardBg}; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; transition: border-color 0.15s ease;">
                  <div style="height: 68px; width: 100%; background-image: ${thumbBg}; background-size: cover; background-position: ${th.bgPosition || 'center'}; position: relative; display: flex; align-items: flex-end; padding: 8px 14px;">
                    ${th.sticker ? `<div style="position: absolute; ${thumbOrnamentStyle} background-image: url('${safeCssUrl(th.sticker)}'); background-size: contain; background-repeat: no-repeat; pointer-events: none;"></div>` : ''}
                    <span style="font-size: 13.5px; font-weight: 600; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.75);">${safeName}</span>
                  </div>
                  <div style="padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 12px; color: ${mMuted};">${escapeHtml(th.concept || '')}</span>
                    <div class="agy-card-check-slot">${isSelected ? CHECK_SVG : ''}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    function updateInputPreviews(bName) {
      const activeTh = THEMES[bName] || THEMES[DEFAULT_THEME_KEY];
      container.querySelectorAll('.agy-input-card').forEach(card => {
        const key = card.dataset.style;
        const outer = card.querySelector('.agy-input-preview-outer');
        if (outer) {
          outer.style.background = key === 'double_gold'
            ? 'linear-gradient(135deg, #f59e0b, #fbbf24)'
            : activeTh.frameBg;
        }
        const inner = card.querySelector('.agy-input-preview-inner');
        if (inner) {
          inner.style.background = key === 'glass'
            ? (activeTh.inputGlassBg || 'rgba(20, 15, 13, 0.45)')
            : (activeTh.inputCardBg || 'rgba(26, 18, 15, 0.92)');
        }
        const sticker = card.querySelector('.agy-input-preview-sticker');
        if (sticker) {
          if (key !== 'minimal' && activeTh.sticker) {
            sticker.style.display = 'block';
            sticker.style.backgroundImage = `url('${activeTh.sticker}')`;
            if (activeTh.isOrnament) {
              sticker.style.top = '-12px';
              sticker.style.width = '72px';
              sticker.style.height = '22px';
              sticker.style.backgroundPosition = 'center';
            } else {
              sticker.style.top = '-22px';
              sticker.style.width = '32px';
              sticker.style.height = '28px';
              sticker.style.backgroundPosition = 'bottom center';
            }
          } else {
            sticker.style.display = 'none';
          }
        }
        const turbo = card.querySelector('.agy-input-preview-turbo');
        if (turbo) {
          turbo.style.color = activeTh.primary;
        }
      });
    }

    const slider = container.querySelector('#agy-dim-slider');
    const valLabel = container.querySelector('#agy-dim-val');
    slider.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10);
      valLabel.textContent = v + '%';
      applyTheme({ dimming: v });
    });

    const wpToggle = container.querySelector('#agy-wp-toggle');
    wpToggle.addEventListener('change', (e) => {
      applyTheme({ wpEnabled: e.target.checked });
    });

    const wpBlinkToggle = container.querySelector('#agy-wp-blink-toggle');
    if (wpBlinkToggle) {
      wpBlinkToggle.addEventListener('change', (e) => {
        applyTheme({ wpBlink: e.target.checked });
      });
    }

    const wpUpload = container.querySelector('#agy-wp-upload');
    wpUpload.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressWallpaperFile(file, (dataUrl) => {
        applyTheme({ customWp: dataUrl, wpEnabled: true });
        const toggle = container.querySelector('#agy-wp-toggle');
        if (toggle) toggle.checked = true;
      });
    });

    const userAvUpload = container.querySelector('#agy-user-av-upload');
    const userAvPreview = container.querySelector('#agy-user-av-preview');
    const userAvClear = container.querySelector('#agy-user-av-clear');
    const agentAvUpload = container.querySelector('#agy-agent-av-upload');
    const agentAvPreview = container.querySelector('#agy-agent-av-preview');
    const agentAvClear = container.querySelector('#agy-agent-av-clear');

    function syncAvPreview(el, url, fallbackText) {
      if (!el) return;
      if (url) {
        el.style.backgroundImage = `url("${url}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.textContent = '';
      } else {
        el.style.backgroundImage = 'none';
        el.textContent = fallbackText;
      }
    }

    if (userAvUpload) {
      userAvUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressAvatarFile(file, (dataUrl) => {
          applyTheme({ userAvatar: dataUrl });
          syncAvPreview(userAvPreview, dataUrl, 'U');
        });
      });
    }
    if (userAvClear) {
      userAvClear.addEventListener('click', () => {
        applyTheme({ userAvatar: 'none' });
        syncAvPreview(userAvPreview, '', 'U');
      });
    }
    if (agentAvUpload) {
      agentAvUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressAvatarFile(file, (dataUrl) => {
          applyTheme({ agentAvatar: dataUrl });
          syncAvPreview(agentAvPreview, dataUrl, 'AI');
        });
      });
    }
    if (agentAvClear) {
      agentAvClear.addEventListener('click', () => {
        applyTheme({ agentAvatar: 'none' });
        syncAvPreview(agentAvPreview, '', 'AI');
      });
    }

    const blurSlider = container.querySelector('#agy-blur-slider');
    const blurLabel = container.querySelector('#agy-blur-val');
    if (blurSlider) {
      blurSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (blurLabel) blurLabel.textContent = v + 'px';
        applyTheme({ glassBlur: v });
      });
    }

    const wpResSelect = container.querySelector('#agy-wp-res-select');
    if (wpResSelect) {
      wpResSelect.addEventListener('change', (e) => {
        updateWpDimsBadge('Đang nâng cấp...');
        applyTheme({ wpRes: e.target.value });
      });
    }

    const sharpSlider = container.querySelector('#agy-sharp-slider');
    const sharpLabel = container.querySelector('#agy-sharp-val');
    if (sharpSlider) {
      sharpSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (sharpLabel) sharpLabel.textContent = v + '%';
        applyTheme({ wpSharp: v });
      });
    }

    const avSizeSlider = container.querySelector('#agy-av-size');
    const avSizeVal = container.querySelector('#agy-av-size-val');
    if (avSizeSlider) {
      avSizeSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (avSizeVal) avSizeVal.textContent = v + 'px';
        applyTheme({ avatarSize: v });
      });
    }

    const avRadSlider = container.querySelector('#agy-av-rad');
    const avRadVal = container.querySelector('#agy-av-rad-val');
    if (avRadSlider) {
      avRadSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (avRadVal) avRadVal.textContent = v + '%';
        if (userAvPreview) userAvPreview.style.borderRadius = v + '%';
        if (agentAvPreview) agentAvPreview.style.borderRadius = v + '%';
        applyTheme({ avatarRadius: v });
      });
    }

    [['#agy-uchibi-size', '#agy-uchibi-size-val', 'userChibiSize'], ['#agy-wchibi-size', '#agy-wchibi-size-val', 'workChibiSize']].forEach(([sel, valSel, key]) => {
      const sl = container.querySelector(sel);
      const vl = container.querySelector(valSel);
      if (!sl) return;
      sl.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (vl) vl.textContent = v + '%';
        applyTheme({ [key]: v });
      });
    });

    const chibiModeSelect = container.querySelector('#agy-chibi-mode-select');
    if (chibiModeSelect) {
      chibiModeSelect.addEventListener('change', (e) => {
        applyTheme({ chibiMode: e.target.value });
      });
    }

    const q5hToggle = container.querySelector('#agy-toggle-q5h');
    const qweekToggle = container.querySelector('#agy-toggle-qweek');
    const ctxToggle = container.querySelector('#agy-toggle-ctx');
    const statAllBtn = container.querySelector('#agy-toggle-stat-all');
    const syncStatAllLabel = () => {
      if (!statAllBtn) return;
      const cur = getState();
      statAllBtn.textContent = (cur.showQuota5h && cur.showQuotaWeek && cur.showContextWindow) ? 'Tắt tất cả' : 'Bật tất cả';
    };
    if (q5hToggle) {
      q5hToggle.addEventListener('change', (e) => {
        applyTheme({ showQuota5h: e.target.checked });
        syncStatAllLabel();
      });
    }
    if (qweekToggle) {
      qweekToggle.addEventListener('change', (e) => {
        applyTheme({ showQuotaWeek: e.target.checked });
        syncStatAllLabel();
      });
    }
    if (ctxToggle) {
      ctxToggle.addEventListener('change', (e) => {
        applyTheme({ showContextWindow: e.target.checked });
        syncStatAllLabel();
      });
    }
    if (statAllBtn) {
      statAllBtn.addEventListener('click', () => {
        const cur = getState();
        const nextVal = !(cur.showQuota5h && cur.showQuotaWeek && cur.showContextWindow);
        if (q5hToggle) q5hToggle.checked = nextVal;
        if (qweekToggle) qweekToggle.checked = nextVal;
        if (ctxToggle) ctxToggle.checked = nextVal;
        applyTheme({ showQuota5h: nextVal, showQuotaWeek: nextVal, showContextWindow: nextVal });
        syncStatAllLabel();
      });
    }

    const modeStaticBtn = container.querySelector('#agy-mode-static-btn');
    const modeLiveBtn = container.querySelector('#agy-mode-live-btn');
    if (modeStaticBtn) {
      modeStaticBtn.addEventListener('click', () => {
        applyTheme({ bgMode: 'static' });
        renderThemePanels(container);
      });
    }
    if (modeLiveBtn) {
      modeLiveBtn.addEventListener('click', () => {
        applyTheme({ bgMode: 'live', wpEnabled: true });
        renderThemePanels(container);
      });
    }

    const liveUpload = container.querySelector('#agy-live-upload');
    const liveSelect = container.querySelector('#agy-live-select');
    const liveClearBtn = container.querySelector('#agy-live-clear-btn');
    const liveDeleteBtn = container.querySelector('#agy-live-delete-btn');
    const videoQualitySelect = container.querySelector('#agy-video-quality-select');
    const livePlayToggle = container.querySelector('#agy-live-play-toggle');
    const liveStatusMsg = container.querySelector('#agy-live-status-msg');
    const setLiveMsg = (txt) => {
      if (!liveStatusMsg) return;
      liveStatusMsg.textContent = txt || '';
      liveStatusMsg.style.display = txt ? 'block' : 'none';
    };

    const refreshLiveMediaList = () => {
      const base = window.__AGY_MEDIA_BASE__;
      if (!base || !liveSelect) return;
      fetch(base + '/list').then(r => r.json()).then(data => {
        if (!data || !data.ok || !Array.isArray(data.items)) return;
        const curFile = getState().liveMediaFile;
        liveSelect.innerHTML = `<option value="" style="background: #140a20; color: #f8fafc;">-- Dùng ảnh tĩnh --</option>` +
          data.items.map(it => {
            const mb = (it.size / (1024 * 1024)).toFixed(1);
            const tag = it.type === 'video' ? 'MP4/Video' : 'GIF/Ảnh động';
            return `<option value="${escapeHtml(it.name)}" data-type="${it.type}" ${curFile === it.name ? 'selected' : ''} style="background: #140a20; color: #f8fafc;">${escapeHtml(it.name)} (${mb}MB · ${tag})</option>`;
          }).join('');
      }).catch(() => {});
    };
    refreshLiveMediaList();

    const handleLiveImportFile = async (file) => {
      if (!file) return;
      const base = window.__AGY_MEDIA_BASE__;
      if (!base) {
        setLiveMsg('Media server chưa sẵn sàng — hãy khởi động lại theme daemon.');
        return;
      }
      setLiveMsg(`Đang import ${file.name} (${(file.size / 1048576).toFixed(1)} MB)...`);
      try {
        const resp = await fetch(`${base}/upload?name=${encodeURIComponent(file.name)}`, {
          method: 'POST',
          body: file
        });
        const data = await resp.json();
        if (!data || !data.ok) throw new Error((data && data.error) || 'Import thất bại');
        window.__AGY_LIVE_MEDIA_VER__ = String(data.ts || Date.now());
        window.__AGY_LIVE_MEDIA_KEY__ = '';
        applyTheme({ bgMode: 'live', liveMediaFile: data.name, liveMediaType: data.type, liveMediaPlaying: true, wpEnabled: true });
        if (livePlayToggle) livePlayToggle.checked = true;
        setLiveMsg(`Đã import & áp dụng ngay: ${data.name} ✓`);
        refreshLiveMediaList();
      } catch (err) {
        setLiveMsg('Lỗi import: ' + err.message);
      }
    };

    if (liveUpload) {
      liveUpload.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        await handleLiveImportFile(file);
        e.target.value = '';
      });
    }
    const liveDropzone = container.querySelector('#agy-live-dropzone');
    if (liveDropzone) {
      liveDropzone.addEventListener('click', () => {
        if (liveUpload) liveUpload.click();
      });
      liveDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        liveDropzone.style.borderColor = mainTheme.primary;
        liveDropzone.style.background = mainTheme.glow;
      });
      liveDropzone.addEventListener('dragleave', () => {
        liveDropzone.style.borderColor = mainTheme.borderColor;
        liveDropzone.style.background = mInputBg;
      });
      liveDropzone.addEventListener('drop', async (e) => {
        e.preventDefault();
        liveDropzone.style.borderColor = mainTheme.borderColor;
        liveDropzone.style.background = mInputBg;
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        await handleLiveImportFile(file);
      });
    }
    if (liveSelect) {
      liveSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val) {
          applyTheme({ bgMode: 'static', liveMediaFile: '', liveMediaType: '' });
          renderThemePanels(container);
          return;
        }
        const opt = e.target.selectedOptions && e.target.selectedOptions[0];
        const mType = (opt && opt.dataset && opt.dataset.type) || (/\.(mp4|webm|mov|m4v)$/i.test(val) ? 'video' : 'image');
        applyTheme({ bgMode: 'live', liveMediaFile: val, liveMediaType: mType, liveMediaPlaying: true, wpEnabled: true });
        if (livePlayToggle) livePlayToggle.checked = true;
        setLiveMsg(`Đang dùng nền động: ${val}`);
      });
    }
    if (liveClearBtn) {
      liveClearBtn.addEventListener('click', () => {
        applyTheme({ bgMode: 'static' });
        renderThemePanels(container);
      });
    }
    if (liveDeleteBtn) {
      liveDeleteBtn.addEventListener('click', async () => {
        const val = liveSelect && liveSelect.value;
        const base = window.__AGY_MEDIA_BASE__;
        if (!val || !base) return;
        try {
          await fetch(`${base}/media/${encodeURIComponent(val)}`, { method: 'DELETE' });
          if (getState().liveMediaFile === val) {
            applyTheme({ liveMediaFile: '', liveMediaType: '' });
          }
          setLiveMsg(`Đã xóa ${val}.`);
          refreshLiveMediaList();
        } catch (_) {}
      });
    }
    if (videoQualitySelect) {
      videoQualitySelect.addEventListener('change', (e) => {
        applyTheme({ videoQuality: e.target.value });
        setLiveMsg(`Chất lượng video: ${VIDEO_QUALITY_OPTIONS[e.target.value] || e.target.value}`);
      });
    }
    if (livePlayToggle) {
      livePlayToggle.addEventListener('change', (e) => {
        applyTheme({ liveMediaPlaying: e.target.checked });
      });
    }

    const exportBtn = container.querySelector('#agy-export-btn');
    const importToggle = container.querySelector('#agy-import-toggle');
    const importBox = container.querySelector('#agy-import-box');
    const importText = container.querySelector('#agy-import-text');
    const importApply = container.querySelector('#agy-import-apply');
    const importMsg = container.querySelector('#agy-import-msg');

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const json = JSON.stringify(getState(), null, 2);
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(json).then(() => {
            exportBtn.textContent = 'Copied ✓';
            setTimeout(() => { exportBtn.textContent = 'Export JSON'; }, 1500);
          }).catch(() => {
            if (importBox && importText) {
              importBox.style.display = 'flex';
              importText.value = json;
              importText.select();
            }
          });
        } else if (importBox && importText) {
          importBox.style.display = 'flex';
          importText.value = json;
          importText.select();
        }
      });
    }
    if (importToggle && importBox) {
      importToggle.addEventListener('click', () => {
        importBox.style.display = importBox.style.display === 'none' ? 'flex' : 'none';
        if (importMsg) importMsg.textContent = '';
      });
    }
    if (importApply && importText) {
      importApply.addEventListener('click', () => {
        try {
          const parsed = JSON.parse(importText.value.trim());
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            throw new Error('Config must be a JSON object');
          }
          const allowed = {};
          const keys = ['themeName', 'bubbleName', 'inputStyle', 'dimming', 'wpEnabled', 'customWp', 'userAvatar', 'agentAvatar', 'glassBlur', 'avatarSize', 'avatarRadius', 'wpRes', 'wpSharp', 'userChibi', 'workingChibi', 'chibiMode', 'userChibiSize', 'workChibiSize', 'wpBlink', 'showQuota5h', 'showQuotaWeek', 'showContextWindow', 'liveMediaFile', 'liveMediaType', 'videoQuality', 'liveMediaPlaying', 'bgMode'];
          keys.forEach((k) => {
            if (parsed[k] !== undefined) allowed[k] = parsed[k];
          });
          applyTheme(allowed);
          renderThemePanels(container);
        } catch (err) {
          if (importMsg) importMsg.textContent = 'Invalid JSON: ' + err.message;
        }
      });
    }

    const resetBtn = container.querySelector('#agy-reset-btn');
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_CUSTOM_WP);
      localStorage.removeItem(STORAGE_USER_AVATAR);
      localStorage.removeItem(STORAGE_AGENT_AVATAR);
      localStorage.removeItem(STORAGE_GLASS_BLUR);
      localStorage.removeItem(STORAGE_AVATAR_SIZE);
      localStorage.removeItem(STORAGE_AVATAR_RADIUS);
      localStorage.removeItem(STORAGE_THEME);
      localStorage.removeItem(STORAGE_BUBBLE);
      localStorage.removeItem(STORAGE_INPUT);
      localStorage.removeItem(STORAGE_DIMMING);
      localStorage.removeItem(STORAGE_WP_ENABLED);
      localStorage.removeItem(STORAGE_WP_RES);
      localStorage.removeItem(STORAGE_WP_SHARP);
      localStorage.removeItem(STORAGE_USER_CHIBI);
      localStorage.removeItem(STORAGE_WORK_CHIBI);
      localStorage.removeItem(STORAGE_CHIBI_MODE);
      localStorage.removeItem(STORAGE_USER_CHIBI_SIZE);
      localStorage.removeItem(STORAGE_WORK_CHIBI_SIZE);
      localStorage.removeItem(STORAGE_WP_BLINK);
      localStorage.removeItem(STORAGE_SHOW_QUOTA_5H);
      localStorage.removeItem(STORAGE_SHOW_QUOTA_WEEK);
      localStorage.removeItem(STORAGE_SHOW_CTX_WINDOW);
      localStorage.removeItem(STORAGE_LIVE_MEDIA_FILE);
      localStorage.removeItem(STORAGE_LIVE_MEDIA_TYPE);
      localStorage.removeItem(STORAGE_VIDEO_QUALITY);
      localStorage.removeItem(STORAGE_LIVE_PLAYING);
      localStorage.removeItem(STORAGE_BG_MODE);
      applyTheme({
        themeName: DEFAULT_THEME_KEY,
        bubbleName: DEFAULT_THEME_KEY,
        inputStyle: 'sync',
        dimming: 69,
        wpEnabled: true,
        customWp: '',
        userAvatar: '',
        agentAvatar: '',
        glassBlur: 3,
        avatarSize: 32,
        avatarRadius: 50,
        wpRes: '3840',
        wpSharp: 30,
        userChibi: '',
        workingChibi: '',
        chibiMode: 'always',
        userChibiSize: 100,
        workChibiSize: 100,
        wpBlink: true,
        showQuota5h: true,
        showQuotaWeek: true,
        showContextWindow: true,
        liveMediaFile: '',
        liveMediaType: '',
        videoQuality: 'auto',
        liveMediaPlaying: true,
        bgMode: 'static'
      });
      renderThemePanels(container);
    });

    container.querySelectorAll('.agy-preset-card').forEach(card => {
      card.addEventListener('click', () => {
        const name = card.dataset.name;
        applyTheme({ themeName: name, bubbleName: name, customWp: '' });
        renderThemePanels(container);
      });
    });

    container.querySelectorAll('.agy-bubble-card').forEach(card => {
      card.addEventListener('click', () => {
        const name = card.dataset.name;
        applyTheme({ bubbleName: name });

        container.querySelectorAll('.agy-bubble-card').forEach(b => {
          const isSel = b.dataset.name === name;
          b.style.border = isSel ? mCardSelBorder : ('1px solid ' + mBorder);
          b.style.background = isSel ? mCardSelBg : mCardBg;
          const slot = b.querySelector('.agy-card-check-slot');
          if (slot) slot.innerHTML = isSel ? CHECK_SVG : '';
        });

        updateInputPreviews(name);
      });
    });

    container.querySelectorAll('.agy-input-card').forEach(card => {
      card.addEventListener('click', () => {
        const styleKey = card.dataset.style;
        applyTheme({ inputStyle: styleKey });

        container.querySelectorAll('.agy-input-card').forEach(c => {
          const isSel = c.dataset.style === styleKey;
          c.style.border = isSel ? mCardSelBorder : ('1px solid ' + mBorder);
          c.style.background = isSel ? mCardSelBg : mCardBg;
          const slot = c.querySelector('.agy-card-check-slot');
          if (slot) slot.innerHTML = isSel ? CHECK_SVG : '';
        });
      });
    });
  }

  function injectMainSidebarButton() {
    if (document.getElementById('agy-custom-theme-sidebar-btn')) return;

    const sidebar = document.querySelector('.bg-sidebar');
    if (!sidebar) return;

    const pluginsBtn = sidebar.querySelector('[data-testid="plugins-button"], a[href="/customizations"]');
    const spans = pluginsBtn ? [] : Array.from(sidebar.querySelectorAll('span'));
    const customSpan = pluginsBtn ? null : spans.find(s => {
      const t = s.textContent?.trim();
      return t === 'Plugins' || t === 'Customizations';
    });
    const row = pluginsBtn || (customSpan ? (customSpan.closest('a, button, div[role="button"], .group\\/headerbtn') || customSpan.parentElement) : null);
    if (!row || !row.parentNode) return;

    const btn = document.createElement('button');
    btn.id = 'agy-custom-theme-sidebar-btn';
    btn.type = 'button';
    const isInlinePluginRow = Boolean(row.parentElement && row.parentElement.className && row.parentElement.className.includes('plugin-row'));
    btn.className = (isInlinePluginRow ? 'shrink-0 ' : 'w-full min-w-0 ') + 'flex items-center gap-2 px-2.5 py-1.5 text-sm font-normal text-foreground hover:bg-sidebar-muted rounded-lg transition-colors cursor-pointer select-none';
    btn.style.cssText = 'text-align: left;';
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
      <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Custom theme</span>
    `;

    row.parentNode.insertBefore(btn, row.nextSibling);

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
    });
  }

  function injectSettingsModalButton() {
    const modal = document.querySelector('.settings-modal-container');
    if (!modal || document.getElementById('agy-custom-theme-settings-btn')) return;

    const headers = Array.from(modal.querySelectorAll('h2, h3'));
    const appearanceHeader = headers.find(h => h.textContent?.trim() === 'Appearance');
    if (!appearanceHeader) return;

    let targetContainer = appearanceHeader.parentElement;
    while (targetContainer && !targetContainer.className.includes('justify-between') && targetContainer !== modal) {
      targetContainer = targetContainer.parentElement;
    }

    if (!targetContainer || !targetContainer.parentNode) return;

    Array.from(targetContainer.parentNode.children).forEach(child => {
      if (child.id === 'agy-custom-theme-settings-btn') child.remove();
    });

    const activeSt = getState();
    const activeTh = THEMES[activeSt.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const btn = document.createElement('button');
    btn.id = 'agy-custom-theme-settings-btn';
    btn.type = 'button';
    btn.className = 'select-none rounded px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer';
    btn.style.cssText = `background: ${activeTh.btnBg || 'rgba(15, 30, 58, 0.72)'}; color: ${activeTh.isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${activeTh.borderColor || 'rgba(255, 255, 255, 0.25)'}; box-shadow: 0 2px 10px ${activeTh.glow || 'rgba(0, 0, 0, 0.25)'}; margin-top: 8px; margin-bottom: 8px; display: inline-flex; align-items: center; gap: 6px;`;
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
      <span>Open Custom Theme Studio</span>
    `;

    targetContainer.parentNode.insertBefore(btn, targetContainer.nextSibling);

    btn.addEventListener('click', () => {
      window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
    });
  }

  function hookSidebarScroll() {
    if (!window.__AGY_SCROLL_AC__) return;
    const scrollers = document.querySelectorAll('.agy-shell .bg-sidebar .overflow-y-auto');
    scrollers.forEach(sc => {
      if (sc.dataset.agyScrollBound) return;
      sc.dataset.agyScrollBound = '1';
      const sync = () => sc.classList.toggle('agy-scrolled', sc.scrollTop > 2);
      sync();
      sc.addEventListener('scroll', sync, { passive: true, signal: window.__AGY_SCROLL_AC__.signal });
    });
  }

  function parseBgPosRatio(posStr) {
    const parts = String(posStr || 'center center').trim().split(/\s+/);
    const mapTok = (tok, fallback) => {
      if (!tok || tok === 'center') return 0.5;
      if (tok === 'left' || tok === 'top') return 0;
      if (tok === 'right' || tok === 'bottom') return 1;
      if (tok.endsWith('%')) {
        const v = parseFloat(tok);
        return Number.isFinite(v) ? v / 100 : fallback;
      }
      return fallback;
    };
    return [mapTok(parts[0], 0.5), mapTok(parts[1] || 'center', 0.5)];
  }

  function syncBlinkLayer(shell, shellRect) {
    const st = getState();
    const mainTheme = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const bc = (st.wpEnabled && st.bgMode === 'static' && st.wpBlink && !st.customWp && mainTheme.blinkConfig) ? mainTheme.blinkConfig : null;
    let root = document.getElementById('agy-wp-blink-root');
    if (!bc) {
      if (root) root.remove();
      return;
    }
    if (!root || root.parentElement !== shell) {
      if (root) root.remove();
      root = document.createElement('div');
      root.id = 'agy-wp-blink-root';
      root.innerHTML = '<div id="agy-wp-blink-patch"><div class="agy-blink-half"></div><div class="agy-blink-closed"></div></div>';
      shell.appendChild(root);
    }
    const cw = shellRect.width || window.innerWidth;
    const ch = shellRect.height || window.innerHeight;
    if (cw < 10 || ch < 10) return;
    const [px, py] = parseBgPosRatio(mainTheme.bgPosition);
    const scale = Math.max(cw / bc.imgW, ch / bc.imgH);
    const rw = bc.imgW * scale;
    const rh = bc.imgH * scale;
    const ox = (cw - rw) * px;
    const oy = (ch - rh) * py;
    shell.style.setProperty('--agy-blink-l', (ox + bc.cropX * scale).toFixed(2) + 'px');
    shell.style.setProperty('--agy-blink-t', (oy + bc.cropY * scale).toFixed(2) + 'px');
    shell.style.setProperty('--agy-blink-w', (bc.cropW * scale).toFixed(2) + 'px');
    shell.style.setProperty('--agy-blink-h', (bc.cropH * scale).toFixed(2) + 'px');
  }

  function syncShellMetrics() {
    const shell = document.querySelector('.agy-shell');
    if (!shell) return;
    const split = shell.querySelector('[data-testid="sidebar-split"]');
    const sidebarPane = split ? split.firstElementChild : null;
    const titleBar = shell.querySelector('[class*="@container/titlebar"]');
    const sw = sidebarPane ? Math.round(sidebarPane.getBoundingClientRect().width) : 0;
    const shellRect = shell.getBoundingClientRect();
    const hdrBottom = titleBar ? Math.round(titleBar.getBoundingClientRect().bottom - shellRect.top) : 35;
    shell.style.setProperty('--agy-sidebar-w', sw + 'px');
    shell.style.setProperty('--agy-hdr-h', hdrBottom + 'px');
    syncBlinkLayer(shell, shellRect);

    const hasHoleAttr = document.body.getAttribute('data-has-browser-hole') === 'true';
    const holeEl = hasHoleAttr ? shell.querySelector('[data-browser-hole]:not([data-browser-hole="false"])') : null;
    if (holeEl) {
      if (window.__AGY_SHELL_RO__ && window.__AGY_HOLE_EL__ !== holeEl) {
        try { window.__AGY_SHELL_RO__.observe(holeEl); } catch (e) {}
        window.__AGY_HOLE_EL__ = holeEl;
      }
      const hRect = holeEl.getBoundingClientRect();
      if (hRect.width > 1 && hRect.height > 1) {
        const l = Math.max(0, Math.round(hRect.left - shellRect.left));
        const t = Math.max(0, Math.round(hRect.top - shellRect.top));
        const r = Math.max(l, Math.round(hRect.right - shellRect.left));
        const b = Math.max(t, Math.round(hRect.bottom - shellRect.top));
        shell.style.setProperty(
          '--agy-hole-clip',
          `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${l}px ${t}px, ${r}px ${t}px, ${r}px ${b}px, ${l}px ${b}px, ${l}px ${t}px)`
        );
        shell.dataset.agyHoleActive = '1';
        delete shell.dataset.agySideGlass;
        return;
      }
    }
    window.__AGY_HOLE_EL__ = null;
    delete shell.dataset.agyHoleActive;
    shell.style.removeProperty('--agy-hole-clip');

    const sideBody = shell.querySelector('[data-side-panel-body="true"]');
    if (sideBody) {
      if (window.__AGY_SHELL_RO__ && window.__AGY_SIDE_EL__ !== sideBody) {
        try { window.__AGY_SHELL_RO__.observe(sideBody); } catch (e) {}
        window.__AGY_SIDE_EL__ = sideBody;
      }
      const sRect = sideBody.getBoundingClientRect();
      const hasContent = sideBody.children.length > 0;
      if (hasContent && sRect.width > 24 && sRect.height > 24 && sRect.left < shellRect.right - 8 && sRect.right > shellRect.left + 8) {
        const sl = Math.max(sw, Math.round(sRect.left - shellRect.left));
        const st = Math.max(hdrBottom, Math.round(sRect.top - shellRect.top));
        const sr = Math.min(Math.round(shellRect.width), Math.max(sl, Math.round(sRect.right - shellRect.left)));
        const sb = Math.min(Math.round(shellRect.height), Math.max(st, Math.round(sRect.bottom - shellRect.top)));
        if (sr - sl > 20 && sb - st > 20) {
          shell.style.setProperty('--agy-side-l', sl + 'px');
          shell.style.setProperty('--agy-side-t', st + 'px');
          shell.style.setProperty('--agy-side-r', sr + 'px');
          shell.style.setProperty('--agy-side-b', sb + 'px');
          shell.dataset.agySideGlass = '1';
          return;
        }
      }
    }
    delete shell.dataset.agySideGlass;
  }

  function hookShellMetrics(forceSync = false) {
    const shell = document.querySelector('.agy-shell');
    if (!shell) return;
    let needsSync = forceSync;
    if (!shell.dataset.agyTboMounted) {
      shell.dataset.agyTboMounted = '1';
      scheduleTitleBarSync();
      needsSync = true;
    }
    if (window.__AGY_LAST_GLASS__ && window.__AGY_LAST_GLASS__.url && !shell.style.getPropertyValue('--agy-l-glass-bg')) {
      shell.style.setProperty('--agy-l-glass-bg', 'url("' + window.__AGY_LAST_GLASS__.url + '")');
    }
    if (window.__AGY_SHARP_WP_CACHE__ && window.__AGY_SHARP_WP_CACHE__.blobUrl && !shell.style.getPropertyValue('--agy-active-wp')) {
      shell.style.setProperty('--agy-active-wp', 'url("' + window.__AGY_SHARP_WP_CACHE__.blobUrl + '")');
    }
    if (!window.__AGY_SHELL_RO__ && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncShellMetrics);
      ro.observe(shell);
      window.__AGY_SHELL_RO__ = ro;
      needsSync = true;
    }
    if (window.__AGY_SHELL_RO__) {
      const sidebarPane = shell.querySelector('[data-testid="sidebar-split"]')?.firstElementChild;
      if (sidebarPane && window.__AGY_SIDEBAR_PANE_EL__ !== sidebarPane) {
        try { window.__AGY_SHELL_RO__.observe(sidebarPane); } catch (e) {}
        window.__AGY_SIDEBAR_PANE_EL__ = sidebarPane;
        needsSync = true;
      }
    }
    const holeEl = document.body.getAttribute('data-has-browser-hole') === 'true'
      ? shell.querySelector('[data-browser-hole]:not([data-browser-hole="false"])')
      : null;
    const sideBody = shell.querySelector('[data-side-panel-body="true"]');
    if (holeEl !== window.__AGY_HOLE_EL__ || sideBody !== window.__AGY_SIDE_EL__) {
      needsSync = true;
    }
    if (needsSync) syncShellMetrics();
  }

  function formatCompactTokens(n) {
    const num = Number(n) || 0;
    if (num >= 1000000) return (num / 1000000).toFixed(num >= 10000000 ? 1 : 2).replace(/\.0+$/, '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(num >= 100000 ? 0 : 1).replace(/\.0$/, '') + 'k';
    return String(num);
  }

  function formatDurationShort(ms) {
    const m = Math.max(0, Math.round((Number(ms) || 0) / 60000));
    if (m <= 0) return '—';
    const d = Math.floor(m / 1440);
    const h = Math.floor((m % 1440) / 60);
    const remM = m % 60;
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${remM}m`;
    return `${remM}m`;
  }

  function getActiveConversationId() {
    const m = String(location.pathname || '').match(/\/c\/([a-f0-9-]{8,64})/i);
    return m ? m[1] : '';
  }

  function getActiveModelLabel() {
    const btn = document.querySelector('.surface-composer [data-testid="model-selector-trigger"]');
    if (btn) {
      const txt = (btn.innerText || btn.getAttribute('aria-label') || '').trim();
      if (txt) return txt;
    }
    const tel = window.__AGY_TELEMETRY__;
    if (tel && tel.context && tel.context.model) return tel.context.model;
    return '';
  }

  function isGeminiModelSelected(label) {
    const s = String(label || '').toLowerCase();
    if (!s) return true;
    if (s.includes('claude') || s.includes('sonnet') || s.includes('opus') || s.includes('haiku')) return false;
    return s.includes('gemini') || s.includes('neon') || s.includes('carbon') || s.includes('flash') || s.includes('pro');
  }

  function parseResetDurationMs(str) {
    const s = String(str || '');
    let ms = 0;
    const d = s.match(/(\d+)\s*(?:days?|d)\b/i);
    const h = s.match(/(\d+)\s*(?:hours?|hrs?|h)\b/i);
    const m = s.match(/(\d+)\s*(?:minutes?|mins?|m)\b/i);
    if (d) ms += parseInt(d[1], 10) * 86400000;
    if (h) ms += parseInt(h[1], 10) * 3600000;
    if (m) ms += parseInt(m[1], 10) * 60000;
    return ms;
  }

  function quotaPctColor(pct) {
    if (pct === null || pct === undefined || !Number.isFinite(pct)) return '#a1a1aa';
    if (pct <= 15) return '#ef4444';
    if (pct <= 40) return '#f59e0b';
    return '#22c55e';
  }

  function readLiveGemini5hFromReact() {
    const now = Date.now();
    if (window.__AGY_REACT_Q5_CACHE__ && now - window.__AGY_REACT_Q5_CACHE__.ts < 2000) {
      return window.__AGY_REACT_Q5_CACHE__.val;
    }
    let val = null;
    try {
      const root = document.getElementById('root') || document.body.firstElementChild;
      const fk = root && Object.keys(root).find(k => k.startsWith('__reactContainer') || k.startsWith('__reactFiber'));
      let fiber = fk ? root[fk] : null;
      if (fiber && fiber.current) fiber = fiber.current;
      if (fiber) {
        const visited = new Set();
        const queue = [fiber];
        let steps = 0;
        const activeLabel = getActiveModelLabel().toLowerCase();
        while (queue.length && steps < 4000 && !val) {
          steps++;
          const node = queue.shift();
          if (!node || visited.has(node)) continue;
          visited.add(node);
          const check = (obj) => {
            if (!obj || typeof obj !== 'object' || !obj.cascadeModelConfigData) return;
            const list = obj.cascadeModelConfigData.clientModelConfigs;
            if (!Array.isArray(list)) return;
            const geminis = list.filter(m => m && /gemini/i.test(m.label || '') && m.quotaInfo && typeof m.quotaInfo.remainingFraction === 'number');
            if (!geminis.length) return;
            const picked = geminis.find(m => activeLabel && String(m.label || '').toLowerCase().replace(/[()]/g, '') === activeLabel.replace(/[()]/g, '')) || geminis[0];
            const qi = picked.quotaInfo;
            const pct = Math.min(100, Math.max(0, Math.round(qi.remainingFraction * 100)));
            const sec = qi.resetTime && qi.resetTime.seconds ? Number(qi.resetTime.seconds) : 0;
            val = {
              pct,
              resetAtMs: sec > 0 ? sec * 1000 : 0,
              label: picked.label || 'Gemini'
            };
          };
          if (node.memoizedProps && node.memoizedProps.value) check(node.memoizedProps.value);
          let ms = node.memoizedState;
          let depth = 0;
          while (ms && depth < 15 && !val) {
            depth++;
            check(ms.memoizedState);
            ms = ms.next;
          }
          if (node.child) queue.push(node.child);
          if (node.sibling) queue.push(node.sibling);
        }
      }
    } catch (_) {}
    window.__AGY_REACT_Q5_CACHE__ = { ts: now, val };
    return val;
  }

  function readSyncedQuota() {
    try {
      const raw = localStorage.getItem(STORAGE_SYNCED_QUOTA);
      const parsed = raw ? JSON.parse(raw) : (window.__AGY_INITIAL_CONFIG__ && window.__AGY_INITIAL_CONFIG__.syncedQuota);
      if (!parsed || typeof parsed !== 'object') return null;
      if (Date.now() - (parsed.syncedAt || 0) > 7 * 24 * 60 * 60 * 1000) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveSyncedQuota(next) {
    try {
      localStorage.setItem(STORAGE_SYNCED_QUOTA, JSON.stringify(next));
      if (window.agySaveThemeConfig) {
        window.agySaveThemeConfig(JSON.stringify({ ...getState(), syncedQuota: next }));
      }
    } catch (_) {}
  }

  function scanSettingsQuotaDom() {
    if (!document.body) return;
    const leaves = document.querySelectorAll('span, div, p, h1, h2, h3, h4');
    let section = '';
    for (let i = 0; i < leaves.length; i++) {
      const el = leaves[i];
      if (!el || el.children.length > 0) continue;
      if (el.closest('[data-testid="agent-response"], [data-testid="user-message"], #agy-stat-popover, #agy-custom-theme-modal-backdrop')) continue;
      const ownText = (el.textContent || '').trim();
      if (!/^(?:Weekly\s*Limit\s*Remaining|Weekly\s*limit)$/i.test(ownText)) continue;
      let box = el.parentElement;
      for (let up = 0; up < 7 && box; up++) {
        const t = box.innerText || '';
        const gIdx = t.search(/Gemini Models/i);
        if (gIdx !== -1 && /\d{1,3}\s*%/.test(t)) {
          let slice = t.slice(gIdx, gIdx + 800);
          const stopIdx = slice.slice(13).search(/\b(Claude|Anthropic|OpenAI|Other Models|Credits)\b/i);
          if (stopIdx !== -1) slice = slice.slice(0, 13 + stopIdx);
          if (/Weekly\s*Limit/i.test(slice) && /\d{1,3}\s*%/.test(slice)) {
            section = slice;
            break;
          }
        }
        box = box.parentElement;
      }
      if (section) break;
    }
    if (!section) return;

    const weekBlock = section.match(/Weekly\s*Limit(?:\s*Remaining)?([\s\S]{0,260}?)(?=(?:Five\s*Hour|5h)\s*Limit|$)/i);
    const fiveBlock = section.match(/(?:Five\s*Hour|5h)\s*Limit(?:\s*Remaining)?([\s\S]{0,260}?)$/i);

    const wPctM = weekBlock && weekBlock[1].match(/(\d{1,3})\s*%/i);
    const wResM = weekBlock && weekBlock[1].match(/(?:refresh|resets?)\s+in\s+([^.\n]+)/i);
    const fPctM = fiveBlock && fiveBlock[1].match(/(\d{1,3})\s*%/i);
    const fResM = fiveBlock && fiveBlock[1].match(/(?:refresh|resets?)\s+in\s+([^.\n]+)/i);

    if (!wPctM && !fPctM) return;

    const prev = readSyncedQuota() || {};
    const now = Date.now();
    const next = {
      qwPct: wPctM ? Math.min(100, Math.max(0, parseInt(wPctM[1], 10))) : prev.qwPct,
      qwResetAt: wResM ? (now + parseResetDurationMs(wResM[1])) : prev.qwResetAt,
      q5Pct: fPctM ? Math.min(100, Math.max(0, parseInt(fPctM[1], 10))) : prev.q5Pct,
      q5ResetAt: fResM ? (now + parseResetDurationMs(fResM[1])) : prev.q5ResetAt,
      syncedAt: now
    };

    if (prev.qwPct !== next.qwPct || prev.q5Pct !== next.q5Pct || !prev.syncedAt || (now - prev.syncedAt) > 30000) {
      saveSyncedQuota(next);
      if (typeof syncComposerStatusBar === 'function') syncComposerStatusBar();
    }
  }

  function closeStatPopover() {
    const existing = document.getElementById('agy-stat-popover');
    if (existing) existing.remove();
  }

  function toggleStatPopover(anchorEl) {
    const existing = document.getElementById('agy-stat-popover');
    if (existing) {
      existing.remove();
      return;
    }
    const tel = window.__AGY_TELEMETRY__ || {};
    const ctx = tel.context || {};
    const live5h = readLiveGemini5hFromReact();
    const synced = readSyncedQuota();
    const q5Pct = live5h ? live5h.pct : (synced && synced.q5Pct !== undefined ? synced.q5Pct : null);
    const q5ResetMs = live5h && live5h.resetAtMs ? Math.max(0, live5h.resetAtMs - Date.now()) : (synced && synced.q5ResetAt ? Math.max(0, synced.q5ResetAt - Date.now()) : 0);
    const qwPct = synced && synced.qwPct !== undefined ? synced.qwPct : null;
    const qwResetMs = synced && synced.qwResetAt ? Math.max(0, synced.qwResetAt - Date.now()) : 0;
    const st = getState();
    const mainTheme = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
    const muted = mainTheme.isLight ? '#475569' : '#a1a1aa';
    const divider = mainTheme.isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)';
    const modelLabel = getActiveModelLabel() || ctx.model || 'Unknown';
    const maxTok = ctx.maxTokens || (isGeminiModelSelected(modelLabel) ? 1000000 : 200000);
    const ctxTotal = ctx.total || 0;
    const ctxPct = Math.min(100, Math.round((ctxTotal / maxTok) * 1000) / 10);

    const pop = document.createElement('div');
    pop.id = 'agy-stat-popover';
    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid ${divider};">
        <span style="font-weight:600;font-size:12.5px;">Gemini Quota & Context Session</span>
        <div style="display:flex;gap:6px;">
          <button id="agy-pop-sync" type="button" style="padding:2px 7px;border-radius:6px;font-size:11px;cursor:pointer;background:rgba(255,255,255,0.08);border:1px solid ${mainTheme.borderColor};color:inherit;">Đồng bộ Models</button>
          <button id="agy-pop-theme" type="button" style="padding:2px 7px;border-radius:6px;font-size:11px;cursor:pointer;background:${mainTheme.glow};border:1px solid ${mainTheme.borderColor};color:${mainTheme.primary};">Tùy chỉnh</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div>
          <div style="display:flex;justify-content:space-between;font-weight:600;">
            <span>Gemini 5h limit</span>
            <span style="color:${quotaPctColor(q5Pct)};">${q5Pct !== null ? `${q5Pct}% left` : '--%'}</span>
          </div>
          <div style="font-size:11px;color:${muted};">
            ${q5ResetMs > 0 ? `Resets in ${formatDurationShort(q5ResetMs)}` : 'Đang đồng bộ trực tiếp từ Antigravity'}
          </div>
        </div>
        <div style="padding-top:6px;border-top:1px solid ${divider};">
          <div style="display:flex;justify-content:space-between;font-weight:600;">
            <span>Gemini Weekly limit</span>
            <span style="color:${quotaPctColor(qwPct)};">${qwPct !== null ? `${qwPct}% left` : '--% (chưa đồng bộ)'}</span>
          </div>
          <div style="font-size:11px;color:${muted};">
            ${qwPct !== null ? (qwResetMs > 0 ? `Resets in ${formatDurationShort(qwResetMs)}` : 'Đã đồng bộ từ Settings -> Models') : 'Bấm "Đồng bộ Models" (Settings -> Models) để lấy % Weekly'}
          </div>
        </div>
        <div style="padding-top:6px;border-top:1px solid ${divider};">
          <div style="display:flex;justify-content:space-between;font-weight:600;">
            <span>Context Window (${escapeHtml(modelLabel.slice(0, 22))})</span>
            <span style="color:${ctxPct >= 85 ? '#ef4444' : ctxPct >= 60 ? '#f59e0b' : '#22c55e'};">${formatCompactTokens(ctxTotal)} / ${formatCompactTokens(maxTok)} (${ctxPct}%)</span>
          </div>
          <div style="font-size:11px;color:${muted};">
            In ${formatCompactTokens(ctx.input || 0)} · Cache ${formatCompactTokens(ctx.cacheRead || 0)} · Out ${formatCompactTokens(ctx.output || 0)} · ${ctx.turns || 0} bước${ctxPct >= 75 ? ' · Nên chạy /compact' : ''}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(pop);

    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, rect.left));
    const top = Math.max(12, rect.top - popRect.height - 10);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';

    const syncBtn = pop.querySelector('#agy-pop-sync');
    if (syncBtn) {
      syncBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.__AGY_REACT_Q5_CACHE__ = null;
        if (window.agyRequestTelemetry) {
          try { window.agyRequestTelemetry(JSON.stringify({ conversationId: getActiveConversationId() })); } catch (_) {}
        }
        closeStatPopover();
        const settingsBtn = document.querySelector('[data-testid="settings-button"]');
        if (settingsBtn) {
          settingsBtn.click();
          setTimeout(() => {
            const navs = Array.from(document.querySelectorAll('button, a, [role="tab"], [role="button"]'));
            const modelsNav = navs.find(el => (el.innerText || '').trim() === 'Models');
            if (modelsNav) modelsNav.click();
          }, 180);
        }
      });
    }
    const themeBtn = pop.querySelector('#agy-pop-theme');
    if (themeBtn) {
      themeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeStatPopover();
        openCustomThemeModal();
      });
    }

    setTimeout(() => {
      const onOutside = (ev) => {
        if (!pop.contains(ev.target) && (!anchorEl || !anchorEl.contains(ev.target))) {
          closeStatPopover();
          document.removeEventListener('mousedown', onOutside, true);
        }
      };
      document.addEventListener('mousedown', onOutside, true);
    }, 0);
  }

  function syncComposerStatusBar() {
    const st = getState();
    const anyEnabled = st.showQuota5h || st.showQuotaWeek || st.showContextWindow;
    let bar = document.getElementById('agy-composer-status-bar');

    if (!anyEnabled) {
      if (bar) bar.remove();
      closeStatPopover();
      return;
    }

    const modelBtn = document.querySelector('.surface-composer [data-testid="model-selector-trigger"]');
    if (!modelBtn) return;

    const modelSlot = modelBtn.closest('.no-focus-agent-input') || modelBtn.parentElement;
    const footerLeft = modelSlot && modelSlot.parentElement;
    if (!footerLeft) return;

    if (!bar || bar.parentElement !== footerLeft) {
      if (bar) bar.remove();
      bar = document.createElement('div');
      bar.id = 'agy-composer-status-bar';
      modelSlot.insertAdjacentElement('afterend', bar);
    }

    const modelLabel = getActiveModelLabel();
    const isGemini = isGeminiModelSelected(modelLabel);
    const tel = window.__AGY_TELEMETRY__ || {};
    const ctx = tel.context || {};
    const live5h = readLiveGemini5hFromReact();
    const synced = readSyncedQuota();

    const pills = [];
    if (st.showQuota5h && isGemini) {
      const pct = live5h ? live5h.pct : (synced && synced.q5Pct !== undefined ? synced.q5Pct : null);
      const resetMs = live5h && live5h.resetAtMs ? Math.max(0, live5h.resetAtMs - Date.now()) : (synced && synced.q5ResetAt ? Math.max(0, synced.q5ResetAt - Date.now()) : 0);
      const dotColor = quotaPctColor(pct);
      const valText = pct !== null ? `${pct}%` : '--%';
      const resetText = resetMs > 0 ? formatDurationShort(resetMs).replace(/\s+/g, '') : '';
      const title = pct !== null
        ? `Gemini 5h limit: ${pct}% left${resetMs > 0 ? ` · Resets in ${formatDurationShort(resetMs)}` : ''}`
        : 'Gemini 5h limit: đang đồng bộ...';
      pills.push({
        id: 'agy-pill-q5h',
        k: '5h',
        v: valText,
        dot: dotColor,
        pct: pct !== null ? pct : 0,
        resetText,
        title
      });
    }

    if (st.showQuotaWeek && isGemini) {
      const pct = synced && synced.qwPct !== undefined ? synced.qwPct : null;
      const resetMs = synced && synced.qwResetAt ? Math.max(0, synced.qwResetAt - Date.now()) : 0;
      const dotColor = quotaPctColor(pct);
      const valText = pct !== null ? `${pct}%` : '--%';
      const resetText = resetMs > 0 ? formatDurationShort(resetMs).replace(/\s+/g, '') : '';
      const title = pct !== null
        ? `Gemini Weekly limit: ${pct}% left${resetMs > 0 ? ` · Resets in ${formatDurationShort(resetMs)}` : ''}`
        : 'Gemini Weekly limit: chưa đồng bộ — mở Settings -> Models 1 lần để tự lấy %';
      pills.push({
        id: 'agy-pill-qweek',
        k: 'Wk',
        v: valText,
        dot: dotColor,
        pct: pct !== null ? pct : 0,
        resetText,
        title
      });
    }

    if (st.showContextWindow) {
      const maxTok = ctx.maxTokens || (isGemini ? 1000000 : 200000);
      const totalTok = ctx.total || 0;
      const pct = Math.min(100, Math.round((totalTok / maxTok) * 1000) / 10);
      const dotColor = pct >= 85 ? '#ef4444' : pct >= 60 ? '#f59e0b' : '#22c55e';
      const title = `Context Window: ${formatCompactTokens(totalTok)} / ${formatCompactTokens(maxTok)} (${pct}%) · In ${formatCompactTokens(ctx.input || 0)} + Cache ${formatCompactTokens(ctx.cacheRead || 0)} + Out ${formatCompactTokens(ctx.output || 0)}`;
      pills.push({
        id: 'agy-pill-ctx',
        k: 'Ctx',
        v: `${formatCompactTokens(totalTok)}/${formatCompactTokens(maxTok)}`,
        dot: dotColor,
        pct,
        title
      });
    }

    if (pills.length === 0) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'inline-flex';

    const sig = pills.map(p => `${p.id}:${p.v}:${p.dot}:${p.pct}:${p.resetText || ''}`).join('|');
    if (bar.dataset.agySig === sig) return;
    bar.dataset.agySig = sig;

    bar.innerHTML = pills.map(p => `
      <button id="${p.id}" type="button" class="agy-stat-pill" title="${escapeHtml(p.title)}">
        <span class="agy-stat-dot" style="background:${p.dot};"></span>
        <span class="agy-stat-k">${p.k}</span>
        <span class="agy-stat-v">${escapeHtml(p.v)}</span>
        ${p.pct !== null && p.pct !== undefined ? `<span class="agy-stat-mini-bar"><span class="agy-stat-mini-fill" style="width:${Math.max(2, Math.min(100, p.pct))}%;background:${p.dot};"></span></span>` : ''}
        ${p.resetText ? `<span class="agy-stat-reset">${escapeHtml(p.resetText)}</span>` : ''}
      </button>
    `).join('');

    bar.querySelectorAll('.agy-stat-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleStatPopover(btn);
      });
    });
  }

  function requestTelemetryIfNeeded() {
    const convId = getActiveConversationId();
    if (convId && convId !== window.__AGY_LAST_CONV_ID__) {
      window.__AGY_LAST_CONV_ID__ = convId;
      if (window.agyRequestTelemetry) {
        try {
          window.agyRequestTelemetry(JSON.stringify({ conversationId: convId }));
        } catch (_) {}
      }
    }
  }

  window.__AGY_ON_TELEMETRY__ = () => {
    syncComposerStatusBar();
  };

  function destroyLiveMediaLayer() {
    if (window.__AGY_LIVE_RAF__) {
      cancelAnimationFrame(window.__AGY_LIVE_RAF__);
      window.__AGY_LIVE_RAF__ = 0;
    }
    const existing = document.getElementById('agy-live-bg-root');
    if (existing) {
      const vid = existing.querySelector('video');
      if (vid) {
        try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch (_) {}
      }
      existing.remove();
    }
    window.__AGY_LIVE_MEDIA_KEY__ = '';
  }

  function resolveEffectiveVideoQuality(q) {
    if (q && q !== 'auto') return q;
    const maxDim = Math.max(window.screen.width || 1920, window.screen.height || 1080) * (window.devicePixelRatio || 1);
    if (maxDim >= 3600) return 'ultra';
    if (maxDim >= 2400) return 'qhd';
    if (maxDim >= 1800) return 'high';
    return 'balanced';
  }

  function updateLiveDimsBadge(text) {
    window.__AGY_LIVE_MEDIA_META__ = text;
    const badge = document.getElementById('agy-live-dims-badge');
    if (badge && text) badge.textContent = text;
  }

  function syncLiveMediaLayer(stOverride) {
    const st = stOverride || getState();
    const shell = document.querySelector('.agy-shell');
    const base = window.__AGY_MEDIA_BASE__;
    if (!shell || !st.wpEnabled || st.bgMode !== 'live' || !st.liveMediaFile || !base) {
      destroyLiveMediaLayer();
      updateLiveDimsBadge(st.bgMode === 'live' ? 'Chưa chọn video/GIF' : 'Đang tắt');
      return;
    }

    const mType = st.liveMediaType || (/\.(mp4|webm|mov|m4v|mkv|ogv)$/i.test(st.liveMediaFile) ? 'video' : 'image');
    const effQuality = mType === 'video' ? resolveEffectiveVideoQuality(st.videoQuality) : 'image';
    const ver = window.__AGY_LIVE_MEDIA_VER__ ? `?v=${encodeURIComponent(window.__AGY_LIVE_MEDIA_VER__)}` : '';
    const mediaUrl = `${base}/media/${encodeURIComponent(st.liveMediaFile)}${ver}`;
    const renderKey = `${mediaUrl}|${mType}|${effQuality}`;

    let root = document.getElementById('agy-live-bg-root');
    if (!root || root.parentElement !== shell || window.__AGY_LIVE_MEDIA_KEY__ !== renderKey) {
      destroyLiveMediaLayer();
      root = document.createElement('div');
      root.id = 'agy-live-bg-root';
      window.__AGY_LIVE_MEDIA_KEY__ = renderKey;

      if (mType === 'video') {
        const vid = document.createElement('video');
        vid.id = 'agy-live-bg-video';
        vid.src = mediaUrl;
        vid.loop = true;
        vid.muted = true;
        vid.playsInline = true;
        vid.autoplay = st.liveMediaPlaying;
        vid.preload = 'auto';
        vid.crossOrigin = 'anonymous';
        root.appendChild(vid);

        const scrim = document.createElement('div');
        scrim.id = 'agy-live-bg-scrim';
        root.appendChild(scrim);
        shell.prepend(root);

        vid.addEventListener('error', () => {
          updateLiveDimsBadge('Lỗi codec (ưu tiên H.264 MP4 / WebM)');
          const msgEl = document.getElementById('agy-live-status-msg');
          if (msgEl) {
            msgEl.textContent = 'Không phát được video này (có thể là codec HEVC/H.265 chưa hỗ trợ). Hãy dùng MP4 (H.264) hoặc WebM.';
            msgEl.style.display = 'block';
          }
        });

        vid.addEventListener('loadeddata', () => {
          const vw = vid.videoWidth || 1920;
          const vh = vid.videoHeight || 1080;
          const targetMap = { eco: 540, balanced: 720, high: 1080, qhd: 1440, ultra: 0 };
          const fpsMap = { eco: 24, balanced: 30, high: 60, qhd: 60, ultra: 60 };
          const labelMap = { eco: '540p·24fps', balanced: '720p·30fps', high: '1080p·60fps', qhd: '2K·60fps', ultra: 'Gốc/4K·60fps' };
          const targetH = targetMap[effQuality] || 0;
          const targetFps = fpsMap[effQuality] || 60;
          updateLiveDimsBadge(`${vw} × ${vh} · ${labelMap[effQuality] || '60fps'}`);

          const needsCanvas = (effQuality === 'eco' || effQuality === 'balanced' || (targetH > 0 && vh > targetH));
          if (needsCanvas) {
            vid.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;';
            const canvas = document.createElement('canvas');
            canvas.id = 'agy-live-bg-canvas';
            root.insertBefore(canvas, scrim);
            const ctx = canvas.getContext('2d', { alpha: false });
            const scale = targetH > 0 ? Math.min(1, targetH / vh) : 1;
            canvas.width = Math.max(1, Math.round(vw * scale));
            canvas.height = Math.max(1, Math.round(vh * scale));
            const minFrameMs = 1000 / targetFps;
            let lastDraw = 0;
            const drawLoop = (now) => {
              if (!document.getElementById('agy-live-bg-root')) return;
              if (!document.hidden && !vid.paused && now - lastDraw >= minFrameMs) {
                lastDraw = now;
                try { ctx.drawImage(vid, 0, 0, canvas.width, canvas.height); } catch (_) {}
              }
              window.__AGY_LIVE_RAF__ = requestAnimationFrame(drawLoop);
            };
            window.__AGY_LIVE_RAF__ = requestAnimationFrame(drawLoop);
          }
        }, { once: true });

        if (st.liveMediaPlaying && !document.hidden) {
          vid.play().catch(() => {});
        }
      } else {
        const img = document.createElement('img');
        img.id = 'agy-live-bg-img';
        img.src = mediaUrl;
        img.alt = '';
        img.onload = () => {
          updateLiveDimsBadge(`${img.naturalWidth || 0} × ${img.naturalHeight || 0} · GIF/WebP`);
        };
        root.appendChild(img);
        const scrim = document.createElement('div');
        scrim.id = 'agy-live-bg-scrim';
        root.appendChild(scrim);
        shell.prepend(root);
      }
    } else {
      const vid = root.querySelector('video');
      if (vid) {
        if (st.liveMediaPlaying && !document.hidden) {
          if (vid.paused) vid.play().catch(() => {});
        } else {
          if (!vid.paused) vid.pause();
        }
      }
    }
  }

  function tick(forceShell = false) {
    injectMainSidebarButton();
    injectSettingsModalButton();
    hookSidebarScroll();
    hookShellMetrics(forceShell);
    syncLiveMediaLayer();
    scanSettingsQuotaDom();
    requestTelemetryIfNeeded();
    syncComposerStatusBar();
  }

  function scheduleShellSync() {
    if (window.__AGY_SHELL_RAF__) return;
    window.__AGY_SHELL_RAF__ = requestAnimationFrame(() => {
      window.__AGY_SHELL_RAF__ = 0;
      hookShellMetrics(true);
    });
  }

  // Coalesce rapid React DOM updates (e.g., AI token streaming) to ~5Hz so layout/reflow stays near 0% CPU
  function scheduleTick() {
    if (window.__AGY_TICK_TIMER__ || window.__AGY_TICK_RAF__) return;
    window.__AGY_TICK_TIMER__ = setTimeout(() => {
      window.__AGY_TICK_TIMER__ = 0;
      window.__AGY_TICK_RAF__ = requestAnimationFrame(() => {
        window.__AGY_TICK_RAF__ = 0;
        tick(false);
      });
    }, 200);
  }

  function onDomMutation(mutations) {
    let attrChanged = false;
    let relevantChildChange = false;
    const sidebarBtnExists = Boolean(document.getElementById('agy-custom-theme-sidebar-btn'));
    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      if (m.type === 'attributes') {
        attrChanged = true;
        break;
      }
      if (m.type === 'childList') {
        const t = m.target;
        // Skip high-frequency chat token streaming inside agent responses when shell & sidebar button are already mounted
        if (sidebarBtnExists && t && t.nodeType === 1 && t.closest && t.closest('[data-testid="agent-response"]')) {
          continue;
        }
        relevantChildChange = true;
      }
    }
    if (attrChanged) {
      scheduleShellSync();
    } else if (relevantChildChange || !sidebarBtnExists) {
      scheduleTick();
    }
  }

  function boot() {
    clearTitleBarTimers();
    if (window.__AGY_TICK_TIMER__) {
      clearTimeout(window.__AGY_TICK_TIMER__);
      window.__AGY_TICK_TIMER__ = 0;
    }
    if (window.__AGY_TICK_RAF__) {
      cancelAnimationFrame(window.__AGY_TICK_RAF__);
      window.__AGY_TICK_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RAF__) {
      cancelAnimationFrame(window.__AGY_SHELL_RAF__);
      window.__AGY_SHELL_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RO__) {
      try { window.__AGY_SHELL_RO__.disconnect(); } catch (e) {}
      window.__AGY_SHELL_RO__ = null;
    }
    if (window.__AGY_SCROLL_AC__) {
      try { window.__AGY_SCROLL_AC__.abort(); } catch (e) {}
    }
    window.__AGY_SCROLL_AC__ = new AbortController();
    window.addEventListener('load', () => scheduleTitleBarSync(), { signal: window.__AGY_SCROLL_AC__.signal });
    window.addEventListener('focus', () => syncTitleBarOverlay(), { signal: window.__AGY_SCROLL_AC__.signal });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) syncTitleBarOverlay();
      syncLiveMediaLayer();
    }, { signal: window.__AGY_SCROLL_AC__.signal });
    document.querySelectorAll('[data-agy-scroll-bound]').forEach(el => delete el.dataset.agyScrollBound);
    document.querySelectorAll('[data-agy-tbo-mounted]').forEach(el => delete el.dataset.agyTboMounted);
    const staleBackdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (staleBackdrop) staleBackdrop.remove();
    const staleSidebarBtn = document.getElementById('agy-custom-theme-sidebar-btn');
    if (staleSidebarBtn) staleSidebarBtn.remove();
    const staleSettingsBtn = document.getElementById('agy-custom-theme-settings-btn');
    if (staleSettingsBtn) staleSettingsBtn.remove();
    const staleBlinkRoot = document.getElementById('agy-wp-blink-root');
    if (staleBlinkRoot) staleBlinkRoot.remove();
    const staleStatBar = document.getElementById('agy-composer-status-bar');
    if (staleStatBar) staleStatBar.remove();
    const staleStatPop = document.getElementById('agy-stat-popover');
    if (staleStatPop) staleStatPop.remove();
    window.__AGY_LAST_CONV_ID__ = '';

    window.__AGY_HOLE_EL__ = null;
    window.__AGY_SIDE_EL__ = null;
    window.__AGY_SIDEBAR_PANE_EL__ = null;
    applyTheme();
    if (window.__AGY_MODAL_OBSERVER__) {
      window.__AGY_MODAL_OBSERVER__.disconnect();
    }
    if (document.body) {
      window.__AGY_MODAL_OBSERVER__ = new MutationObserver(onDomMutation);
      window.__AGY_MODAL_OBSERVER__.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-has-browser-hole', 'data-browser-hole']
      });
    }
    tick(true);
  }

  if (document.body && (document.head || document.documentElement)) {
    boot();
  } else {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  }

  return 'Antigravity Custom Theme Engine Ready!';
})();
