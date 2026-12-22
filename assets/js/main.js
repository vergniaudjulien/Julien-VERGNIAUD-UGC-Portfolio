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
    return VIDEOS.filter(function (v) { return v.niche === label; }).length;
  }

  /* Vidéos qui ne sont pas dans la grille (ex. présentation en 16:9) */
  var EXTRA = {
    presentation: { id: 'presentation', brand: 'Julien Vergniaud', angle: 'Présentation en 37 secondes', landscape: true }
  };
  function findVideo(id) {
    return VIDEOS.filter(function (x) { return x.id === id; })[0] || EXTRA[id];
  }
  function hookText(v) { return v.hook ? '« ' + v.hook + ' »' : (v.angle || ''); }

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

    var card = el('button', {
      class: 'vcard', type: 'button',
      'aria-label': 'Voir la vidéo ' + v.brand + ' avec le son : ' + (v.hook || v.angle || '')
    }, [
      video,
      el('span', { class: 'vcard__play', 'aria-hidden': 'true' }),
      el('span', { class: 'vcard__brand', text: v.brand }),
      v.stat ? el('span', { class: 'vcard__stat', text: v.stat }) : null,
      el('span', { class: 'vcard__info' }, [
        el('span', { class: 'vcard__label', text: v.hook ? 'HOOK' : 'ANGLE' }),
        el('span', { class: 'vcard__hook', text: hookText(v) }),
        el('span', { class: 'vcard__meta', text: v.niche + ' · ' + v.format })
      ])
    ]);
    card.addEventListener('click', function () { openModal(v, card); });
    watchPreview(video);
    return card;
  }

  /* ---------- Bloc portfolio (onglets + grille) ---------- */
  function setupPortfolio(root) {
    var tabsBox = root.querySelector('[data-niche-tabs]');
    var grid = root.querySelector('[data-video-grid]');
    var countLabel = root.querySelector('[data-count-label]');
    var empty = root.querySelector('[data-empty]');
    var title = root.querySelector('[data-niche-title]');
    var intro = root.querySelector('[data-niche-intro]');
    var useHash = root.hasAttribute('data-use-hash');
    var featured = root.hasAttribute('data-featured');

    var list = featured
      ? (window.FEATURED || []).map(findVideo).filter(Boolean)
      : VIDEOS;
    var cards = {};
    list.forEach(function (v) {
      var c = videoCard(v);
      cards[v.id] = c;
      grid.appendChild(c);
    });
    if (!tabsBox) return;

    var tabs = NICHES.map(function (n) {
      var k = countFor(n.label);
      var t = el('button', { class: 'tab', type: 'button', 'aria-pressed': 'false' }, [
        document.createTextNode(n.label + ' '),
        el('span', { class: 'tab__n', text: String(k) })
      ]);
      t.addEventListener('click', function () { select(n.label, true); });
      tabsBox.appendChild(t);
      return t;
    });

    function select(label, fromClick) {
      NICHES.forEach(function (n, i) { tabs[i].setAttribute('aria-pressed', String(n.label === label)); });
      var visible = 0;
      list.forEach(function (v) {
        var show = label === 'Toutes' || v.niche === label;
        cards[v.id].hidden = !show;
        if (show) visible++;
      });
      if (countLabel) countLabel.textContent = plural(visible);
      if (empty) empty.hidden = visible !== 0;
      if (title) title.textContent = label === 'Toutes' ? 'Tous les secteurs' : label;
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

  /* ---------- Liens vers les secteurs (accueil) ---------- */
  function setupSectorLinks() {
    document.querySelectorAll('[data-sector-links]').forEach(function (box) {
      NICHES.forEach(function (n) {
        if (n.label === 'Toutes') return;
        box.appendChild(el('a', { href: 'portfolio.html#' + slug(n.label) }, [el('b', { text: n.label }), el('span', { text: String(countFor(n.label)) })]));
      });
    });
    document.querySelectorAll('[data-total]').forEach(function (n) { n.textContent = VIDEOS.length; });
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
    modalHook.textContent = hookText(v);
    modal.classList.toggle('modal--landscape', !!v.landscape);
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

  /* ---------- Tout élément data-play="id" ouvre la vidéo ---------- */
  function setupPlayButtons() {
    document.querySelectorAll('[data-play]').forEach(function (b) {
      var v = findVideo(b.dataset.play);
      if (!v) return;
      var vid = b.querySelector('video');
      if (vid && reduceMotion) { vid.removeAttribute('autoplay'); vid.pause(); }
      b.addEventListener('click', function () { openModal(v, b); });
    });
  }

  /* ---------- Portfolio rangé par secteur ---------- */
  function slug(t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'et').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function setupSections() {
    var box = document.querySelector('[data-sections]');
    var nav = document.querySelector('[data-sectnav]');
    if (!box) return;
    var sectors = NICHES.filter(function (n) { return n.label !== 'Toutes' && countFor(n.label) > 0; });
    var links = [];
    sectors.forEach(function (n, i) {
      var vids = VIDEOS.filter(function (v) { return v.niche === n.label; });
      var brands = vids.map(function (v) { return v.brand; }).filter(function (b, k, a) { return a.indexOf(b) === k; });
      var id = slug(n.label);
      var grid = el('div', { class: 'vgrid' }, vids.map(videoCard));
      var sec = el('section', { class: 'sector', id: id, 'aria-labelledby': id + '-t' }, [
        el('header', { class: 'sector__head' }, [
          el('span', { class: 'sector__i', text: String(i + 1).padStart(2, '0') }),
          el('div', { class: 'sector__txt' }, [
            el('h2', { class: 'sector__t', id: id + '-t', text: n.label }),
            el('p', { class: 'sector__intro', text: n.intro })
          ]),
          el('div', { class: 'sector__meta' }, [
            el('span', { class: 'sector__n', text: plural(vids.length) }),
            el('span', { class: 'sector__brands', text: brands.join(' · ') })
          ])
        ]),
        grid
      ]);
      box.appendChild(sec);
      if (nav) {
        var a = el('a', { href: '#' + id }, [document.createTextNode(n.label + ' '), el('span', { text: String(vids.length) })]);
        nav.appendChild(a);
        links.push({ a: a, sec: sec });
      }
    });
    var allBrands = VIDEOS.map(function (v) { return v.brand; }).filter(function (b, k, a) { return a.indexOf(b) === k && b.indexOf('Vidéo') !== 0; });
    document.querySelectorAll('[data-sector-total]').forEach(function (x) { x.textContent = sectors.length; });
    document.querySelectorAll('[data-brand-total]').forEach(function (x) { x.textContent = allBrands.length; });

    // ancien lien du type portfolio.html#Mode
    if (location.hash) {
      var h = decodeURIComponent(location.hash.slice(1));
      var target = document.getElementById(h) || document.getElementById(slug(h));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
    }
    // onglet actif pendant le défilement
    if (nav && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) {
            var on = l.sec === e.target;
            l.a.classList.toggle('is-active', on);
            if (on) {
              l.a.setAttribute('aria-current', 'true');
              var left = l.a.offsetLeft - nav.clientWidth / 2 + l.a.clientWidth / 2;
              if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: left, behavior: reduceMotion ? 'auto' : 'smooth' });
            } else l.a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      links.forEach(function (l) { io.observe(l.sec); });
    }
  }

  /* ---------- Formulaire de contact (envoi direct par e-mail) ---------- */
  function setupContactForm() {
    var form = document.querySelector('[data-contact-form]');
    if (!form) return;
    var status = form.querySelector('[data-form-status]');
    var btn = form.querySelector('button[type="submit"]');
    // pré-remplissage depuis un lien : contact.html?service=Tournage%20express%2024h
    var params = new URLSearchParams(location.search);
    var pre = params.get('service');
    if (pre) form.querySelectorAll('input[name="Services"]').forEach(function (c) { if (c.value === pre) c.checked = true; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      if (data.get('_honey')) return;
      var services = data.getAll('Services');
      data.delete('Services');
      data.set('Services', services.length ? services.join(', ') : 'Non précisé');
      data.set('_subject', 'Nouvelle demande UGC : ' + (data.get('Entreprise') || data.get('Nom')));
      data.set('_replyto', data.get('email'));
      var payload = {};
      data.forEach(function (v, k) { payload[k] = v; });

      btn.disabled = true;
      btn.textContent = 'Envoi en cours…';
      status.className = 'form__status';
      status.textContent = '';
      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || String(res.j.success) === 'false') throw new Error(res.j.message || 'Erreur');
          form.reset();
          form.hidden = true;
          document.querySelector('[data-form-done]').hidden = false;
          document.querySelector('[data-form-done]').focus();
        })
        .catch(function () {
          status.className = 'form__status is-error';
          status.innerHTML = '';
          status.appendChild(document.createTextNode("Le message n'est pas parti. Écrivez-moi directement à "));
          status.appendChild(el('a', { href: 'mailto:' + EMAIL, text: EMAIL }));
          status.appendChild(document.createTextNode('.'));
        })
        .then(function () { btn.disabled = false; btn.textContent = 'Envoyer le message'; });
    });
  }

  /* ---------- Slider d'avis ---------- */
  function setupSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (root) {
      var track = root.querySelector('[data-slides]');
      var slides = Array.prototype.slice.call(track.children);
      var prev = root.querySelector('[data-prev]');
      var next = root.querySelector('[data-next]');
      var dotsBox = root.querySelector('[data-dots]');
      var current = 0;
      var dots = slides.map(function (s, i) {
        var d = el('button', { type: 'button', class: 'dot', 'aria-label': 'Avis ' + (i + 1) + ' sur ' + slides.length });
        d.addEventListener('click', function () { go(i); });
        if (dotsBox) dotsBox.appendChild(d);
        return d;
      });
      function go(i) {
        i = (i + slides.length) % slides.length;
        track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      function sync() {
        var x = track.scrollLeft, best = 0, d = Infinity;
        slides.forEach(function (s, i) {
          var dd = Math.abs(s.offsetLeft - track.offsetLeft - x);
          if (dd < d) { d = dd; best = i; }
        });
        current = best;
        dots.forEach(function (dt, i) { dt.setAttribute('aria-current', i === best ? 'true' : 'false'); });
      }
      if (prev) prev.addEventListener('click', function () { go(current - 1); });
      if (next) next.addEventListener('click', function () { go(current + 1); });
      track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
      });
      sync();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupSliders();
    buildModal();
    document.querySelectorAll('[data-portfolio]').forEach(setupPortfolio);
    setupCounters();
    setupMenu();
    setupPlayButtons();
    setupSectorLinks();
    setupSections();
    setupContactForm();
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
