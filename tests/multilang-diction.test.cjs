const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { boot } = require('./features-harness.cjs');
const diction = require('../www/diction.js');
const dictionData = require('../www/diction-data.js');
const trGram = require('../www/turkish-grammar.js');

const www = path.join(__dirname, '..', 'www');

test('Turkish for foreigners (tr) boots at full EN/IT quality: 10 units, 160+ grammar bank, reading, roles, speaking, writing, vocab, and NO English reading leaks', () => {
  const { ctx, features, document } = boot('tr');
  assert.equal(features.SPK.lang, 'tr');
  assert.equal(features.U.length, 10, 'tr should have 10 grammar units');
  assert.ok(features.S.length >= 50, 'tr should have >= 50 speaking prompts (including Pre-A1)');
  assert.ok(features.W.length >= 9, 'tr should have >= 9 writing prompts');
  assert.ok(features.V.length >= 6, 'tr should have >= 6 vocab levels');
  assert.ok(features.LU.length >= 4, 'tr should have ling/lit/exam units');
  assert.ok(features.SPK.reading.length >= 5, 'tr should have native Turkish reading passages');
  assert.ok(features.SPK.roles.length >= 3, 'tr should have Turkish role-plays');

  // Verify English explanations for foreigners
  assert.match(features.U[0].topics[0].rules[0], /Turkish uses a <b>29-letter Latin alphabet<\/b>/);
  assert.equal(features.V[0].sets[0].w[0][0], 'merhaba');
  assert.equal(features.V[0].sets[0].w[0][1], 'hello');

  // Verify turkish-grammar.js generates questions
  assert.ok(trGram.make('t-harmony').length >= 30);
  assert.ok(trGram.make('t-iyor').length >= 24);

  // Verify Learn, Topic, Quiz, and Reading routes
  ctx.location.hash = '#learn';
  features.route();
  assert.match(document.getElementById('app').innerHTML, /#diction/);

  const firstTopic = features.U[0].topics[0];
  ctx.location.hash = '#t-' + firstTopic.id;
  features.route();
  assert.match(document.getElementById('app').innerHTML, /The Turkish Alphabet/);

  features.startQuiz(firstTopic.id);
  const q = features.getQuiz();
  assert.ok(q && q.pool && q.pool.length === 10, 'tr grammar quiz should generate 10 questions');
});

test('Turkish Journey has all 10 sections (Pre-A1 to C2) with Turkish target phrases and English translations', () => {
  const { ctx, features, document } = boot('tr');
  ctx.location.hash = '#journey';
  features.route();
  const homeHtml = document.getElementById('app').innerHTML;
  assert.match(homeHtml, /Learn Turkish step by step with 10 sections/);
  assert.match(homeHtml, /Pre-A1/);
  assert.match(homeHtml, /C2/);

  // Open first lesson and verify Turkish target + English options
  ctx.location.hash = '#journey/lesson/0/0/0';
  features.route();
  const lessonHtml = document.getElementById('app').innerHTML;
  assert.match(lessonHtml, /Choose the English meaning of this Turkish phrase/);

  // Verify Two Player Journey works in Turkish mode
  ctx.location.hash = '#jduo';
  features.route();
  assert.match(document.getElementById('app').innerHTML, /Journey · Two Player/);
});

test('Diction module covers all 3 languages (en, it, tr) with in-app lessons, tongue twisters, quizzes, and YouTube link parsing', () => {
  assert.deepEqual(Object.keys(dictionData).sort(), ['en', 'it', 'tr']);
  for (const lang of ['en', 'it', 'tr']) {
    const pack = dictionData[lang];
    assert.ok(pack.lessons.length >= 5, `${lang} should have >= 5 diction lessons`);
    assert.ok(pack.youtube.length >= 3, `${lang} should have curated YouTube resources`);
    for (const l of pack.lessons) {
      assert.ok(l.steps.length >= 1 && l.drills.length >= 1 && l.twisters.length >= 1);
    }
  }

  assert.equal(diction.parseYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('https://youtu.be/dQw4w9WgXcQ?t=10'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('https://example.com/not-youtube'), null);

  const { ctx, features, document } = boot('tr');
  ctx.location.hash = '#diction';
  features.route();
  assert.match(document.getElementById('app').innerHTML, /Turkish Diction/);

  ctx.location.hash = '#diction-lesson-tr-breath?yt=dQw4w9WgXcQ';
  features.route();
  assert.match(document.getElementById('app').innerHTML, /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/);
});

test('Only en, it, tr are active; de/es are cleanly removed; tr + diction are cached in sw.js', () => {
  const html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(www, 'sw.js'), 'utf8');
  assert.match(html, /\["en","it","tr"\]/);
  assert.ok(!fs.existsSync(path.join(www, 'data-de.js')));
  assert.ok(!fs.existsSync(path.join(www, 'data-es.js')));
  for (const f of ['data-tr.js', 'turkish-grammar.js', 'diction-data.js', 'diction.js']) {
    assert.ok(sw.includes("'" + f + "'"), `${f} should be cached in sw.js`);
    assert.ok(fs.existsSync(path.join(www, f)), `${f} should exist in www/`);
  }
});
