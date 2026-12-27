'use strict';
/**
 * Bandirma 10.5 — 10.5 Oyunlari Kahraman Secici Arayuzu
 * 65 kahramanin portresi, adi, unvani ve sozuyle canli Turkce arama,
 * klavye + dokunmatik uyumlu onizleme ve varsayilana donus saglar.
 */
(function (global) {
  const esc = s =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  function trLower(s) {
    return String(s ?? '').toLocaleLowerCase('tr-TR');
  }

  function foldTr(s) {
    return trLower(s)
      .replace(/[ıi̇]/g, 'i')
      .replace(/ş/g, 's')
      .replace(/ğ/g, 'g')
      .replace(/ç/g, 'c')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u')
      .replace(/â/g, 'a')
      .replace(/î/g, 'i')
      .replace(/û/g, 'u')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function rosterList() {
    return global.KADRO && Array.isArray(global.KADRO.list) ? global.KADRO.list : [];
  }

  function heroByIdx(idx) {
    const list = rosterList();
    return Number.isInteger(idx) && idx >= 0 && idx < list.length ? list[idx] : null;
  }

  // Build search index lazily once KADRO is available
  let searchCache = null;
  function getSearchIndex() {
    const list = rosterList();
    if (searchCache && searchCache.length === list.length) return searchCache;
    searchCache = list.map(h => {
      const raw = [h.name, h.u, h.s, h.id].filter(Boolean).join(' ');
      return {
        h,
        tr: trLower(raw),
        fold: foldTr(raw),
      };
    });
    return searchCache;
  }

  let dlg = null;
  let els = null;
  let state = {
    current: -1,
    active: -1,
    roleName: '',
    onSelect: null,
    filtered: [],
  };
  let loginBinding = null;

  function ensureDialog() {
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.id = 'kadroDialog';
    dlg.className = 'kadro-dlg';
    dlg.setAttribute('aria-labelledby', 'kadroDlgTitle');
    dlg.innerHTML =
      '<div class="kadro-head">' +
        '<div class="kadro-title">' +
          '<span class="kadro-crest" aria-hidden="true">◆</span>' +
          '<div><h2 id="kadroDlgTitle">10.5 Oyunları Kahramanları</h2><small>Sınıfın ve yeteneklerin değişmez — dilediğin yüzü ve pelerin rengini seç</small></div>' +
        '</div>' +
        '<button type="button" class="kadro-close" id="kadroClose" aria-label="Pencereyi kapat">Kapat ×</button>' +
      '</div>' +
      '<div class="kadro-bar">' +
        '<div class="kadro-search-wrap">' +
          '<span class="kadro-search-ico" aria-hidden="true">⌕</span>' +
          '<input type="search" id="kadroSearch" class="kadro-search" autocomplete="off" spellcheck="false" placeholder="Kahraman adı, unvan veya söz ara…" aria-label="Kahraman ara">' +
          '<button type="button" id="kadroClear" class="kadro-clear" aria-label="Aramayı temizle" hidden>×</button>' +
        '</div>' +
        '<span class="kadro-count" id="kadroCount">65 kahraman</span>' +
        '<button type="button" class="kadro-reset-btn" id="kadroResetTop">Varsayılan sınıf</button>' +
      '</div>' +
      '<div class="kadro-body">' +
        '<div class="kadro-grid-wrap" id="kadroGridWrap">' +
          '<div class="kadro-grid" id="kadroGrid" role="listbox" aria-label="Kahraman listesi"></div>' +
        '</div>' +
        '<aside class="kadro-spot" id="kadroSpot" aria-live="polite"></aside>' +
      '</div>';
    document.body.appendChild(dlg);

    els = {
      close: dlg.querySelector('#kadroClose'),
      search: dlg.querySelector('#kadroSearch'),
      clear: dlg.querySelector('#kadroClear'),
      count: dlg.querySelector('#kadroCount'),
      resetTop: dlg.querySelector('#kadroResetTop'),
      gridWrap: dlg.querySelector('#kadroGridWrap'),
      grid: dlg.querySelector('#kadroGrid'),
      spot: dlg.querySelector('#kadroSpot'),
    };

    els.close.addEventListener('click', () => close());
    els.resetTop.addEventListener('click', () => confirmSelection(-1));

    // Close on backdrop click
    dlg.addEventListener('click', e => {
      if (e.target === dlg) close();
    });

    // Live Turkish search
    els.search.addEventListener('input', () => {
      els.clear.hidden = !els.search.value;
      renderGrid(false);
    });
    els.clear.addEventListener('click', () => {
      els.search.value = '';
      els.clear.hidden = true;
      renderGrid(false);
      els.search.focus();
    });

    // Grid single click -> highlight/preview; double click -> confirm immediately
    els.grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-kadro-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.kadroIdx);
      setActive(idx, false);
    });
    els.grid.addEventListener('dblclick', e => {
      const btn = e.target.closest('[data-kadro-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.kadroIdx);
      confirmSelection(idx);
    });

    // Spotlight confirm / restore buttons
    els.spot.addEventListener('click', e => {
      if (e.target.closest('[data-kadro-confirm]')) {
        confirmSelection(state.active);
      } else if (e.target.closest('[data-kadro-default]')) {
        confirmSelection(-1);
      }
    });

    // Keyboard navigation inside dialog
    dlg.addEventListener('keydown', e => {
      e.stopPropagation();
      const key = e.key;
      if (key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (key === 'Enter') {
        const tag = document.activeElement?.tagName;
        if (document.activeElement === els.close || document.activeElement === els.resetTop || document.activeElement === els.clear) {
          return;
        }
        if (tag === 'BUTTON' && document.activeElement.closest('.kadro-spot')) {
          return;
        }
        if (state.filtered.length) {
          e.preventDefault();
          confirmSelection(state.active);
        }
        return;
      }

      const inSearch = document.activeElement === els.search;
      if (key === 'ArrowDown' || key === 'ArrowUp' || (!inSearch && (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'Home' || key === 'End'))) {
        if (!state.filtered.length) return;
        e.preventDefault();
        moveSelection(key);
      }
    });

    return dlg;
  }

  function gridColumns() {
    const cards = els.grid.querySelectorAll('[data-kadro-idx]');
    if (cards.length < 2) return 1;
    const top0 = cards[0].offsetTop;
    let cols = 1;
    for (let i = 1; i < cards.length; i++) {
      if (Math.abs(cards[i].offsetTop - top0) > 4) break;
      cols++;
    }
    return Math.max(1, cols);
  }

  function moveSelection(key) {
    const arr = state.filtered;
    if (!arr.length) return;
    let pos = arr.indexOf(state.active);
    if (pos < 0) pos = 0;
    const cols = gridColumns();
    if (key === 'ArrowRight') pos = Math.min(arr.length - 1, pos + 1);
    else if (key === 'ArrowLeft') pos = Math.max(0, pos - 1);
    else if (key === 'ArrowDown') pos = Math.min(arr.length - 1, pos + cols);
    else if (key === 'ArrowUp') pos = Math.max(0, pos - cols);
    else if (key === 'Home') pos = 0;
    else if (key === 'End') pos = arr.length - 1;
    setActive(arr[pos], true);
  }

  function setActive(idx, scrollAndFocus) {
    state.active = idx;
    const prev = els.grid.querySelector('.kadro-item.is-active');
    if (prev) {
      prev.classList.remove('is-active');
      prev.setAttribute('aria-selected', 'false');
    }
    const next = els.grid.querySelector('[data-kadro-idx="' + idx + '"]');
    if (next) {
      next.classList.add('is-active');
      next.setAttribute('aria-selected', 'true');
      if (scrollAndFocus) {
        next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        next.focus({ preventScroll: true });
      }
    }
    renderSpotlight();
  }

  function renderSpotlight() {
    const h = heroByIdx(state.active);
    const roleLabel = state.roleName ? esc(state.roleName) : 'Sınıf';
    if (!h) {
      els.spot.style.setProperty('--hero-col', '#d2ac69');
      els.spot.innerHTML =
        '<div class="kadro-spot-top">' +
          '<div class="kadro-spot-frame"><div class="kadro-spot-inner">' +
            '<div class="kadro-item-default"><span>◆</span><small>Özgün Yüz</small></div>' +
          '</div></div>' +
          '<div class="kadro-spot-meta">' +
            '<div class="kadro-spot-badge"><span class="kadro-swatch"></span>' + roleLabel + ' · Varsayılan</div>' +
            '<h3 class="kadro-spot-name">Varsayılan Sınıf Yüzü</h3>' +
            '<blockquote class="kadro-spot-quote">«Bandırma 10.5’in özgün sınıf görünümü ve geleneksel pelerin renkleri korunur.»</blockquote>' +
            '<p class="kadro-spot-note">Dilediğin zaman C · Kahraman menüsünden 65 özel kahramandan birine geçebilirsin.</p>' +
          '</div>' +
        '</div>' +
        '<div class="kadro-spot-actions">' +
          '<button type="button" class="kadro-confirm" data-kadro-confirm>Varsayılan Yüzü Kullan</button>' +
        '</div>';
      return;
    }

    const col = h.col || '#d2ac69';
    els.spot.style.setProperty('--hero-col', col);
    const picHtml = h.p
      ? '<img src="' + esc(h.p) + '" alt="' + esc(h.name) + '">'
      : '<div class="kadro-item-default"><span>✦</span><small>' + esc(h.name) + '</small></div>';
    const epithet = h.u ? esc(h.u) : '10.5 Oyunları Kahramanı';
    const quote = h.s ? '«' + esc(h.s) + '»' : '«Kapıdağ’ın efsane kadrosundan seçkin bir yolcu.»';

    els.spot.innerHTML =
      '<div class="kadro-spot-top">' +
        '<div class="kadro-spot-frame"><div class="kadro-spot-inner">' + picHtml + '</div></div>' +
        '<div class="kadro-spot-meta">' +
          '<div class="kadro-spot-badge"><span class="kadro-swatch"></span>' + epithet + '</div>' +
          '<h3 class="kadro-spot-name">' + esc(h.name) + '</h3>' +
          '<blockquote class="kadro-spot-quote">' + quote + '</blockquote>' +
          '<p class="kadro-spot-note">Pelerin ve kumaş dokusu bu kahramanın rengini taşır; ' + roleLabel + ' becerilerin ve ekipmanların korunur.</p>' +
        '</div>' +
      '</div>' +
      '<div class="kadro-spot-actions">' +
        '<button type="button" class="kadro-confirm" data-kadro-confirm>Bu Kahramanı Seç</button>' +
        (state.current >= 0 ? '<button type="button" class="kadro-secondary" data-kadro-default>Varsayılana Dön</button>' : '') +
      '</div>';
  }

  function renderGrid(scrollActive) {
    const index = getSearchIndex();
    const total = index.length;
    if (!total) {
      els.count.textContent = '0 kahraman';
      els.grid.innerHTML = '<div class="kadro-empty">Kahraman paketi (assets/kadro.js) henüz yüklenmedi.</div>';
      state.filtered = [];
      renderSpotlight();
      return;
    }

    const rawQ = els.search.value.trim();
    const qTr = trLower(rawQ);
    const qFold = foldTr(rawQ);
    const tokens = qFold ? qFold.split(' ').filter(Boolean) : [];

    const includeDefault =
      !tokens.length ||
      tokens.every(t =>
        'varsayilan sinif ozgun klasik orijinal default'.includes(t) ||
        foldTr(state.roleName).includes(t)
      );

    const matched = [];
    for (let i = 0; i < index.length; i++) {
      const entry = index[i];
      if (!tokens.length || entry.tr.includes(qTr) || tokens.every(t => entry.fold.includes(t))) {
        matched.push(entry.h);
      }
    }

    const visibleIds = [];
    if (includeDefault) visibleIds.push(-1);
    for (let i = 0; i < matched.length; i++) visibleIds.push(matched[i].i);
    state.filtered = visibleIds;

    if (!visibleIds.includes(state.active)) {
      state.active = visibleIds.length ? visibleIds[0] : -1;
    }

    els.count.textContent = tokens.length
      ? matched.length + ' / ' + total + ' eşleşme'
      : total + ' kahraman';

    if (!visibleIds.length) {
      els.grid.innerHTML = '<div class="kadro-empty">«' + esc(rawQ) + '» için eşleşen kahraman bulunamadı.</div>';
      renderSpotlight();
      return;
    }

    let html = '';
    if (includeDefault) {
      const isAct = state.active === -1;
      const isCur = state.current === -1;
      html +=
        '<button type="button" role="option" class="kadro-item' +
        (isAct ? ' is-active' : '') + (isCur ? ' is-current' : '') +
        '" aria-selected="' + (isAct ? 'true' : 'false') +
        '" data-kadro-idx="-1" style="--hero-col:#d2ac69">' +
          '<div class="kadro-item-pic">' +
            '<div class="kadro-item-default"><span>◆</span><small>' + esc(state.roleName || 'Sınıf') + '</small></div>' +
            '<span class="kadro-item-bar"></span>' +
          '</div>' +
          '<span class="kadro-item-name">Varsayılan</span>' +
        '</button>';
    }

    for (let i = 0; i < matched.length; i++) {
      const h = matched[i];
      const isAct = state.active === h.i;
      const isCur = state.current === h.i;
      const col = esc(h.col || '#d2ac69');
      html +=
        '<button type="button" role="option" class="kadro-item' +
        (isAct ? ' is-active' : '') + (isCur ? ' is-current' : '') +
        '" aria-selected="' + (isAct ? 'true' : 'false') +
        '" data-kadro-idx="' + h.i + '" style="--hero-col:' + col + '" title="' + esc(h.name + (h.u ? ' — ' + h.u : '')) + '">' +
          '<div class="kadro-item-pic">' +
            (h.p ? '<img src="' + esc(h.p) + '" alt="' + esc(h.name) + '" loading="lazy" decoding="async">' : '<div class="kadro-item-default"><span>✦</span></div>') +
            '<span class="kadro-item-bar"></span>' +
          '</div>' +
          '<span class="kadro-item-name">' + esc(h.name) + '</span>' +
        '</button>';
    }

    els.grid.innerHTML = html;
    renderSpotlight();

    if (scrollActive) {
      const el = els.grid.querySelector('.kadro-item.is-active');
      if (el) el.scrollIntoView({ block: 'center', inline: 'nearest' });
    }
  }

  function confirmSelection(idx) {
    const valid = idx === -1 || Boolean(heroByIdx(idx));
    const chosen = valid ? idx : -1;
    const cb = state.onSelect;
    close();
    if (typeof cb === 'function') cb(chosen);
  }

  function open(opts = {}) {
    ensureDialog();
    const cur = Number.isInteger(opts.current) && heroByIdx(opts.current) ? opts.current : -1;
    state.current = cur;
    state.active = cur;
    state.roleName = opts.roleName || '';
    state.onSelect = typeof opts.onSelect === 'function' ? opts.onSelect : null;

    els.search.value = '';
    els.clear.hidden = true;
    renderGrid(false);

    if (!dlg.open) dlg.showModal();
    requestAnimationFrame(() => {
      const actEl = els.grid.querySelector('.kadro-item.is-active');
      if (actEl) actEl.scrollIntoView({ block: 'center', inline: 'nearest' });
      if (!matchMedia('(pointer:coarse)').matches) {
        els.search.focus({ preventScroll: true });
      }
    });
  }

  function close() {
    if (dlg && dlg.open) dlg.close();
  }

  function isOpen() {
    return Boolean(dlg && dlg.open);
  }

  function ensureLoginButton() {
    const enter = document.getElementById('enter');
    if (!enter) return null;
    let btn = document.getElementById('pickHero');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'pickHero';
      btn.className = 'kadro-pick';
      btn.innerHTML =
        '<span class="kadro-thumb" aria-hidden="true">◆</span>' +
        '<span class="kadro-pick-txt"><small>10.5 OYUNLARI GÖRÜNÜMÜ</small><strong id="pickHeroName">Varsayılan Sınıf Yüzü</strong></span>' +
        '<span class="kadro-pick-act">Seç</span>';
      const nameInput = document.getElementById('name');
      if (nameInput && nameInput.parentNode === enter) {
        enter.insertBefore(btn, nameInput);
      } else {
        enter.prepend(btn);
      }
    }
    return btn;
  }

  function syncLogin() {
    if (!loginBinding) return;
    const btn = ensureLoginButton();
    if (!btn) return;
    const idx = loginBinding.get();
    const roleName = typeof loginBinding.role === 'function' ? loginBinding.role() : '';
    const h = heroByIdx(idx);
    const thumb = btn.querySelector('.kadro-thumb');
    const nameEl = btn.querySelector('#pickHeroName');
    const actEl = btn.querySelector('.kadro-pick-act');
    if (h) {
      btn.style.setProperty('--hero-col', h.col || '#d2ac69');
      if (thumb) {
        thumb.innerHTML = h.p ? '<img src="' + esc(h.p) + '" alt="">' : '✦';
      }
      if (nameEl) nameEl.textContent = h.name;
      if (actEl) actEl.textContent = 'Değiştir';
    } else {
      btn.style.setProperty('--hero-col', '#c99f58');
      if (thumb) thumb.textContent = '◆';
      if (nameEl) nameEl.textContent = roleName ? roleName + ' · Varsayılan' : 'Varsayılan Sınıf Yüzü';
      if (actEl) actEl.textContent = '65 Kahraman';
    }
  }

  function bindLogin(opts) {
    loginBinding = opts;
    const btn = ensureLoginButton();
    if (!btn) return;
    if (!btn.dataset.kadroBound) {
      btn.dataset.kadroBound = '1';
      btn.addEventListener('click', () => {
        if (!loginBinding) return;
        open({
          current: loginBinding.get(),
          roleName: typeof loginBinding.role === 'function' ? loginBinding.role() : '',
          onSelect(idx) {
            loginBinding.set(idx);
            syncLogin();
          },
        });
      });
      const heroesEl = document.getElementById('heroes');
      if (heroesEl) {
        heroesEl.addEventListener('click', () => requestAnimationFrame(syncLogin));
      }
    }
    syncLogin();
  }

  function panelBlock(heroIdx, roleName, btnFn, onPick) {
    const h = heroByIdx(heroIdx);
    const col = h?.col || '#d2ac69';
    const pic = h && h.p
      ? '<img src="' + esc(h.p) + '" alt="' + esc(h.name) + '">'
      : (h ? '✦' : '◆');
    const title = h ? esc(h.name) : esc((roleName || 'Sınıf') + ' · Varsayılan Yüz');
    const sub = h ? esc(h.u || '10.5 Oyunları Kahramanı') : '65 özel 10.5 Oyunları kahramanından dilediğini seçebilirsin.';
    const pickBtn = btnFn(
      h ? '10.5 Kahramanı Değiştir' : '10.5 Kahramanı Seç (65)',
      () => open({ current: h ? h.i : -1, roleName, onSelect: onPick })
    );
    const resetBtn = h
      ? btnFn('Varsayılana Dön', () => onPick(-1))
      : '';
    return (
      '<div class="kadro-card" style="--hero-col:' + esc(col) + '">' +
        '<div class="kadro-card-pic" aria-hidden="true">' + pic + '</div>' +
        '<div class="kadro-card-info">' +
          '<small>10.5 OYUNLARI GÖRÜNÜMÜ</small>' +
          '<strong>' + title + '</strong>' +
          '<span>' + sub + '</span>' +
        '</div>' +
        '<div class="kadro-card-btns">' + pickBtn + resetBtn + '</div>' +
      '</div>'
    );
  }

  global.KadroUI = {
    open,
    close,
    isOpen,
    bindLogin,
    syncLogin,
    panelBlock,
    heroName: idx => heroByIdx(idx)?.name || '',
  };
})(typeof window !== 'undefined' ? window : globalThis);
