(function () {
  'use strict';

  var VIDEOS = window.VIDEOS || [];
  var NICHES = window.NICHES || [];
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'julienve.ugc@gmail.com';

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') node.className = attrs[k];
      else if (k === 'text') node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function countFor(label) {
    if (label === 'Toutes') return VIDEOS.length;
    return VIDEOS.filter(function (v) { return v.niches.indexOf(label) !== -1; }).length;
  }

  function plural(n) { return n + (n > 1 ? ' vidéos' : ' vidéo'); }

  /* ---------- Lecture des aperçus seulement quand ils sont visibles ---------- */
  var previewObserver = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { rootMargin: '200px 0px' }) : null;

  function watchPreview(video) {
    if (reduceMotion) return; // on garde l'image fixe
    if (previewObserver) previewObserver.observe(video);
    else { video.src = video.dataset.src; video.play(); }
  }

  /* ---------- Carte vidéo ---------- */
  function videoCard(v) {
    var video = el('video', {
      class: 'vcard__media', muted: '', loop: '', playsinline: '', preload: 'none',
      poster: 'assets/posters/' + v.id + '.jpg', 'aria-hidden': 'true'
    });
    video.muted = true;
    video.dataset.src = 'assets/videos/' + v.id + '.prev.mp4';

    var tags = el('div', { class: 'vcard__platforms' }, v.platforms.map(function (p) {
      return el('span', { class: 'tag tag--dark', text: p.toUpperCase() });
    }));

    var meta = [v.brand, v.format].concat(v.platforms.length ? [v.platforms.join(' & ')] : []).join(' · ');

    var card = el('button', {
      class: 'vcard', type: 'button',
      'aria-label': 'Voir la vidéo ' + v.brand + ' avec le son : ' + v.hook
    }, [
      video,
      el('span', { class: 'vcard__play', 'aria-hidden': 'true' }),
      el('span', { class: 'tag tag--accent vcard__niche', text: v.niches[0] }),
      tags,
      el('span', { class: 'vcard__info' }, [
        el('span', { class: 'vcard__label', text: 'HOOK' }),
        el('span', { class: 'vcard__hook', text: '« ' + v.hook + ' »' }),
        el('span', { class: 'vcard__meta', text: meta })
      ])
    ]);
    card.addEventListener('click', function () { openModal(v, card); });
    watchPreview(video);
    return card;
  }

  /* ---------- Bloc portfolio (tuiles + grille), utilisé sur les deux pages ---------- */
  function setupPortfolio(root) {
    var tilesBox = root.querySelector('[data-niche-tiles]');
    var grid = root.querySelector('[data-video-grid]');
    var countLabel = root.querySelector('[data-count-label]');
    var empty = root.querySelector('[data-empty]');
    var title = root.querySelector('[data-niche-title]');
    var intro = root.querySelector('[data-niche-intro]');
    var useHash = root.hasAttribute('data-use-hash');

    var cards = {};
    VIDEOS.forEach(function (v) {
      var c = videoCard(v);
      cards[v.id] = c;
      grid.appendChild(c);
    });

    var tiles = NICHES.map(function (n) {
      var k = countFor(n.label);
      var t = el('button', { class: 'ntile', type: 'button', 'aria-pressed': 'false' }, [
        el('span', { class: 'ntile__check', 'aria-hidden': 'true', text: '✓' }),
        el('span', { class: 'ntile__label', text: n.emoji + ' ' + n.label }),
        el('span', { class: 'ntile__count', text: k === 0 ? 'Sur demande' : plural(k) })
      ]);
      if (n.poster) t.style.setProperty('--bg', 'url("' + new URL('assets/posters/' + n.poster + '.jpg', document.baseURI).href + '")');
      t.addEventListener('click', function () { select(n.label, true); });
      tilesBox.appendChild(t);
      return t;
    });

    function select(label, fromClick) {
      NICHES.forEach(function (n, i) { tiles[i].setAttribute('aria-pressed', String(n.label === label)); });
      var visible = 0;
      VIDEOS.forEach(function (v) {
        var show = label === 'Toutes' || v.niches.indexOf(label) !== -1;
        cards[v.id].hidden = !show;
        if (show) visible++;
      });
      if (countLabel) countLabel.textContent = label === 'Toutes' ? plural(visible) + ' · toutes niches' : plural(visible) + ' · ' + label;
      if (empty) empty.hidden = visible !== 0;
      if (title) title.textContent = label === 'Toutes' ? 'Toutes les niches' : label;
      if (intro) {
        var n = NICHES.filter(function (x) { return x.label === label; })[0];
        intro.textContent = n ? n.intro : '';
      }
      if (useHash && fromClick) {
        history.replaceState(null, '', label === 'Toutes' ? location.pathname : '#' + encodeURIComponent(label));
      }
    }

    var start = 'Toutes';
    if (useHash && location.hash) {
      var wanted = decodeURIComponent(location.hash.slice(1));
      if (NICHES.some(function (n) { return n.label === wanted; })) start = wanted;
    }
    select(start, false);
  }

  /* ---------- Fenêtre vidéo plein écran ---------- */
  var modal, modalVideo, modalTitle, modalHook, lastFocus;

  function buildModal() {
    modal = document.getElementById('video-modal');
    if (!modal) return;
    modalVideo = modal.querySelector('video');
    modalTitle = modal.querySelector('[data-modal-title]');
    modalHook = modal.querySelector('[data-modal-hook]');
    modal.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
      if (e.key === 'Tab' && !modal.hidden) trapFocus(e);
    });
  }

  function trapFocus(e) {
    var f = modal.querySelectorAll('button, a, video');
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openModal(v, trigger) {
    if (!modal) return;
    lastFocus = trigger || document.activeElement;
    modalTitle.textContent = v.brand;
    modalHook.textContent = '« ' + v.hook + ' »';
    modalVideo.src = 'assets/videos/' + v.id + '.full.mp4';
    modalVideo.poster = 'assets/posters/' + v.id + '.jpg';
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    var p = modalVideo.play();
    if (p && p.catch) p.catch(function () {});
    var closers = modal.querySelectorAll('.modal__close, .modal__x');
    for (var i = 0; i < closers.length; i++) {
      if (closers[i].offsetParent !== null) { closers[i].focus(); break; }
    }
  }

  function closeModal() {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- Chiffres animés ---------- */
  function setupCounters() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    function run(node) {
      var target = parseFloat(node.dataset.count);
      var decimals = parseInt(node.dataset.decimals || '0', 10);
      if (reduceMotion) { node.textContent = target.toFixed(decimals); return; }
      var t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        node.textContent = (target * e).toFixed(decimals);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { n.textContent = '0'; io.observe(n); });
  }

  /* ---------- Menu mobile ---------- */
  function setupMenu() {
    var btn = document.querySelector('.menu-btn');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); });
    });
  }

  /* ---------- Vidéo du haut de page ---------- */
  function setupHero() {
    var hero = document.querySelector('[data-hero-video]');
    if (!hero) return;
    var v = VIDEOS.filter(function (x) { return x.id === hero.dataset.heroVideo; })[0];
    if (reduceMotion) hero.querySelector('video').removeAttribute('autoplay');
    if (v) hero.addEventListener('click', function () { openModal(v, hero); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildModal();
    document.querySelectorAll('[data-portfolio]').forEach(setupPortfolio);
    setupCounters();
    setupMenu();
    setupHero();
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
