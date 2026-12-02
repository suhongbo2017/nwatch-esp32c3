# NWatch ESP32-C3 网页安装器 — 6.7.14
<img width="1280" height="1280" alt="image" src="https://github.com/user-attachments/assets/0b4c90b7-285b-4620-81f6-6cac748c5937" />


基于 ESP Web Tools 的静态网页，用于直接把 NWatch 安装到 ESP32-C3 Super Mini。

> 交接文档（硬件、构建、烧录、已知问题）：[HANDOVER.md](HANDOVER.md)  
> 变更记录：[CHANGELOG.md](CHANGELOG.md)

## 本地运行

```bash
python3 -m http.server 4173
```

打开 `http://localhost:4173`。Web Serial 仅在 localhost 或 HTTPS 下可用；正式部署请使用 GitHub Pages。

## 部署到 GitHub Pages

把本目录全部内容放到 `main` 分支，然后在 **Settings → Pages → Deploy from a branch → main / root** 选择部署。

## 固件 6.7.14

- 芯片：ESP32-C3
- 新增“安装页写入 WiFi”：在网页表单填写名称/密码/时区后直接安装，页面生成 4 KB
  `wifi` 配置分区（偏移 0x290000）随固件烧录；设备首次启动校验 magic/长度/CRC 后写入 NVS
  并擦除该分区。串口配置方式仍然可用（上电按住中键，115200）。
- WiFi + SNTP 自动对时：开机约 12 秒后与每 24 小时对时，失败按 1/5/30 分钟退避；成功后写入
  系统时钟、DS3231 与 NVS；未配置 WiFi 时继续使用 DS3231 或手动时间。时区默认 +8。
- 新增简体中文手表界面：菜单、设置、诊断、连接状态、通知与表盘文字均为中文；
  12×12 字模来自 Ark Pixel 12px（OFL-1.1），覆盖 ASCII 与完整 GB2312，构建时无需联网。
  少量 GB2312 生僻字不在该字体内，会显示为 `?`。
- iPhone 通知按 UTF-8 解码后用中文字模渲染，不再丢弃中文；正文按字宽自动换行。
- GPIO20 长按返回：**400 ms**，按住即触发。
- 保留原生 NimBLE、NVS 设置与配对、配对时 OLED 静默窗口、80MHz、-6dBm、
  modem sleep 与约 24FPS 上限。
- 安装器使用 `firmware/` 下带版本前缀的独立文件：bootloader 位于 0x0，partitions 位于 0x8000，
  OTA 选择器位于 0xe000，应用位于 0x10000。这些分区不会覆盖 0x9000–0xdfff 的 NVS。
- **保持 “Erase device” 不勾选**，以保留设置和配对信息。manifest 有意弹出该确认框：
  当 Improv 不可用时，ESP Web Tools 的 false 选项会默认擦除。不要把该标志改成 false 来隐藏提示。
- 仅更新应用的手动方式：把 `firmware/nwatch-esp32c3-stage6.7.14-app-only.bin` 写到 **0x10000**，
  绝不能写 0x0；DIO、40MHz、4MB、不执行 Erase All。
- 保留可用的 6.7/6.7.1 NimBLE 配对。从旧 Bluedroid 固件迁移时，可能需要在 iPhone 上
  “忽略此设备”，并在手表上执行一次 Reset Pairing。
- 源码：`downloads/nwatch-esp32c3-stage6.7.14-source.zip`（PlatformIO 工程、字模、生成脚本、
  sdkconfig、测试、OFL 字体许可证、GPL 许可证）。安装按钮下方有小链接。
- 6.7.13、6.7.12、6.7.11、6.7.10、6.7.9、6.7.8、6.7.7、6.7.6、6.7.5、6.7.4、6.7.3、6.7.2 与 5.30 旧构建仍然归档保留，但页面不再提供、manifest 也不再选择它们。

## 语言

网站：简体中文是所有访客的默认语言，与时区无关。`zh`、`en`、`vi` 三套词典位于 `app.js`；
`index.html` 内置中文文本作为无 JS 时的可读回退，并设置 `lang="zh-CN"`。中文/EN/VI 按钮按
“中文 → English → Tiếng Việt”循环，并把选择保存在浏览器 localStorage。localStorage 被禁用
不影响切换。不请求地理位置，也不请求外部定位服务。ESP Web Tools 自带对话框仍为其上游语言。

手表：6.7.14 固件只有中文界面（上一版为英文），字模与文案随固件编译，与网站语言无关。

## 验证

`node site.test.cjs` 校验中文默认与已保存的覆盖项、zh/en/vi 翻译覆盖及无 JS 回退、本地下载路径，
以及避开 NVS 的扇区对齐烧录区间。
固件构建通过（Flash 96.3%，1,261,748 B；静态 RAM 41,744 B），中文界面用 128×64 逐屏渲染校验过排版。
对时失败时会扫描并打印目标 SSID 是否存在（RSSI/信道/加密）；6.7.8 修复了关闭 modem sleep 导致的蓝牙共存 abort 重启，并增加对时崩溃后暂停自动对时的保护；6.7.14 增加省电模式（长按返回切换，BLE 关、最低亮度、分钟刷新、light sleep、每天 WiFi 对时）；6.7.13 增加 GPIO9 第四键“返回”；6.7.12 在安装页增加 SDA/SCL 引脚输入（默认 0/1，随 cfg 写入）；6.7.11 增加 I2C 引脚自动回退（SDA=2/SCL=1）与 `i2c pins` 配置；6.7.10 增加 OLED 地址自动探测（0x3C/0x3D）、I2C 扫描和无应答退避；6.7.9 增加屏幕驱动选择（SH1106 1.3" / SSD1315 0.96"）；也可用串口 `wifi scan` 随时扫描、`wifipower <dBm>` 调整发送功率（6.7.7 起）（Super Mini 陶瓷天线在部分信道/功率下会 AUTH_EXPIRE）；
网页的 WiFi 配置分区由 `site.test.cjs` 校验 magic、长度、时区、CRC 与 manifest 偏移。
运行时堆占用、WiFi+BLE 共存、对时准确性与功耗尚未在真机验证；6.7.1 的重连已由用户确认。

## 致谢

- 原始 NWatch：Zak Kemble
- ESP32-C3 重制：Huy Vector
