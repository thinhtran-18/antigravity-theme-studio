# Antigravity Theme Studio

Bộ công cụ tùy biến giao diện kính mờ (glassmorphism) 120fps và tiện ích hiển thị trực tiếp cho **Google Antigravity** — tích hợp sẵn **3 theme preset**, hiệu ứng chớp mắt & Chibi, thanh theo dõi **Quota Gemini 5h / Tuần (`%` + đếm ngược reset)** và **Context Window theo phiên** ngay cạnh nút chọn model.

Được đóng gói sẵn dưới dạng daemon CDP đa nền tảng (không cần `npm install`, không chỉnh sửa file nhị phân của Antigravity) kiêm **AI Agent Skill** (`SKILL.md`).

![Demo hình nền động Antigravity Theme Studio](docs/demo_live.webp)

<details>
<summary>Xem thêm ảnh giao diện chế độ Ảnh tĩnh (Celestial Violet Gold)</summary>

![Giao diện Antigravity Theme Studio](docs/preview.png)

</details>

---

## Tính năng nổi bật

### 1. Thanh trạng thái ô nhập lệnh (Quota & Context Window)
Hiển thị ngang gọn gàng ngay bên phải nút chọn model:

- **Quota 5h Gemini (`5h 90% [thanh màu] 1h15m`):**
  - Đọc trực tiếp `%` còn lại và thời gian reset từ trạng thái React của Antigravity theo thời gian thực.
  - Có thanh tiến trình đổi màu theo mức còn lại (xanh / vàng / đỏ) và bộ đếm ngược reset ngay bên phải.
  - Tự động ẩn khi bạn chuyển sang model Claude hoặc model không phải Gemini.
- **Quota Tuần Gemini (`Wk 60% [thanh màu] 4d10h`):**
  - Tự đồng bộ `%` còn lại và thời gian reset từ mục **Settings → Models** (hoặc bảng Usage) rồi lưu bền vào `theme_config.json`.
  - Tự động ẩn với các model không phải Gemini.
- **Cửa sổ ngữ cảnh theo phiên (`Ctx 218k/1M [thanh màu]`):**
  - Đọc chính xác tổng token (`input + cache_read + output`) của phiên hội thoại đang mở từ `transcript.jsonl` cục bộ (cache theo `mtime`, `<1ms`).
  - Tự chuyển màu vàng khi `>= 60%` và đỏ khi `>= 85%` (kèm nhắc chạy `/compact`).
- **Bảng chi tiết & Nút bật/tắt riêng:**
  - Bấm vào bất kỳ ô nào để mở bảng chi tiết (Input / Cache / Output, số lượt, đếm ngược reset, nút **Đồng bộ Models** 1 chạm và nút mở nhanh **Custom Theme Studio**).
  - Bật/tắt độc lập từng ô (`Quota 5h`, `Quota Week`, `Context Window`) hoặc **Bật/Tắt tất cả** trong **Custom Theme Studio**.

### 2. Hình nền động (Video / GIF Live Wallpaper) & Chọn chất lượng
Hỗ trợ cài bất kỳ video động (`.mp4`, `.webm`, `.mov`) hoặc ảnh động (`.gif`, `.webp`) làm nền trực tiếp trong **Custom Theme Studio**:

- **Import & quản lý thư viện ngay trong UI:** Bấm **+ Import Video / GIF** hoặc **kéo thả trực tiếp** file `.mp4`, `.webm`, `.mov`, `.mkv`, `.gif`, `.webp` vào khung Custom Theme Studio (lưu cục bộ tại `user_media/`, hỗ trợ tối đa 500MB, tự chuẩn hóa tên file tiếng Việt/ký tự đặc biệt, stream bằng HTTP `Range` siêu nhẹ, tự nhớ sau khi khởi động lại Antigravity).
- **6 mức chất lượng video theo màn hình:**
  - `Tự động theo màn hình` — tự chọn mức tối ưu theo độ phân giải & DPI màn hình.
  - `Gốc / 4K (60fps)`, `2K QHD 1440p (60fps)` & `Full HD 1080p (60fps)` — giải mã phần cứng GPU mượt mà, tự downscale khi video nguồn lớn hơn mức chọn.
  - `Cân bằng HD 720p (30fps)` & `Tiết kiệm 540p (24fps)` — giảm tải GPU & tiết kiệm pin cho laptop.
- **Tự động tối ưu:** Tự tạm dừng khi ẩn/thu nhỏ cửa sổ (0% GPU nền), tự trích 1 khung hình làm kính mờ dựng trước (Zero Live Blur), giữ nguyên lỗ cắt Split Browser và thanh chỉnh độ tối `Dim`.
- **Nguồn hình nền động gợi ý:** Bạn có thể tải miễn phí hàng nghìn video 4K / 1080p đẹp tại **[Motion Backgrounds (motionbgs.com)](https://motionbgs.com/)** rồi nạp trực tiếp vào Custom Theme Studio, hoặc tải nhanh bộ 17 video tuyển chọn bên dưới.

#### Bộ sưu tập 17 hình nền động tải sẵn (Nguồn: [motionbgs.com](https://motionbgs.com/))

Tất cả 17 video (4K & Full HD) được lưu tại **[GitHub Release `wallpapers-v1`](https://github.com/thinhtran-18/antigravity-theme-studio/releases/tag/wallpapers-v1)** để không làm nặng `git clone`. Tải về rồi kéo thả thẳng vào khung **+ Import Video / GIF**:

<details>
<summary>Mở danh sách 17 video tải trực tiếp (4K / 1080p)</summary>

| Video | Độ phân giải | Dung lượng | Tải về |
| --- | :---: | :---: | :---: |
| `3d-digital-globe` | 4K (3840×2160) | 39.4 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/3d-digital-globe.3840x2160.mp4) |
| `a-galaxy-within` | 4K (3840×2160) | 30.4 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/a-galaxy-within.3840x2160.mp4) |
| `alphabet-code-rain` | 4K (3840×2160) | 24.3 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/alphabet-code-rain.3840x2160.mp4) |
| `binary-code-wave` | 1080p (1920×1080) | 17.4 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/binary-code-wave.1920x1080.mp4) |
| `binary-coding-programming` | 4K (3840×2160) | 12.9 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/binary-coding-programming.3840x2160.mp4) |
| `circuit-board` | 4K (3840×2160) | 15.4 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/circuit-board.3840x2160.mp4) |
| `cosmic-violet-nebula` | 4K (3840×2160) | 36.0 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/cosmic-violet-nebula.3840x2160.mp4) |
| `earth-from-space` | 4K (3840×2160) | 53.8 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/earth-from-space.3840x2160.mp4) |
| `evening-drive-and-windmills` | 4K (3840×2160) | 23.0 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/evening-drive-and-windmills.3840x2160.mp4) |
| `firefly-among-the-stars` | 4K (3840×2160) | 23.1 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/firefly-among-the-stars.3840x2160.mp4) |
| `galaxy-eyes` | 4K (3840×2160) | 22.9 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/galaxy-eyes.3840x2160.mp4) |
| `golden-bitcoin` | 4K (3840×2160) | 16.5 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/golden-bitcoin.3840x2160.mp4) |
| `hacker-code` | 4K (3840×2160) | 23.0 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/hacker-code.3840x2160.mp4) |
| `hacker-workstation` | 1080p (1920×1080) | 3.1 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/hacker-workstation.1920x1080.mp4) |
| `matrix-rain-codes` | 4K (3840×2160) | 50.6 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/matrix-rain-codes.3840x2160.mp4) |
| `matrix-raining-particles` | 4K (3840×2160) | 8.5 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/matrix-raining-particles.3840x2160.mp4) |
| `space-science-hud` | 1080p (1920×1080) | 22.1 MB | [Tải MP4](https://github.com/thinhtran-18/antigravity-theme-studio/releases/download/wallpapers-v1/space-science-hud.1920x1080.mp4) |

</details>

### 3. Custom Theme Studio (Zero Live Blur — 120fps)
- **Kiến trúc Zero Live Blur:** Sử dụng kính mờ dựng trước bằng offscreen canvas (`syncPrebakedGlass`) thay vì CSS `backdrop-filter: blur(...)`, giúp cuộn trang trong Electron mượt mà 60–120fps không tụt khung hình.
- **Nâng độ phân giải & làm nét ảnh nền:** Hỗ trợ resample chất lượng cao + Unsharp Mask (720p, 1080p, 2K, 4K, Gốc tối đa) kèm huy hiệu hiển thị kích thước thực.
- **3 Theme Preset có sẵn:**
  - `Celestial Violet Gold` — Ảnh nền 2K kèm hiệu ứng **chớp mắt tự nhiên** (0% CPU) và hoa văn SVG tím vàng.
  - `WLOP Cosmic` — Ảnh nền 2K phong cách ngân hà kèm viền hoa văn SVG.
  - `Midnight Obsidian` — Theme thuần CSS tối giản siêu nhẹ, không cần ảnh nền.
- **Tương thích Split Browser:** Tự động khoét vùng hiển thị (`evenodd` `clip-path`) cho cửa sổ trình duyệt tích hợp (`data-has-browser-hole`) để nội dung web luôn sắc nét, không bị ám màu.
- **Avatar Chat & Hoạt ảnh Chibi:** Tùy chỉnh ảnh đại diện User & AI Agent (tự nén WebP, chỉnh kích thước & bo góc), kết hợp hoạt ảnh Chibi cho khung chat và trạng thái đang làm việc (`Working/Worked`).
- **Tùy biến bong bóng chat & khung nhập lệnh:** Phối riêng khung tin nhắn User độc lập với ảnh nền, hỗ trợ 4 kiểu khung ô nhập (`Synced Ornament`, `Amber Gold Double Border`, `Translucent Crystal Glass`, `Minimal Clean`).
- **Xuất / Nhập cấu hình JSON & Reset:** Sao lưu hoặc chia sẻ toàn bộ thiết lập giao diện chỉ bằng 1 đoạn JSON.

---

## Yêu cầu hệ thống

- **Google Antigravity** đang chạy với cổng debug CDP (`--remote-debugging-port=0` → tạo file `DevToolsActivePort`).
- **Node.js >= 22** (dùng `globalThis.WebSocket` tích hợp sẵn, không cần `npm install`).
- **Python 3.9+** (khuyến nghị cài thêm `Pillow` để tự động nén ảnh nền >2K sang WebP).

---

## Hướng dẫn cài đặt nhanh

### 1. Tải mã nguồn

```bash
git clone https://github.com/thinhtran-18/antigravity-theme-studio.git
cd antigravity-theme-studio
```

### 2. Biên dịch gói giao diện (Payload)

```bash
python scripts/build_payload.py
```

Lệnh này gộp `themes/themes.json`, `themes/assets/*` và `engine/core.js` thành file chạy `dist/theme_payload.js` (đã gitignore).

### 3. Cài đặt & chạy Daemon nền

**Windows (1 chạm hoặc PowerShell):**

Nháy đúp file **`agy-theme.bat`** (tự build payload nếu chưa có, tự gắn `--remote-debugging-port=0` vào shortcut Antigravity, tạo tự khởi động cùng Windows và chạy daemon ẩn), hoặc chạy:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1
```

Thêm cờ `-NoStartup` nếu bạn chỉ muốn chạy trong phiên hiện tại mà không tạo shortcut khởi động cùng Windows.

**macOS / Linux (Bash):**

```bash
bash scripts/install-unix.sh
```

- **macOS:** tự tạo `~/Library/LaunchAgents/io.antigravity.custom-theme.plist`.
- **Linux:** tự tạo service `systemd --user` (hoặc chạy nền qua `nohup`).
- Hỗ trợ các tham số `--foreground`, `stop`, `status`.

### 4. Đồng bộ Quota Tuần lần đầu

1. Hai ô **`5h`** và **`Ctx`** tự động cập nhật ngay khi daemon gắn vào Antigravity.
2. Bấm vào ô **`Wk --%`** → chọn **Đồng bộ Models** (hoặc mở **Settings → Models** 1 lần rồi đóng lại) để ô `Wk` tự bắt chính xác `%` giới hạn tuần và thời gian reset.

### 5. Kiểm tra trực tiếp qua CDP

```bash
node scripts/verify_cdp.js
```

Xác nhận `themeActive: true`, `hasLiveBlurRule: false` và các thành phần giao diện đã hoạt động đúng.

### 6. Gỡ cài đặt sạch sẽ

```bash
node scripts/uninstall.js
```

Dừng daemon, xóa shortcut/service tự khởi động và khôi phục ngay giao diện mặc định của Antigravity.

---

## Xử lý sự cố sau khi cập nhật Antigravity

Từ phiên bản **Antigravity v2.33.0+**, ứng dụng cần cờ `--remote-debugging-port=0` để mở `DevToolsActivePort`, và bản tự cập nhật có thể ghi đè shortcut cũ:

- **Windows:** Chạy lại `powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1`, thoát hẳn Antigravity từ **System Tray → Quit**, sau đó mở lại từ **Start Menu** (nếu ghim trên Taskbar thì bỏ ghim cũ và ghim lại từ Start Menu).
- **macOS / Linux:** Khởi chạy Antigravity kèm cờ `--remote-debugging-port=0` (hoặc truyền biến môi trường `AGY_PORT_FILE=/duong-dan/DevToolsActivePort`).

---

## Sử dụng như một Agent Skill cho Antigravity

Sao chép hoặc clone repo này vào:
- Thư mục skill toàn cục: `~/.gemini/config/skills/antigravity-custom-theme/`
- Hoặc thư mục skill của dự án: `.agents/skills/antigravity-custom-theme/`

Sau đó chỉ cần gửi cho Antigravity một ảnh nền kèm phong cách mong muốn — agent sẽ tự đọc `SKILL.md` + `references/theme-schema.md`, tạo preset mới, biên dịch payload và kiểm tra trực tiếp.

---

## Cấu trúc thư mục

```text
antigravity-theme-studio/
├── SKILL.md                    # Định nghĩa workflow Agent Skill
├── README.md                   # Tài liệu hướng dẫn tiếng Việt
├── LICENSE                     # Giấy phép MIT
├── agy-theme.bat               # Bộ khởi chạy 1 chạm cho Windows
├── docs/
│   ├── demo_live.webp          # Video demo chế độ hình nền động (New Conversation)
│   └── preview.png             # Ảnh minh họa chế độ ảnh tĩnh (Celestial Violet Gold)
├── daemon/
│   └── theme_daemon.js         # Daemon CDP đa nền tảng, đẩy telemetry & hot-reload
├── engine/
│   └── core.js                 # Engine giao diện Zero-Live-Blur, thanh Quota/Context & Theme Studio
├── themes/
│   ├── themes.json             # 3 preset có sẵn (Celestial Violet Gold, WLOP Cosmic, Midnight Obsidian)
│   └── assets/                 # Ảnh nền WebP, lớp chớp mắt, Chibi & hoa văn SVG
├── references/
│   └── theme-schema.md         # Quy chuẩn schema themes.json & độ tương phản
└── scripts/
    ├── build_payload.py        # Biên dịch themes + engine thành dist/theme_payload.js
    ├── install-win.ps1         # Bộ cài đặt Windows & vá shortcut CDP
    ├── install-unix.sh         # Bộ cài đặt macOS LaunchAgent / Linux systemd
    ├── verify_cdp.js           # Công cụ kiểm tra CDP & xác minh Zero-Live-Blur
    └── uninstall.js            # Gỡ cài đặt sạch trên mọi nền tảng
```

---

## Ghi nhận & Giấy phép

- Phát triển dựa trên nền tảng kiến trúc của [antigravity-custom-theme-skill](https://github.com/giakiet22102006/antigravity-custom-theme-skill) (MIT).
- Phát hành theo giấy phép **MIT** — xem chi tiết tại [LICENSE](LICENSE).
