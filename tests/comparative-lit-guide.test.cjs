const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const www = path.join(__dirname, '..', 'www');
const read = f => fs.readFileSync(path.join(www, f), 'utf8');
const words = s => (s.match(/[\p{L}\p{N}’'-]+/gu) || []).length;

globalThis.document = { addEventListener() {}, getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } };
require(path.join(www, 'comparative-lit-data.js'));
require(path.join(www, 'comparative-lit-ui.js'));
const D = globalThis.SPKCOMPLIT_DATA;
const UI = globalThis.SPKCOMPLIT;

const LONG = ['tempest', 'memory-trauma', 'autonomy-camus-ishiguro'];
const guide = id => read(`comparative-lit-guide/${id}.md`);
const pages = [...D.MODULES.map(m => m.id), 'essays', 'kit'];

// Chat-export leftovers and private remarks must not reach the public site.
const FORBIDDEN = [/ChatGPT/i, /Claude(?! Simon)/, /gönderdiğin(?![\p{L}])/iu, /senin PDF/i, /PDF \d+/, /^## You$/m, /Powered by/i, /\bskill\b/i, /ek dosya/i, /�/];

for (const id of pages) {
  test(`guide ${id}: exists, structured, clean`, () => {
    const md = guide(id);
    assert.match(md, /^## /m, 'needs ## sections');
    for (const re of FORBIDDEN) assert.doesNotMatch(md, re, `${id} contains ${re}`);
    assert.doesNotMatch(md, /^> (## |\| )/m, 'export quoting not stripped');
  });
}

test('module guides are long enough', () => {
  for (const m of D.MODULES) {
    const min = LONG.includes(m.id) ? 4500 : 1800;
    assert.ok(words(guide(m.id)) >= min, `${m.id}: ${words(guide(m.id))} < ${min}`);
  }
});

test('module guides mix Turkish explanation, English exam text, tables and a model essay', () => {
  for (const m of D.MODULES) {
    const md = guide(m.id);
    assert.match(md, /[ğşıİ]/, `${m.id}: Turkish explanation`);
    assert.match(md, /^\|.+\|\s*$/m, `${m.id}: table`);
    assert.match(md, /^> /m, `${m.id}: quote / exam sentence`);
    if (m.id !== 'intro-bassnett') assert.match(md, /\*\*Model essay\*\*/, `${m.id}: model essay`);
  }
});

test('essays page holds full comparative essays', () => {
  const md = guide('essays');
  assert.ok((md.match(/QUESTIONS? \d+/g) || []).length >= 8);
  const full = md.split(/\*\*Model essay\*\*/).slice(1).map(s => s.split(/^## /m)[0]);
  assert.ok(full.length >= 10, `full essays: ${full.length}`);
  assert.ok(full.filter(s => words(s) >= 350).length >= 8, 'at least 8 essays of 350+ words');
  for (const k of ['Tempest', 'Beloved', 'Stranger', 'Remains of the Day', 'Metamorphos', 'Faust', 'Beowulf', 'Kipling', 'Wordsworth'])
    assert.ok(md.includes(k), `essays miss ${k}`);
  assert.ok(words(md) >= 9000, String(words(md)));
});

test('markdown renderer: headings, tables, quotes, lists, code, escaping', () => {
  const h = UI.markdown('## A <b>\n\ntext **bold** *it*\n\n| x | y |\n|---|---|\n| 1 | 2 |\n\n> quote\n\n- one\n- two\n\n1. first\n\n```\na → <b>\n```\n\n---\n<img src=x onerror=alert(1)>');
  assert.match(h, /<h2[^>]*>A &lt;b&gt;<\/h2>/);
  assert.match(h, /<strong>bold<\/strong>/);
  assert.match(h, /<em>it<\/em>/);
  assert.match(h, /<table[\s\S]*<th>x<\/th>[\s\S]*<td>2<\/td>/);
  assert.match(h, /<blockquote>/);
  assert.match(h, /<ul>\s*<li>one<\/li>/);
  assert.match(h, /<ol>\s*<li>first<\/li>/);
  assert.match(h, /<pre>[\s\S]*&lt;b&gt;[\s\S]*<\/pre>/);
  assert.match(h, /<hr\s*\/?>/);
  assert.doesNotMatch(h, /<img/);
});

test('views point at the guide files', () => {
  for (const m of D.MODULES) assert.ok(UI.view(`comparative-lit/module/${m.id}`).includes(`data-cl-guide="${m.id}"`), m.id);
  assert.ok(UI.view('comparative-lit/essays').includes('data-cl-guide="essays"'));
  assert.ok(UI.view('comparative-lit/kit').includes('data-cl-guide="kit"'));
});

test('service worker caches every guide and has a new version', () => {
  const sw = read('sw.js');
  for (const id of pages) assert.ok(sw.includes(`comparative-lit-guide/${id}.md`), id);
  assert.ok(Number(sw.match(/speakopat-v(\d+)/)[1]) > 157);
});
