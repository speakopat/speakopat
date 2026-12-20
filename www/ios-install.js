(() => {
 if (window.Capacitor?.isNativePlatform?.()) return;
 const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
 const standalone = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
 const safari = /Safari/i.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(navigator.userAgent);
 let dialog;
 function openGuide() {
  if (!dialog) {
   dialog = document.createElement('dialog');
   dialog.className = 'install-guide';
   dialog.setAttribute('aria-labelledby','install-guide-title');
   dialog.innerHTML = '<h2 id="install-guide-title">iPhone ve iPad’e ekle</h2><div data-install-content></div><button type="button" class="btn" data-install-close>Kapat</button>';
   document.body.appendChild(dialog);
   dialog.querySelector('[data-install-close]').onclick = () => dialog.close();
   dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  }
  dialog.querySelector('[data-install-content]').innerHTML = standalone()
   ? '<p>Speakopat şu anda ana ekran uygulaması olarak açık.</p>'
   : (apple && !safari ? '<p>Bu sayfayı Safari’de açın.</p>' : '<p>Safari’de Speakopat’ı açın.</p>') +
     '<ol><li>Safari’nin Paylaş düğmesine (kare içinden yukarı ok) dokunun.</li><li>Menüde “Ana Ekrana Ekle” seçeneğini bulun.</li><li>“Ekle”ye dokunun. Speakopat simgesi ana ekranınızda görünür.</li></ol><p>Gerekirse uygulamayı açınca tekrar giriş yapın.</p>';
  if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open','');
 }
 const footer = document.querySelector('.social-footer');
 if (!footer) return;
 const b = document.createElement('button');
 b.type='button';b.className='install-guide-button';b.textContent='iPhone / iPad’e ekle';b.onclick=openGuide;
 footer.querySelector('.social-links').appendChild(b);
})();