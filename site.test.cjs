const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chinese, vietnamese, english, languages, chooseLanguage} = require('./app.js');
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
for (const asset of ['app.js?v=6.7.2-zh','styles.css?v=6.7.2-zh','manifest.json?v=6.7.2-zh']) assert.ok(html.includes(asset), `Missing cache version: ${asset}`);
assert.ok(html.indexOf('class="source-download"') > html.indexOf('</esp-web-install-button>'));
const manifest = JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
assert.equal(manifest.version,'6.7.2');
// ESP Web Tools false skips the prompt by erasing; true presents an unchecked checkbox.
assert.equal(manifest.new_install_prompt_erase,true);
for (const part of manifest.builds[0].parts) {
  const size=fs.statSync(path.join(root,part.path)).size;
  const start=Math.floor(part.offset/4096)*4096, end=Math.ceil((part.offset+size)/4096)*4096;
  assert.ok(end<=0x9000 || start>=0xe000, `Touches NVS sectors: ${part.path}`);
}
for (const [,href] of html.matchAll(/href="(downloads\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root,href)));
console.log('PASS: Chinese default, zh/en/vi coverage and fallback, compact download, firmware paths, NVS-safe sectors, erase prompt');
