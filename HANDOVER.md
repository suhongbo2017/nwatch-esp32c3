# NWatch ESP32-C3 项目交接文档

更新日期：2026-12-02  
当前固件：**6.7.14**（提交见 CHANGELOG）  
线上安装页：<https://suhongbo2017.github.io/nwatch-esp32c3/>

---

## 1. 项目概览

本仓库是一个**静态网页安装器 + 预编译固件**，用于把 NWatch 固件通过浏览器（ESP Web Tools / Web Serial）烧录到 ESP32-C3 Super Mini。

- 固件 UI：简体中文（12×12 点阵字库）
- 时间：DS3231（可选）/ 手动 / WiFi + SNTP 自动对时
- 显示：SH1106 1.3" 或 SSD1315/SSD1306 0.96"，128×64 I2C
- 按键：上 / 中 / 下 + 可选第四“返回”键
- 蓝牙：原生 NimBLE，ANCS 通知（仅 iPhone）
- 仓库同时保存源码 zip、四个烧录分区镜像、网页与测试

仓库内**不包含**可直接 `pio run` 的源码树；源码以 `downloads/nwatch-esp32c3-stage6.7.13-source.zip` 为准。

---

## 2. 仓库与部署

| 项 | 值 |
|---|---|
| origin | `git@github.com:suhongbo2017/nwatch-esp32c3.git` |
| upstream（原作者） | `git@github.com:huyvector/nwatch-esp32c3.git` |
| 默认分支 | `main` |
| Pages 来源 | `main` 分支根目录（Deploy from a branch → main / root） |
| 线上地址 | <https://suhongbo2017.github.io/nwatch-esp32c3/> |
| 本地开发分支 | `Antigravity/NWATCH-esp32-c3`（与 main 同步） |
| Git 作者（本轮提交） | `suhongbo2017 <suhongbo2017@users.noreply.github.com>` |

GitHub Pages 有约 30–60 秒部署延迟；`index.html` 里资源带 `?v=6.7.13` 缓存令牌，发布新版本时必须同步递增。

---

## 3. 当前版本与验证状态

| 项 | 数值 / 状态 |
|---|---|
| 固件 Flash | **1,261,748 B / 1,310,720 B（96.3%）** |
| 静态 RAM | 41,792 B / 327,680 B |
| app-only 镜像 | 1,264,160 B |
| 构建 | `pio run` 成功（平台 espressif32@6.10.0，ESP-IDF 4.4.7 / Arduino 2.0.17） |
| 站点测试 | `node site.test.cjs` PASS |
| 设备启动 | 6.7.13 已刷入 COM29，启动正常 |
| OLED | 0x3C 应答，`[OLED] addr=0x3C pins=2/1 ack=1` |
| WiFi | 曾成功连接 `JHS` 并完成 SNTP 对时（日志 `[WIFI] synced ...`） |
| DS3231 | **未检测到**（I2C 扫描只有 0x3C） |
| 第四按键 | 6.7.13 实现；6.7.14 起长按切换省电模式 |
| 运行时 | WiFi+BLE 共存堆余量、功耗未测 |

---

## 4. 当前设备硬件与接线

| 功能 | GPIO | 说明 |
|---|---|---|
| OLED SDA | **GPIO2** | 实测接在 2，不是文档默认的 0 |
| OLED SCL | **GPIO1** | — |
| OLED 控制器 | SSD1315 | 0.96"，128×64，I2C 地址 0x3C |
| 上键 | GPIO10 | 低有效，内部上拉 |
| 中键 / 长按返回 | GPIO20 | 400 ms 长按触发 Back |
| 下键 | GPIO21 | — |
| 第四键（返回） | **GPIO9** | 短按返回，长按回表盘；**BOOT strapping 脚** |
| DS3231 | — | 当前未接入/无应答；地址 0x68 |

注意事项：

- GPIO9 在复位/上电瞬间被按住会进入 ROM 下载模式（设备不启动），松开后按 RESET 即可。若想规避，改接 GPIO3 并把 `BTN_BACK` 改为 3。
- 页面 I2C 默认值是 **SDA=0 / SCL=1**；本机已把 2/1 保存到 NVS。**使用网页表单重新安装时必须填 2 / 1**，否则 cfg 会把引脚改回 0/1 导致黑屏。可不填 WiFi、只改引脚，cfg 会单独写入。
- I2C 默认 400 kHz；无应答时会再试 100 kHz。OLED 无应答时每 2 秒才重试一次，避免刷日志。

---

## 5. 省电模式（6.7.14）

长按返回键（或串口 `power`）切换：

- BLE 完全关闭，退出时按 NVS 的 `ble` 设置恢复；
- 亮度强制 0x18，不改用户原亮度；
- 表盘常亮、秒冻结、每分钟重绘；
- 重绘之间 light sleep；USB 连接时跳过 light sleep；
- 每天 WiFi 对时，失败 5 次后等次日，次日重新计 5 次；
- 长按返回退出。

限制：light sleep 后 ESP32-C3 的 USB CDC 可能断开（IDF 已知问题），因此固件在 USB 连接时不休眠；电池模式下无法通过串口观察，需用长按返回退出。OLED 常亮仍是主要功耗来源，续航上限见 README/对话估算。

## 5.1 固件架构（`src/`）

| 文件 | 职责 |
|---|---|
| `main.cpp` | 显示帧缓冲、UI 全部界面、按键、RTC、WiFi/SNTP、cfg 分区、串口控制台、启动动画 |
| `ble_phone.c/.h` | 原生 NimBLE 外设、ANCS 客户端、CTS 读取、通知/时间队列 |
| `ancs_parser.h` | ANCS 属性增量解析 |
| `ble_quiet_policy.h` | 配对/服务发现期间 OLED 静默窗口策略 |
| `original_english.h` / `original_resources.h` | 原始 NWatch 英文宏与位图资源（部分仍在用） |
| `zh_font.h` | 生成的中文 12×12 字模（7150 字形，ASCII + GB2312） |
| `tools/genfont.py` | 从 Ark Pixel 12px BDF 生成 `zh_font.h` |
| `tools/preview.py` | 把关键界面渲染成 128×64 PNG 做排版检查 |

显示子系统：

- 帧缓冲 `W=128,H=64`，4 块 1 KB（`fb`/`oldFb`/`newFb`/`sentFb`）。
- SH1106：132 列 RAM，页写入列偏移 `+2`，初始化含 `0xAD 0x8B`。
- SSD1306/SSD1315：128 列，列偏移 `0`，初始化含 `0x8D 0x14` 电荷泵 + `0x20 0x02` 页寻址。
- 驱动选择存 NVS `oledDrv`（0=SH1106，1=SSD1315），cfg 字节 7 可在首启前生效。
- 中文渲染为 12 px 单元；`zhText/zhCenter/zhTruncate/zhWrap`；字库缺字显示 `?`。

时间与 RTC：

- `setH/setM/clockBase` + `millis()` 走时；DS3231 存在时每 5 秒回读。
- `applyExternalTime()` 统一写入系统时钟、DS3231、NVS（BLE 手机时间与 WiFi SNTP 共用）。
- 无 RTC 时靠 NVS 时间 + 内部计时，不自动回正。

---

## 6. cfg 配置分区（网页写入 WiFi/屏幕/引脚）

- 分区 label `wifi`，偏移 **0x290000**，大小 **0x1000（4 KB）**。
- 网页在浏览器内生成镜像；启用 WiFi/屏幕/引脚任一非默认项时，安装按钮切换到 **blob manifest**，在 4 个固件分区后追加该 cfg 分区。
- 设备启动时在 **OLED 初始化之前** 读取并写入 NVS，然后**擦除该分区**，因此之后 `wifi clear` 不会被旧 cfg 复活；重新安装不带 cfg 不会覆盖 NVS。

| 偏移 | 长度 | 字段 |
|---|---|---|
| 0 | 4 | magic `NWCF` |
| 4 | 1 | version = 1 |
| 5 | 1 | SSID 长度（0–32） |
| 6 | 1 | 密码长度（0–63） |
| 7 | 1 | OLED 驱动：0 SH1106，1 SSD1315，255=保持 |
| 8 | 2 | 时区分钟（int16 LE，-720..840） |
| 10 | 1 | SDA 引脚（0–21；>21 忽略） |
| 11 | 1 | SCL 引脚（0–21；>21 忽略） |
| 12 | 32 | SSID |
| 44 | 64 | 密码 |
| 108 | 4 | 前 108 字节的 CRC32（IEEE，LE） |
| 112 | 3984 | 0xFF 填充 |

SSID 为空时只应用屏幕/引脚/时区，**不会清空已有 WiFi 凭据**。

---

## 7. 分区表与烧录

```
nvs       0x9000   0x5000
otadata   0xe000   0x2000
app0      0x10000  0x140000
app1      0x150000 0x140000
wifi      0x290000 0x1000     <- cfg
spiffs    0x291000 0x15f000
coredump  0x3f0000 0x10000
```

网页安装器按 bootloader/partitions/ota/app 四个分区写入，偏移避开 NVS；`Erase device` 不勾选可保留 NVS/配对。

命令行烧录（Windows，本机 COM29）：

```bat
py %USERPROFILE%\.platformio\packages\tool-esptoolpy\esptool.py --chip esp32c3 -p COM29 -b 921600 ^
  --before default_reset --after hard_reset write_flash --verify ^
  --flash_mode dio --flash_freq 40m --flash_size 4MB ^
  0x0     firmware/nwatch-esp32c3-stage6.7.13-bootloader.bin ^
  0x8000  firmware/nwatch-esp32c3-stage6.7.13-partitions.bin ^
  0xe000  firmware/nwatch-esp32c3-stage6.7.13-ota.bin ^
  0x10000 firmware/nwatch-esp32c3-stage6.7.13-app-only.bin
```

只更新应用：把 `app-only.bin` 写到 **0x10000**，不要写 0x0。

---

## 8. 串口控制台（USB CDC，115200）

上电时按住中键进入配置模式（禁用 light sleep，串口持续可输入）。

```
wifi ssid <name>        保存 SSID 并立即安排对时
wifi pass <pass>        保存密码
wifi sync               立即对时（同时会清除“暂停自动对时”）
wifi scan               扫描并列出 AP：SSID/RSSI/信道/加密
wifi status             查看 configured/ssid/tz/tx/last/next/syncing
wifi clear              清除 WiFi 凭据
tz <hours>              时区偏移，默认 8（支持 5.5）
wifipower <dBm>         2/5/7/8.5/11/13/15/17/18.5/19/19.5
oled sh1106|ssd1306     切换屏幕驱动并保存
i2c                     扫描 I2C 0x08..0x77
i2c pins <sda> <scl>    设置 I2C 引脚并保存（0..21）
help                    帮助
```

日志关键字：

- `[CFG] ssid=... tz=... oled=... pins=...`：cfg 已导入
- `[OLED] addr=0x3C pins=2/1 ack=1`：屏幕探测成功
- `[WIFI] synced ...` / `connect failed status=N` / `scan n=... target=...`
- `[WIFI] previous sync aborted; auto sync paused`：上次对时被中断，执行 `wifi sync`
- `Wire.cpp:499 requestFrom Error -1`：DS3231 无应答（每 5 秒一次）

---

## 9. WiFi / SNTP 对时

- 开机约 12 秒后首次尝试；成功后每 24 小时一次。
- 失败退避：1 分钟 → 5 分钟 → 30 分钟 → 24 小时。
- 每次最多约 15 秒联网 + 12 秒 SNTP，随后关闭射频；默认 TX 8.5 dBm。
- NTP 服务器固定 `ntp.aliyun.com`；按 `tz` 偏移换算成本地时间写入。
- **ESP-IDF 在蓝牙启用时强制要求 WiFi modem sleep 开启**；6.7.6 曾因 `WiFi.setSleep(false)` 触发 `abort()` 无限重启，6.7.8 已修复。不要再关闭 modem sleep。
- 每次对时前写 NVS `wifiBusy=true`；若过程中重启，下次启动暂停自动对时并提示，避免崩溃循环。

---

## 10. BLE / 通知与平台限制

- 原生 NimBLE，外设角色 + ANCS 客户端；`TX -6dBm`，modem sleep 开启。
- **iPhone**：ANCS 通知可用；CTS 客户端代码存在但 iPhone 不提供 CTS，因此不会通过 CTS 对时。
- **Android**：系统没有 ANCS，也没有 CTS；不装伴生 App 时无法接收通知，也不能蓝牙对时。Android 对时目前依赖 WiFi SNTP。
- 若后续要做 Android 通知/蓝牙对时：需要 Android App（NotificationListenerService + BLE），固件再补一个可写时间特性/通知接收服务。

---

## 11. 网站与 i18n

关键文件：

| 文件 | 说明 |
|---|---|
| `index.html` | 安装卡片、WiFi/屏幕/引脚表单、中文静态回退 |
| `app.js` | zh/en/vi 词典、语言循环、cfg 生成、blob manifest |
| `styles.css` | 表单与页面样式 |
| `manifest.json` | 静态烧录清单（无 cfg） |
| `site.test.cjs` | 语言覆盖、cfg 布局/CRC、manifest 偏移、NVS 安全区检查 |
| `README.md` | 项目说明（中文） |
| `firmware/` | 各版本四个分区镜像 |
| `downloads/` | 源码 zip |

- 语言默认中文，`localStorage['nwatch-language']` 记忆选择；按钮顺序 中文 → EN → VI → 中文。
- 表单非默认（WiFi/OLED/引脚）时，`esp-web-install-button` 的 `manifest` 指向 blob manifest，cfg 作为第 5 个 part 写入 0x290000。
- 资源缓存令牌：`app.js?v=6.7.13`、`styles.css?v=6.7.13`、`manifest.json?v=6.7.13`。

---

## 12. 构建步骤

```bash
# 1. 解压源码
unzip downloads/nwatch-esp32c3-stage6.7.13-source.zip -d fw
cd fw

# 2. 编译
pio run -e esp32-c3-supermini

# 3. 产物
# .pio/build/esp32-c3-supermini/bootloader.bin
# .pio/build/esp32-c3-supermini/partitions.bin
# .pio/build/esp32-c3-supermini/ota_data_initial.bin
# .pio/build/esp32-c3-supermini/firmware.bin   <- app-only
```

字库重新生成（可选）：

```bash
python tools/genfont.py <ark-pixel-12px-proportional-zh_hans.bdf> src/zh_font.h
```

字库许可：`OFL-ArkPixel.txt`（Ark Pixel 12px，OFL-1.1），分发时必须保留。

---

## 13. 发布流程（新增版本时必须全做）

1. 解压源码、修改、`pio run` 通过。
2. 把 4 个新镜像复制为 `firmware/nwatch-esp32c3-stage<版本>-*.bin`。
3. 重新打包 `downloads/nwatch-esp32c3-stage<版本>-source.zip`（含 `src/`、`tools/`、测试、OFL、GPL）。
4. 更新版本号：`index.html`、`app.js` 的 `SITE_VERSION`/文案、`manifest.json`、`site.test.cjs`、两个 README、串口/自检/诊断字符串。
5. 递增缓存令牌 `?v=<版本>`。
6. `node site.test.cjs` 必须 PASS。
7. 本地 `python -m http.server 4173`，浏览器验证：
   - 语言切换；
   - 填 WiFi/引脚后 manifest 变为 blob、5 个 part、cfg 字节正确；
   - 清空后回到静态 manifest。
8. 提交并推送 `origin main`；等待 Pages 部署后核对线上 `index.html`、`manifest.json`、app 镜像大小。
9. 真机刷入并检查 `[BOOT] Stage <版本>`、`[CFG]`、`[OLED]`、`[WIFI]` 日志。

---

## 14. 回滚

- 只回滚应用：把任一旧版 `*-app-only.bin` 写到 0x10000（NVS 保留）。
- 回滚显示/引脚配置：`oled sh1106|ssd1306`、`i2c pins 0 1`。
- WiFi 配置：`wifi clear` 或重新烧录带 cfg 的固件。
- 6.7.5 起分区表新增 `wifi` 分区；旧版 app 使用旧的默认引脚/显示逻辑，刷回 6.7.4 及更早版本时注意屏幕/引脚默认值不同。

---

## 15. 已知问题与风险

1. **DS3231 未接入**：I2C 扫描只有 0x3C，`Wire.cpp Error -1` 每 5 秒一次；接好后应出现 0x68。
2. **WiFi 兼容性**：这块 Super Mini 在信道 11 曾出现 `AUTH_EXPIRE`；已知该板信道 >6 易出问题。可用 `wifi scan` 看信道，必要时把 AP 固定到 1/6，或 `wifipower 5/15`。
3. **页面引脚默认 0/1**：本机实际是 2/1；用网页表单重新安装时必须填 2/1，否则 cfg 覆盖 NVS 后黑屏。
4. **GPIO9 是 BOOT strapping**：上电瞬间按住会进下载模式。
5. **运行时未测**：WiFi+BLE 共存 heap、发热、功耗、长期稳定性均未验证。
6. **字库缺字**：GB2312 约 392 个生僻字不在 Ark Pixel 中，通知正文显示 `?`。
7. **Flash 余量**：96.2%，继续加功能需先评估分区/裁剪。
8. **无 OTA 更新路径**：目前只能网页/串口烧录。

---

## 16. 建议的后续工作

- 现场确认第四键短按/长按行为，必要时调整 400 ms 阈值。
- 接入 DS3231（0x68），验证掉电走时与 WiFi 对时写回。
- 在信道 1/6 的 AP 上复测 WiFi；若稳定，把 `wifipower` 固定到合适值。
- Android 通知/蓝牙对时：做伴生 App + 固件可写时间特性（工作量大，需单独立项）。
- 可选：把源码树直接纳入仓库（替代 zip），便于 CI 编译。
- 可选：GitHub Actions 自动构建 + 发布，避免手工复制镜像。

---

## 17. 关键文件索引

```
index.html                  安装页
app.js                      i18n、cfg、动态 manifest
styles.css                 样式
manifest.json               静态烧录清单
site.test.cjs               站点/配置测试
README.md                   项目说明
HANDOVER.md                 本文档
firmware/                   分区镜像（6.7.2 … 6.7.13）
downloads/                  源码 zip
```

---

## 18. 版本历史

完整逐版本改动见 [CHANGELOG.md](CHANGELOG.md)。

| 版本 | 主要内容 |
|---|---|
| 6.7.2 | 原始英文固件 + 网页安装器（VI/EN） |
| 6.7.3 | 简体中文 UI（12×12 字库），通知 UTF-8 |
| 6.7.4 | WiFi + SNTP 对时（串口配置） |
| 6.7.5 | 安装页生成 cfg 分区写入 WiFi |
| 6.7.6 | 连接失败扫描诊断、关闭 modem sleep（引入 abort 回归） |
| 6.7.7 | `wifi scan`、`wifipower` 调功率 |
| 6.7.8 | 修复 BLE 共存 modem sleep abort；对时崩溃保护 |
| 6.7.9 | 支持 SSD1315/SSD1306 0.96"（页面/串口选择） |
| 6.7.10 | OLED 地址自动探测 0x3C/0x3D、I2C 扫描、NACK 退避 |
| 6.7.11 | I2C 引脚自动回退（2/1）与 `i2c pins` |
| 6.7.12 | 安装页增加 SDA/SCL 输入（默认 0/1） |
| 6.7.13 | GPIO9 第四键“返回” |

---

## 19. 交接清单

- [x] 仓库与 Pages 地址
- [x] 当前硬件接线与引脚
- [x] 6.7.13 镜像、源码 zip、线上页面
- [x] 构建/发布/回滚流程
- [x] 串口命令与日志关键字
- [x] cfg 格式、分区表、NVS 键
- [ ] 现场确认第四键
- [ ] 接入 DS3231
- [ ] 稳定 WiFi 信道/功率复测

无服务端、无密钥；唯一需要的人工配置是 GitHub Pages（main / root）。
