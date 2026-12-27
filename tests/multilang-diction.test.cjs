const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { boot } = require('./features-harness.cjs');
const diction = require('../www/diction.js');
const dictionData = require('../www/diction-data.js');

const www = path.join(__dirname, '..', 'www');

test('German, Spanish, and Turkish (for foreigners) boot cleanly with full units, speaking, writing, vocab, phon, and quizzes', () => {
  for (const lang of ['de', 'es', 'tr']) {
    const { ctx, features, document } = boot(lang);
    assert.equal(features.SPK.lang, lang);
    assert.ok(features.U.length >= 8, `${lang} should have >= 8 grammar units`);
    assert.ok(features.S.length >= 20, `${lang} should have >= 20 speaking prompts (including Pre-A1)`);
    assert.ok(features.W.length >= 5, `${lang} should have >= 5 writing prompts`);
    assert.ok(features.V.length >= 5, `${lang} should have >= 5 vocab levels`);
    assert.ok(features.LU.length >= 4, `${lang} should have ling/lit/exam units`);

    ctx.location.hash = '#learn';
    features.route();
    const learnHtml = document.getElementById('app').innerHTML;
    assert.match(learnHtml, /#diction/, `${lang} #learn should include Diction link`);

    const firstTopic = features.U[0].topics[0];
    ctx.location.hash = '#t-' + firstTopic.id;
    features.route();
    assert.match(document.getElementById('app').innerHTML, new RegExp(firstTopic.title.slice(0, 10).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

    features.startQuiz(firstTopic.id);
    const q = features.getQuiz();
    assert.ok(q && q.pool && q.pool.length > 0, `${lang} quiz should start for first topic`);
  }
});

test('Turkish for foreigners explanations are written in English', () => {
  const { features } = boot('tr');
  const firstRule = features.U[0].topics[0].rules[0];
  assert.match(firstRule, /Turkish uses a <b>29-letter Latin alphabet<\/b>/);
  assert.equal(features.V[0].sets[0].w[0][0], 'merhaba');
  assert.equal(features.V[0].sets[0].w[0][1], 'hello');
});

test('Diction module covers all 5 languages with in-app lessons, tongue twisters, quizzes, and YouTube link parsing', () => {
  for (const lang of ['en', 'it', 'de', 'es', 'tr']) {
    const pack = dictionData[lang];
    assert.ok(pack, `Diction pack missing for ${lang}`);
    assert.ok(pack.lessons.length >= 5, `${lang} should have >= 5 diction lessons`);
    assert.ok(pack.youtube.length >= 3, `${lang} should have curated YouTube resources`);
    for (const l of pack.lessons) {
      assert.ok(l.steps.length >= 1 && l.drills.length >= 1 && l.twisters.length >= 1);
    }
  }

  assert.equal(diction.parseYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('https://youtu.be/dQw4w9WgXcQ?t=10'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(diction.parseYouTubeId('https://example.com/not-youtube'), null);

  const { ctx, features, document } = boot('en');
  ctx.location.hash = '#diction';
  features.route();
  assert.match(document.getElementById('app').innerHTML, /English Diction/);
  assert.match(document.getElementById('app').innerHTML, /data-dict-yt-form/);

  ctx.location.hash = '#diction-lesson-tr-breath?yt=dQw4w9WgXcQ';
  features.route();
  const lessonHtml = document.getElementById('app').innerHTML;
  assert.match(lessonHtml, /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/);
  assert.match(lessonHtml, /Breathing, Posture/);
});

test('New language data files and Diction scripts are wired in index.html and cached in sw.js', () => {
  const html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(www, 'sw.js'), 'utf8');
  assert.match(html, /diction-data\.js/);
  assert.match(html, /diction\.js/);
  assert.match(html, /\["en","it","de","es","tr"\]/);
  for (const f of ['data-de.js', 'data-es.js', 'data-tr.js', 'diction-data.js', 'diction.js']) {
    assert.ok(sw.includes("'" + f + "'"), `${f} should be cached in sw.js`);
    assert.ok(fs.existsSync(path.join(www, f)), `${f} should exist in www/`);
  }
});
