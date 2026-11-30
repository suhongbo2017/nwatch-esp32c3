'use strict';
const chinese = {
  nav: '主导航', navInstall: '安装固件', navWiring: '接线',
  heroEyebrow: '<span></span> 开放硬件 / 社区共建', heroTitle: '一块 NWatch。<br /><em>一次点击。</em>',
  heroLead: '直接在浏览器中把 NWatch 安装到 ESP32-C3 Super Mini。支持 OLED 表盘、动态表盘、DS3231 实时时钟，以及通过低功耗蓝牙接收 iPhone 通知。',
  heroAction: '安装固件 <span>→</span>', specs: '主要规格', rtcLabel: '实时时钟', watchPreview: 'NWatch 界面预览', previewCaption: '<span>●</span> OLED 效果预览 / 128 × 64',
  installEyebrow: '<span></span> 网页烧录', installTitle: '连接 USB。<br />在网页中烧录。',
  installLead: '请使用桌面版 Chrome 或 Edge 以及 USB 数据线。6.7.2 版保留现有界面和原生 NimBLE，并将 Back 键长按时间延长到 400 ms。',
  releaseLabel: '最新版本', targetLabel: '目标设备', backLabel: '长按返回',
  step1: '<strong>连接设备</strong>关闭串口监视器，然后用 USB 数据线连接 ESP32-C3。',
  step2: '<strong>选择 USB 端口</strong>点击下方按钮，选择 USB/JTAG 或 ESP32 端口。',
  step3: '<strong>安装 NWatch</strong>不要勾选“Erase device”，以保留设置和配对信息。等待校验完成，然后按一次 RESET。',
  flashAction: '连接并安装固件', sourceDownload: '下载源代码 ↓',
  unsupported: '此浏览器不支持 Web Serial。请使用桌面版 Chrome 或 Edge。',
  httpsRequired: 'Web Serial 需要 HTTPS。请访问 GitHub Pages 网站，而不是直接打开本地文件。',
  preserveNote: '分段烧录，避免覆盖 NVS。不要勾选“Erase device”，以保留 6.7 / 6.7.1 的设置和配对信息。',
  helpTitle: '找不到设备？', helpBody: '关闭串口监视器。按住 BOOT，按一下并松开 RESET，再松开 BOOT，然后重新连接。',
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
  installLead: 'Dùng Chrome hoặc Edge trên máy tính và cáp USB truyền dữ liệu. Bản 6.7.2 giữ giao diện hiện tại, Bluetooth native NimBLE và tăng thời gian giữ nút Back lên 400 ms.',
  releaseLabel: 'PHIÊN BẢN MỚI NHẤT', targetLabel: 'Thiết bị', backLabel: 'Giữ để Back',
  step1: '<strong>Kết nối thiết bị</strong>Đóng Serial Monitor rồi cắm ESP32-C3 bằng cáp USB data.',
  step2: '<strong>Chọn cổng USB</strong>Nhấn nút bên dưới và chọn cổng USB/JTAG hoặc ESP32.',
  step3: '<strong>Cài đặt NWatch</strong>Không chọn “Erase device” để giữ cài đặt/ghép đôi. Chờ xác minh hoàn tất rồi nhấn RESET một lần.',
  flashAction: 'KẾT NỐI &amp; CÀI ROM', sourceDownload: 'Tải sourcecode ↓',
  unsupported: 'Trình duyệt chưa hỗ trợ Web Serial. Hãy dùng Chrome hoặc Edge trên máy tính.',
  httpsRequired: 'Web Serial cần HTTPS. Hãy mở trang GitHub Pages thay vì mở file trực tiếp.',
  preserveNote: 'Nạp từng phần, tránh ghi đè NVS. Bỏ chọn “Erase device” để giữ cài đặt và ghép đôi từ bản 6.7 / 6.7.1.',
  helpTitle: 'Không tìm thấy thiết bị?', helpBody: 'Đóng Serial Monitor. Giữ BOOT, nhấn rồi thả RESET, thả BOOT và thử kết nối lại.',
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
  installLead: 'Use desktop Chrome or Edge and a USB data cable. Version 6.7.2 keeps the existing interface and native NimBLE, with a longer 400 ms Back-button hold.',
  releaseLabel: 'LATEST RELEASE', targetLabel: 'Target', backLabel: 'Hold for Back',
  step1: '<strong>Connect your device</strong>Close Serial Monitor, then connect the ESP32-C3 with a USB data cable.',
  step2: '<strong>Select the USB port</strong>Click below and choose the USB/JTAG or ESP32 port.',
  step3: '<strong>Install NWatch</strong>Leave “Erase device” unchecked to keep settings/pairing. Wait for verification, then press RESET once.',
  flashAction: 'CONNECT &amp; INSTALL ROM', sourceDownload: 'Download source code ↓',
  unsupported: 'Web Serial is unavailable in this browser. Use Chrome or Edge on a desktop computer.',
  httpsRequired: 'Web Serial requires HTTPS. Open the GitHub Pages site instead of a local file.',
  preserveNote: 'Separate flash parts avoid overwriting NVS. Leave “Erase device” unchecked to keep settings/pairing from versions 6.7 / 6.7.1.',
  helpTitle: "Can't find your device?", helpBody: 'Close Serial Monitor. Hold BOOT, press and release RESET, then release BOOT and try connecting again.',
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
if (typeof module !== 'undefined' && module.exports) module.exports = { chinese, vietnamese, english, languages, chooseLanguage };
if (typeof document !== 'undefined') {
  // Chinese is the readable/no-JS HTML fallback; switching replaces it at runtime.
  let saved = null;
  try { saved = localStorage.getItem('nwatch-language'); } catch { /* Storage may be disabled. */ }
  let language = chooseLanguage(saved);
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
  }
  document.querySelector('#language-toggle').addEventListener('click', () => {
    language = languages[(languages.indexOf(language) + 1) % languages.length];
    try { localStorage.setItem('nwatch-language', language); } catch { /* Toggle still works. */ }
    renderLanguage();
  });
  renderLanguage();
}
