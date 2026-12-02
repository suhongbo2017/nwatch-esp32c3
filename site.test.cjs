const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chinese, vietnamese, english, languages, chooseLanguage, wifiCfgBytes, buildInstallManifest, crc32, SITE_VERSION, WIFI_CFG_OFFSET} = require('./app.js');
const root = __dirname;
// Chinese is the default regardless of time zone or missing storage; a stored choice always wins.
assert.equal(chooseLanguage(), 'zh');
assert.equal(chooseLanguage(undefined), 'zh');
assert.equal(chooseLanguage(''), 'zh');
for (const lang of languages) assert.equal(chooseLanguage(lang), lang);
assert.equal(chooseLanguage('invalid'), 'zh');
assert.equal(chooseLanguage(null), 'zh');
assert.equal(chooseLanguage('en-US'), 'zh');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.ok(html.includes('<html lang="zh-CN">'), 'Chinese document language');
const keys = new Set([...html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)].map(([,key]) => key));
const dicts = {chinese, vietnamese, english};
for (const [name, dict] of Object.entries(dicts)) {
  for (const key of keys) assert.ok(dict[key], `Missing ${name}: ${key}`);
  for (const key of Object.keys(dict)) assert.ok(key in dicts.chinese, `Extra ${name} key: ${key}`);
  assert.equal(Object.keys(dict).length, Object.keys(chinese).length, `${name} key count`);
}
// No-JS fallback: markup for plain-text keys must match the Chinese dictionary.
for (const [key, value] of Object.entries(chinese)) {
  if (value.includes('<')) continue;
  const match = html.match(new RegExp(`data-i18n="${key}"[^>]*>([^<]*)<`));
  if (match) assert.equal(match[1], value, `Fallback text differs: ${key}`);
}
assert.equal((html.match(/download data-i18n="sourceDownload"/g)||[]).length,1);
assert.ok(!html.includes('id="source"'));
for (const asset of ['app.js?v=6.7.14','styles.css?v=6.7.14','manifest.json?v=6.7.14']) assert.ok(html.includes(asset), `Missing cache version: ${asset}`);
assert.ok(html.indexOf('class="source-download"') > html.indexOf('</esp-web-install-button>'));
assert.ok(html.includes('id="wifi-form"') && html.includes('id="wifi-ssid"'), 'WiFi form missing');
// WiFi config written through the installer: 4 KB cfg partition at 0x290000.
assert.equal(SITE_VERSION,'6.7.14');
const cfg = wifiCfgBytes('Test','password8',8);
assert.ok(cfg instanceof Uint8Array && cfg.length===4096);
assert.deepEqual([...cfg.slice(0,4)],[0x4E,0x57,0x43,0x46]);
assert.equal(cfg[4],1); assert.equal(cfg[5],4); assert.equal(cfg[6],9);
assert.equal(cfg[7],255);
assert.equal(cfg[8]|(cfg[9]<<8),480);
assert.equal(cfg[10],0);
assert.equal(cfg[11],1);
assert.equal(Buffer.from(cfg.slice(12,16)).toString(),'Test');
assert.equal(Buffer.from(cfg.slice(44,53)).toString(),'password8');
const crc=cfg[108]|(cfg[109]<<8)|(cfg[110]<<16)|(cfg[111]<<24);
assert.equal(crc>>>0, crc32(cfg.subarray(0,108)));
assert.equal(wifiCfgBytes('', 'password8', 8), null);
assert.equal(wifiCfgBytes('中'.repeat(11), '', 8), null);
assert.equal(wifiCfgBytes('nw', 'short', 8), null);
assert.equal(wifiCfgBytes('nw', '', -13), null);
assert.equal(wifiCfgBytes('nw', '', 14.5), null);
const oledOnly = wifiCfgBytes('', '', 8, 1);
assert.ok(oledOnly && oledOnly.length === 4096 && oledOnly[5] === 0 && oledOnly[6] === 0 && oledOnly[7] === 1);
assert.equal(wifiCfgBytes('', '', 8, 255), null);
assert.equal(wifiCfgBytes('nw', 'password8', 8, 0).at(7), 0);
const pinsOnly = wifiCfgBytes('', '', 8, 255, 2, 1);
assert.ok(pinsOnly && pinsOnly[5] === 0 && pinsOnly[7] === 255 && pinsOnly[10] === 2 && pinsOnly[11] === 1);
assert.equal(wifiCfgBytes('', '', 8, 255, 22, 1), null);
assert.equal(wifiCfgBytes('', '', 8, 255, 2, -1), null);
const wifiManifest = buildInstallManifest('blob:wifi');
assert.equal(wifiManifest.version,'6.7.14');
assert.equal(wifiManifest.builds[0].parts.length,5);
assert.equal(wifiManifest.builds[0].parts[4].offset,WIFI_CFG_OFFSET);
assert.ok(wifiManifest.builds[0].parts[4].path.startsWith('blob:'));
assert.equal(buildInstallManifest().builds[0].parts.length,4);
const manifest = JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
assert.equal(manifest.version,'6.7.14');
// ESP Web Tools false skips the prompt by erasing; true presents an unchecked checkbox.
assert.equal(manifest.new_install_prompt_erase,true);
for (const part of manifest.builds[0].parts) {
  const size=fs.statSync(path.join(root,part.path)).size;
  const start=Math.floor(part.offset/4096)*4096, end=Math.ceil((part.offset+size)/4096)*4096;
  assert.ok(end<=0x9000 || start>=0xe000, `Touches NVS sectors: ${part.path}`);
}
for (const [,href] of html.matchAll(/href="(downloads\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root,href)));
console.log('PASS: Chinese default, zh/en/vi coverage and fallback, WiFi cfg partition, compact download, firmware paths, NVS-safe sectors, erase prompt');
