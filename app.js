/* ------------------------------------------------------------------
   basakmehlepci.com
   1. dil değiştirici
   2. iş dizini — satır seçilir, panel değişir, önizleme geçiş yapar
   3. görünüme girince yumuşak açılma
   Bağımlılık yok.
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================ 1. DİL ============================ */
  /* Adresteki dil her seyi yener: ?lang=en veya #lang=en. Paylasilan bir
     baglanti, karsi tarafin tarayici dilinden ve kayitli tercihinden
     bagimsiz olarak istenen dilde acilsin diye. */
  function urlLang() {
    var m = (location.search + location.hash).toLowerCase()
      .match(/[?&#]lang=(en|tr)(?![a-z])/);
    return m ? m[1] : null;
  }

  function readLang() {
    var u = urlLang();
    if (u) return u;
    try {
      var v = localStorage.getItem('bm-lang');
      if (v === 'en' || v === 'tr') return v;
    } catch (e) { /* gizli sekme */ }
    return (navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  }

  function setLang(lang) {
    root.classList.remove('lang-en', 'lang-tr');
    root.classList.add('lang-' + lang);
    root.setAttribute('lang', lang);
    var b = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < b.length; i++) {
      b[i].setAttribute('aria-pressed',
        b[i].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    }
    try { localStorage.setItem('bm-lang', lang); } catch (e) { /* yoksay */ }
  }

  setLang(readLang());
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-set-lang]');
    if (t) setLang(t.getAttribute('data-set-lang'));
  });

  /* ================= 2. GÖRÜNÜME GİRİNCE AÇILMA ==================== */
  function revealAll() {
    var r = document.querySelectorAll('.reveal');
    for (var i = 0; i < r.length; i++) r[i].classList.add('in');
  }

  var io = null;
  if (!reduced && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    var rv = document.querySelectorAll('.reveal');
    for (var i = 0; i < rv.length; i++) io.observe(rv[i]);
    setTimeout(function () {
      if (!document.querySelector('.reveal.in')) revealAll();
    }, 2000);
  } else {
    revealAll();
  }

  function observeNew(scope) {
    if (!io) { revealAll(); return; }
    var r = scope.querySelectorAll('.reveal:not(.in)');
    for (var i = 0; i < r.length; i++) io.observe(r[i]);
  }

  /* ======================== 3. İŞ DİZİNİ =========================== */
  var rows = [].slice.call(document.querySelectorAll('.row'));
  var panels = [].slice.call(document.querySelectorAll('.panel'));
  var peeks = [].slice.call(document.querySelectorAll('.peek-box img'));
  var peekName = document.getElementById('peek-name');
  var peekYear = document.getElementById('peek-year');
  var stage = document.getElementById('stage');
  if (!rows.length || !panels.length) return;

  var current = -1;

  function peek(i) {
    peeks.forEach(function (im, n) { im.classList.toggle('on', n === i); });
    if (peekName) peekName.textContent = rows[i].getAttribute('data-name') || '';
    if (peekYear) peekYear.textContent = rows[i].getAttribute('data-year') || '';
  }

  function select(i, opts) {
    opts = opts || {};
    if (i === current) {
      if (opts.scroll && stage) {
        stage.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }
    current = i;

    rows.forEach(function (r, n) {
      var on = n === i;
      r.setAttribute('aria-selected', on ? 'true' : 'false');
      r.setAttribute('tabindex', on ? '0' : '-1');
    });
    panels.forEach(function (p, n) {
      if (n === i) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
    peek(i);

    var panel = panels[i];
    panel.classList.remove('swap');
    void panel.offsetWidth;                 /* reflow — geçişi yeniden tetikler */
    if (!reduced) panel.classList.add('swap');
    observeNew(panel);

    /* Adres yalnızca kullanıcı bir iş seçtiğinde değişir; açılışta
       değişirse tarayıcı o panele atlar ve başlık bloğu atlanmış olur. */
    if (opts.hash && history.replaceState) {
      history.replaceState(null, '', '#' + panel.id);
    }
    if (opts.scroll && stage) {
      stage.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  /* Panel icindeki "#sancaktepe" bagi gizli bir panele gidiyor; hash tek
     basina yetmiyor, dogru sekmeyi de acmak gerekiyor. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-goto]');
    if (!a) return;
    var id = a.getAttribute('data-goto');
    for (var n = 0; n < panels.length; n++) {
      if (panels[n].id === id) {
        e.preventDefault();
        select(n, { scroll: true, hash: true });
        return;
      }
    }
  });

  rows.forEach(function (r, i) {
    r.addEventListener('click', function () { select(i, { scroll: true, hash: true }); });
    r.addEventListener('mouseenter', function () { peek(i); });
    r.addEventListener('focus', function () { peek(i); });
    r.addEventListener('keydown', function (e) {
      var k = e.key, n = -1;
      if (k === 'ArrowDown') n = (i + 1) % rows.length;
      else if (k === 'ArrowUp') n = (i - 1 + rows.length) % rows.length;
      else if (k === 'Home') n = 0;
      else if (k === 'End') n = rows.length - 1;
      if (n < 0) return;
      e.preventDefault();
      rows[n].focus();
    });
  });

  /* fare listeden çıkınca seçili işin önizlemesine dön */
  var list = document.querySelector('.idx-list');
  if (list) list.addEventListener('mouseleave', function () { peek(current); });

  /* açılış: adreste bir iş varsa onunla başla */
  var start = 0;
  var hash = (location.hash || '').replace('#', '');
  panels.forEach(function (p, n) { if (p.id === hash) start = n; });
  select(start, { scroll: false });
  if (hash && start > 0 && stage) {
    setTimeout(function () { stage.scrollIntoView({ block: 'start' }); }, 60);
  }
})();
