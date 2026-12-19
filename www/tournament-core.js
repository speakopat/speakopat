(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.SPKTOURNEY = api;
})(typeof window !== 'undefined' ? window : null, function() {
  'use strict';
  function advance(rounds) {
    if (!Array.isArray(rounds) || !rounds.length) return false;
    rounds.forEach(function(round, ri) {
      round.forEach(function(m, mi) {
        let left, right;
        if (ri === 0) {
          left = { empty: !m.a, winner: m.a || null };
          right = { empty: !m.b, winner: m.b || null };
        } else {
          const prev = rounds[ri - 1];
          left = prev[mi * 2] || { empty: true };
          right = prev[mi * 2 + 1] || { empty: true };
          left = { empty: !!left.empty, winner: left.w || null };
          right = { empty: !!right.empty, winner: right.w || null };
          m.a = left.winner || null;
          m.b = right.winner || null;
        }
        m.empty = !!(left.empty && right.empty);
        const byeWinner = left.empty ? right.winner : right.empty ? left.winner : null;
        if (m.empty) { m.w = null; m.bye = false; return; }
        if (byeWinner) { m.w = byeWinner; m.bye = true; return; }
        m.bye = false;
        if (!m.a || !m.b || (m.w !== m.a && m.w !== m.b)) {
          m.w = null;
          delete m.sc;
        }
      });
    });
    const last = rounds[rounds.length - 1];
    return !!(last[0] && last[0].w);
  }
  function build(names) {
    let size = 1;
    while (size < names.length) size *= 2;
    const first = [];
    for (let i = 0; i < size; i += 2) first.push({a: names[i] || null, b: names[i + 1] || null, w: null});
    const rounds = [first];
    for (let n = first.length; n > 1; n /= 2) {
      rounds.push(Array.from({length: n / 2}, function() { return {a: null, b: null, w: null}; }));
    }
    advance(rounds);
    return rounds;
  }
  function complete(rounds, ri, mi, winner, scores) {
    const m = rounds && rounds[ri] && rounds[ri][mi];
    if (!m || m.w || !m.a || !m.b || (winner !== m.a && winner !== m.b)) return false;
    m.w = winner;
    if (scores) m.sc = scores.slice();
    advance(rounds);
    return true;
  }
  return {advance: advance, build: build, complete: complete};
});
