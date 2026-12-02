'use strict';
const chinese = {
  nav: '主导航', navInstall: '安装固件', navWiring: '接线',
  heroEyebrow: '<span></span> 开放硬件 / 社区共建', heroTitle: '一块 NWatch。<br /><em>一次点击。</em>',
  heroLead: '直接在浏览器中把 NWatch 安装到 ESP32-C3 Super Mini。支持 OLED 表盘、动态表盘、DS3231 实时时钟，以及通过低功耗蓝牙接收 iPhone 通知。',
  heroAction: '安装固件 <span>→</span>', specs: '主要规格', rtcLabel: '实时时钟', watchPreview: 'NWatch 界面预览', previewCaption: '<span>●</span> OLED 效果预览 / 128 × 64',
  installEyebrow: '<span></span> 网页烧录', installTitle: '连接 USB。<br />在网页中烧录。',
  installLead: '请使用桌面版 Chrome 或 Edge 以及 USB 数据线。6.7.14 版支持在安装页填写 WiFi 并随固件写入，开机自动对时；保留中文界面、原生 NimBLE 和 400 ms 长按 Back。',
  releaseLabel: '最新版本', targetLabel: '目标设备', backLabel: '长按返回',
  step1: '<strong>连接设备</strong>关闭串口监视器，然后用 USB 数据线连接 ESP32-C3。',
  step2: '<strong>选择 USB 端口</strong>点击下方按钮，选择 USB/JTAG 或 ESP32 端口。',
  step3: '<strong>安装 NWatch</strong>不要勾选“Erase device”，以保留设置和配对信息。等待校验完成，然后按一次 RESET。',
  flashAction: '连接并安装固件', sourceDownload: '下载源代码 ↓',
  unsupported: '此浏览器不支持 Web Serial。请使用桌面版 Chrome 或 Edge。',
  httpsRequired: 'Web Serial 需要 HTTPS。请访问 GitHub Pages 网站，而不是直接打开本地文件。',
  preserveNote: '分段烧录，避免覆盖 NVS。不要勾选“Erase device”，以保留 6.7 / 6.7.1 的设置和配对信息。',
  helpTitle: '找不到设备？', helpBody: '关闭串口监视器。按住 BOOT，按一下并松开 RESET，再松开 BOOT，然后重新连接。',
  wifiFormTitle: '写入 WiFi（可选）', wifiSsidLabel: 'WiFi 名称', wifiPassLabel: 'WiFi 密码', wifiTzLabel: '时区', oledLabel: '屏幕', oledKeep: '保持当前',
  i2cSdaLabel: 'SDA 引脚', i2cSclLabel: 'SCL 引脚', i2cNote: 'I2C 默认 SDA=0、SCL=1。若屏幕/RTC 接在 GPIO2 和 GPIO1，请改为 2 / 1；接错会黑屏，可用串口“i2c pins 2 1”恢复。',
  wifiFormHint: '填好后直接点“连接并安装固件”，凭据随固件一起写入；安装后约 10 秒自动对时。留空则跳过。',
  wifiFormInvalid: 'WiFi 名称不能为空，密码需 8–63 位，时区需在 -12 到 14 之间。',
  wifiTitle: '自动对时（可选）', wifiBody: '上电时按住中键进入串口模式（115200）。输入 wifi ssid &lt;名称&gt;、wifi pass &lt;密码&gt;，再输入 wifi sync。手表会在开机和每 24 小时通过 WiFi 对时；无 WiFi 时继续使用 DS3231 或手动时间。时区默认 +8，可用 tz &lt;小时&gt; 修改。',
  pairTitle: '首次连接 iPhone', pairBody: '与 NWatch C3 配对，并开启“共享系统通知”。如果从旧版 Bluedroid 固件迁移，请在 iPhone 上忽略该设备，并在手表上执行一次 Reset Pairing。配对/服务发现期间屏幕可能变暗最长 20 秒；按任意键即可恢复。',
  wiringEyebrow: '<span></span> 硬件连接图', wiringTitle: '当前接线。', wiringLead: 'OLED 和 DS3231 共用 I²C 总线。用 3V3 为兼容模块供电并共地。各按键连接对应的 GPIO 与 GND。',
  pinTable: 'GPIO 接线表', signalLabel: '信号', deviceLabel: '设备', upLabel: '上键', selectLabel: '中键 / 返回 400 ms', downLabel: '下键',
  creditsTitle: '延续开放理念。', creditsBody: '原始项目由 <a href="https://github.com/ZakKemble/NWatch" target="_blank" rel="noreferrer">Zak Kemble</a> 开发。ESP32-C3 版本由 <strong>Huy Vector</strong> 重制并扩展。',
  footerLabel: 'ESP32-C3 社区构建 · 2026', flashAgain: '再次烧录 ↑',
  browserReady: '浏览器已就绪，可以连接 ESP32-C3。', switchLanguage: '切换到英文', pageTitle: 'NWatch C3 — 网页安装器', description: '在浏览器中安装 NWatch ESP32-C3：OLED 表盘和 iPhone ANCS 通知。'
};
const vietnamese = {
  nav: 'Điều hướng chính', navInstall: 'Cài ROM', navWiring: 'Kết nối',
  heroEyebrow: '<span></span> PHẦN CỨNG MỞ / CỘNG ĐỒNG', heroTitle: 'Một chiếc NWatch.<br /><em>Một cú nhấp.</em>',
  heroLead: 'Cài NWatch lên ESP32-C3 Super Mini ngay trong trình duyệt. Giao diện OLED, mặt đồng hồ động, RTC DS3231 và thông báo iPhone qua Bluetooth LE.',
  heroAction: 'Cài firmware <span>→</span>', specs: 'Thông số chính', rtcLabel: 'Đồng hồ thời gian thực', watchPreview: 'Mô phỏng đồng hồ NWatch', previewCaption: '<span>●</span> MÔ PHỎNG OLED / 128 × 64',
  installEyebrow: '<span></span> NẠP ROM TRỰC TUYẾN', installTitle: 'Kết nối USB.<br />Nạp ngay trên web.',
  installLead: 'Dùng Chrome hoặc Edge trên máy tính và cáp USB truyền dữ liệu. Bản 6.7.14 cho phép nhập WiFi ngay trên trang và ghi cùng firmware để tự đồng bộ giờ; giữ giao diện tiếng Trung, NimBLE và nút Back 400 ms.',
  releaseLabel: 'PHIÊN BẢN MỚI NHẤT', targetLabel: 'Thiết bị', backLabel: 'Giữ để Back',
  step1: '<strong>Kết nối thiết bị</strong>Đóng Serial Monitor rồi cắm ESP32-C3 bằng cáp USB data.',
  step2: '<strong>Chọn cổng USB</strong>Nhấn nút bên dưới và chọn cổng USB/JTAG hoặc ESP32.',
  step3: '<strong>Cài đặt NWatch</strong>Không chọn “Erase device” để giữ cài đặt/ghép đôi. Chờ xác minh hoàn tất rồi nhấn RESET một lần.',
  flashAction: 'KẾT NỐI &amp; CÀI ROM', sourceDownload: 'Tải sourcecode ↓',
  unsupported: 'Trình duyệt chưa hỗ trợ Web Serial. Hãy dùng Chrome hoặc Edge trên máy tính.',
  httpsRequired: 'Web Serial cần HTTPS. Hãy mở trang GitHub Pages thay vì mở file trực tiếp.',
  preserveNote: 'Nạp từng phần, tránh ghi đè NVS. Bỏ chọn “Erase device” để giữ cài đặt và ghép đôi từ bản 6.7 / 6.7.1.',
  helpTitle: 'Không tìm thấy thiết bị?', helpBody: 'Đóng Serial Monitor. Giữ BOOT, nhấn rồi thả RESET, thả BOOT và thử kết nối lại.',
  wifiFormTitle: 'Ghi WiFi (tùy chọn)', wifiSsidLabel: 'Tên WiFi', wifiPassLabel: 'Mật khẩu WiFi', wifiTzLabel: 'Múi giờ', oledLabel: 'Màn hình', oledKeep: 'Giữ nguyên',
  i2cSdaLabel: 'Chân SDA', i2cSclLabel: 'Chân SCL', i2cNote: 'I2C mặc định SDA=0, SCL=1. Nếu màn hình/RTC nối vào GPIO2 và GPIO1, đổi thành 2 / 1. Sai chân sẽ màn hình tối; dùng serial “i2c pins 2 1” để khôi phục.',
  wifiFormHint: 'Điền rồi bấm “Kết nối & cài ROM”; thông tin được ghi cùng firmware và tự đồng bộ giờ sau khoảng 10 giây. Để trống để bỏ qua.',
  wifiFormInvalid: 'Cần tên WiFi, mật khẩu 8–63 ký tự, múi giờ trong khoảng -12 đến 14.',
  wifiTitle: 'Tự đồng bộ giờ (tùy chọn)', wifiBody: 'Giữ nút giữa khi cấp nguồn để vào chế độ serial 115200. Nhập wifi ssid &lt;tên&gt;, wifi pass &lt;mật khẩu&gt;, rồi wifi sync. Đồng hồ đồng bộ qua WiFi khi khởi động và mỗi 24 giờ; không có WiFi thì dùng DS3231 hoặc chỉnh tay. Múi giờ mặc định +8, đổi bằng tz &lt;giờ&gt;.',
  pairTitle: 'Kết nối iPhone lần đầu', pairBody: 'Ghép đôi NWatch C3 rồi bật Chia sẻ thông báo hệ thống. Nếu chuyển từ ROM Bluedroid cũ, quên thiết bị trên iPhone và Reset Pairing trên đồng hồ một lần. Màn hình có thể tạm tắt tối đa 20 giây trong lúc ghép đôi/tìm dịch vụ; nhấn nút bất kỳ để bật lại.',
  wiringEyebrow: '<span></span> SƠ ĐỒ CHÂN', wiringTitle: 'Kết nối hiện tại.', wiringLead: 'OLED và DS3231 dùng chung bus I²C. Cấp 3V3 cho module tương thích và nối chung GND. Các nút nối GPIO xuống GND.',
  pinTable: 'Bảng chân GPIO', signalLabel: 'Tín hiệu', deviceLabel: 'Thiết bị', upLabel: 'Nút lên', selectLabel: 'Nút giữa / Back 400 ms', downLabel: 'Nút xuống',
  creditsTitle: 'Tiếp nối ý tưởng mở.', creditsBody: 'Dự án gốc bởi <a href="https://github.com/ZakKemble/NWatch" target="_blank" rel="noreferrer">Zak Kemble</a>. Phiên bản ESP32-C3 được rebuild và mở rộng bởi <strong>Huy Vector</strong>.',
  footerLabel: 'BẢN DỰNG CỘNG ĐỒNG ESP32-C3 · 2026', flashAgain: 'NẠP ROM ↑',
  browserReady: 'Trình duyệt đã sẵn sàng để kết nối ESP32-C3.', switchLanguage: 'Chuyển sang tiếng Trung', pageTitle: 'NWatch C3 — Nạp ROM trực tuyến', description: 'NWatch ESP32-C3: nạp ROM bằng trình duyệt, giao diện OLED và thông báo iPhone ANCS.'
};
const english = {
  nav: 'Main navigation', navInstall: 'Install ROM', navWiring: 'Wiring',
  heroEyebrow: '<span></span> OPEN HARDWARE / COMMUNITY BUILD', heroTitle: 'One NWatch.<br /><em>One click.</em>',
  heroLead: 'Install NWatch on your ESP32-C3 Super Mini directly from your browser. OLED watch faces, animations, DS3231 RTC and iPhone notifications over Bluetooth LE.',
  heroAction: 'Install firmware <span>→</span>', specs: 'Hardware specifications', rtcLabel: 'Real-time clock', watchPreview: 'NWatch interface preview', previewCaption: '<span>●</span> OLED CONCEPT / 128 × 64',
  installEyebrow: '<span></span> WEB FLASHER', installTitle: 'Connect USB.<br />Flash in your browser.',
  installLead: 'Use desktop Chrome or Edge and a USB data cable. Version 6.7.14 lets you enter WiFi details on this page and flash them with the firmware for automatic time sync, keeping the Chinese UI, native NimBLE and the 400 ms Back hold.',
  releaseLabel: 'LATEST RELEASE', targetLabel: 'Target', backLabel: 'Hold for Back',
  step1: '<strong>Connect your device</strong>Close Serial Monitor, then connect the ESP32-C3 with a USB data cable.',
  step2: '<strong>Select the USB port</strong>Click below and choose the USB/JTAG or ESP32 port.',
  step3: '<strong>Install NWatch</strong>Leave “Erase device” unchecked to keep settings/pairing. Wait for verification, then press RESET once.',
  flashAction: 'CONNECT &amp; INSTALL ROM', sourceDownload: 'Download source code ↓',
  unsupported: 'Web Serial is unavailable in this browser. Use Chrome or Edge on a desktop computer.',
  httpsRequired: 'Web Serial requires HTTPS. Open the GitHub Pages site instead of a local file.',
  preserveNote: 'Separate flash parts avoid overwriting NVS. Leave “Erase device” unchecked to keep settings/pairing from versions 6.7 / 6.7.1.',
  helpTitle: "Can't find your device?", helpBody: 'Close Serial Monitor. Hold BOOT, press and release RESET, then release BOOT and try connecting again.',
  wifiFormTitle: 'Write WiFi (optional)', wifiSsidLabel: 'WiFi name', wifiPassLabel: 'WiFi password', wifiTzLabel: 'Timezone', oledLabel: 'Display', oledKeep: 'Keep current',
  i2cSdaLabel: 'SDA pin', i2cSclLabel: 'SCL pin', i2cNote: 'I2C defaults to SDA=0, SCL=1. If the display/RTC is wired to GPIO2 and GPIO1, set 2 / 1. Wrong pins leave the screen dark; recover with serial “i2c pins 2 1”.',
  wifiFormHint: 'Fill these in, then press “Connect & install”. Credentials are flashed with the firmware and time syncs about 10 s after boot. Leave empty to skip.',
  wifiFormInvalid: 'WiFi name is required, password must be 8–63 characters, timezone must be between -12 and 14.',
  wifiTitle: 'Automatic time (optional)', wifiBody: 'Hold SELECT while powering on to enter serial mode at 115200. Enter wifi ssid &lt;name&gt;, wifi pass &lt;password&gt;, then wifi sync. The watch syncs over WiFi at boot and every 24 hours; without WiFi it keeps using the DS3231 or manual time. Timezone defaults to +8; change it with tz &lt;hours&gt;.',
  pairTitle: 'First iPhone connection', pairBody: 'Pair with NWatch C3 and enable Share System Notifications. When migrating from older Bluedroid firmware, forget the device on iPhone and use Reset Pairing on the watch once. The screen may go dark for up to 20 seconds during pairing/service discovery; press any button to restore it.',
  wiringEyebrow: '<span></span> HARDWARE MAP', wiringTitle: 'Current wiring.', wiringLead: 'OLED and DS3231 share the I²C bus. Power compatible modules from 3V3 and share GND. Connect each button between its GPIO and GND.',
  pinTable: 'GPIO wiring table', signalLabel: 'Signal', deviceLabel: 'Device', upLabel: 'Up button', selectLabel: 'Select / Back 400 ms', downLabel: 'Down button',
  creditsTitle: 'Built on open ideas.', creditsBody: 'Original project by <a href="https://github.com/ZakKemble/NWatch" target="_blank" rel="noreferrer">Zak Kemble</a>. ESP32-C3 rebuild and extensions by <strong>Huy Vector</strong>.',
  footerLabel: 'ESP32-C3 COMMUNITY BUILD · 2026', flashAgain: 'FLASH AGAIN ↑',
  browserReady: 'Your browser is ready to connect to the ESP32-C3.', switchLanguage: 'Switch to Vietnamese', pageTitle: 'NWatch C3 — Web Installer', description: 'Install NWatch ESP32-C3 in your browser: OLED watch faces and iPhone ANCS notifications.'
};
const languages = ['zh', 'en', 'vi'];
const dictionaries = { zh: chinese, en: english, vi: vietnamese };
const languageNames = { zh: '中文', en: 'EN', vi: 'VI' };
const htmlLang = { zh: 'zh-CN', en: 'en', vi: 'vi' };
function chooseLanguage(saved) {
  return languages.includes(saved) ? saved : 'zh';
}

const WIFI_CFG_OFFSET = 0x290000;
const WIFI_CFG_SIZE = 4096;
const SITE_VERSION = '6.7.14';
function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (const byte of bytes) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1));
  }
  return (~c) >>> 0;
}
function wifiCfgBytes(ssid, pass, tzHours, oledDriver = 255, sda = 0, scl = 1) {
  const encoder = new TextEncoder();
  const s = encoder.encode(ssid), p = encoder.encode(pass);
  if (s.length > 32 || p.length > 63) return null;
  if (p.length > 0 && p.length < 8) return null;
  if (!Number.isInteger(sda) || !Number.isInteger(scl) || sda < 0 || sda > 21 || scl < 0 || scl > 21) return null;
  if (s.length < 1 && (p.length > 0 || oledDriver === 255) && sda === 0 && scl === 1) return null;
  const tz = Math.round(Number(tzHours) * 60);
  if (!Number.isFinite(tz) || tz < -720 || tz > 840) return null;
  const b = new Uint8Array(WIFI_CFG_SIZE).fill(0xFF);
  b.set([0x4E, 0x57, 0x43, 0x46], 0); // NWCF
  b[4] = 1; b[5] = s.length; b[6] = p.length; b[7] = oledDriver;
  b[8] = tz & 0xFF; b[9] = (tz >> 8) & 0xFF; b[10] = sda; b[11] = scl;
  b.set(s, 12); b.set(p, 44);
  const c = crc32(b.subarray(0, 108));
  b[108] = c & 0xFF; b[109] = (c >>> 8) & 0xFF; b[110] = (c >>> 16) & 0xFF; b[111] = (c >>> 24) & 0xFF;
  return b;
}
function buildInstallManifest(cfgPath, version = SITE_VERSION) {
  const parts = [
    { path: `firmware/nwatch-esp32c3-stage${version}-bootloader.bin`, offset: 0 },
    { path: `firmware/nwatch-esp32c3-stage${version}-partitions.bin`, offset: 32768 },
    { path: `firmware/nwatch-esp32c3-stage${version}-ota.bin`, offset: 57344 },
    { path: `firmware/nwatch-esp32c3-stage${version}-app-only.bin`, offset: 65536 }
  ];
  if (cfgPath) parts.push({ path: cfgPath, offset: WIFI_CFG_OFFSET });
  return { name: 'NWatch ESP32-C3', version, new_install_prompt_erase: true, new_install_improv_wait_time: 0,
    builds: [{ chipFamily: 'ESP32-C3', improv: false, parts }] };
}
if (typeof module !== 'undefined' && module.exports) module.exports = { chinese, vietnamese, english, languages, chooseLanguage, wifiCfgBytes, buildInstallManifest, crc32, SITE_VERSION, WIFI_CFG_OFFSET, WIFI_CFG_SIZE };
if (typeof document !== 'undefined') {
  // Chinese is the readable/no-JS HTML fallback; switching replaces it at runtime.
  let saved = null;
  try { saved = localStorage.getItem('nwatch-language'); } catch { /* Storage may be disabled. */ }
  let language = chooseLanguage(saved);
  let refreshWifiManifest = null;
  function renderLanguage() {
    const t = dictionaries[language], next = languages[(languages.indexOf(language) + 1) % languages.length];
    document.documentElement.lang = htmlLang[language]; document.title = t.pageTitle;
    document.querySelector('meta[name="description"]').content = t.description;
    // These HTML strings come only from the bundled dictionaries.
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t[el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
    const toggle = document.querySelector('#language-toggle');
    toggle.innerHTML = languageNames[language] + ' <span aria-hidden="true">/ ' + languageNames[next] + '</span>';
    toggle.setAttribute('aria-label', t.switchLanguage); toggle.title = t.switchLanguage;
    const note = document.querySelector('#browser-note'), serial = 'serial' in navigator;
    note.classList.toggle('supported', serial && window.isSecureContext);
    note.classList.toggle('unsupported-browser', !serial || !window.isSecureContext);
    document.querySelector('#browser-message').textContent = !serial ? t.unsupported : window.isSecureContext ? t.browserReady : t.httpsRequired;
    if (refreshWifiManifest) refreshWifiManifest();
  }
  document.querySelector('#language-toggle').addEventListener('click', () => {
    language = languages[(languages.indexOf(language) + 1) % languages.length];
    try { localStorage.setItem('nwatch-language', language); } catch { /* Toggle still works. */ }
    renderLanguage();
  });
  const wifiForm = document.querySelector('#wifi-form');
  if (wifiForm) {
    const installButton = document.querySelector('esp-web-install-button');
    const ssidInput = document.querySelector('#wifi-ssid');
    const passInput = document.querySelector('#wifi-pass');
    const tzInput = document.querySelector('#wifi-tz');
    const hint = document.querySelector('#wifi-form-hint');
    const defaultManifest = installButton.getAttribute('manifest');
    let manifestUrl = null, cfgUrl = null;
    refreshWifiManifest = () => {
      const ssid = ssidInput.value, pass = passInput.value;
      const oled = document.querySelector('#oled-driver');
      const sdaInput = document.querySelector('#i2c-sda'), sclInput = document.querySelector('#i2c-scl');
      const oledDriver = oled ? Number(oled.value) : 255;
      const sda = sdaInput ? Number(sdaInput.value) : 0;
      const scl = sclInput ? Number(sclInput.value) : 1;
      const wanted = ssid || pass || oledDriver !== 255 || sda !== 0 || scl !== 1;
      const cfg = wanted ? wifiCfgBytes(ssid, pass, tzInput.value, oledDriver, sda, scl) : null;
      if (manifestUrl) { URL.revokeObjectURL(manifestUrl); manifestUrl = null; }
      if (cfgUrl) { URL.revokeObjectURL(cfgUrl); cfgUrl = null; }
      if (cfg) {
        cfgUrl = URL.createObjectURL(new Blob([cfg], { type: 'application/octet-stream' }));
        manifestUrl = URL.createObjectURL(new Blob([JSON.stringify(buildInstallManifest(cfgUrl))], { type: 'application/json' }));
        installButton.setAttribute('manifest', manifestUrl);
      } else {
        installButton.setAttribute('manifest', defaultManifest);
      }
      hint.textContent = cfg ? dictionaries[language].wifiFormHint
        : wanted ? dictionaries[language].wifiFormInvalid
        : dictionaries[language].wifiFormHint;
    };
    wifiForm.addEventListener('input', refreshWifiManifest);
    wifiForm.addEventListener('change', refreshWifiManifest);
    refreshWifiManifest();
  }
  renderLanguage();
}
