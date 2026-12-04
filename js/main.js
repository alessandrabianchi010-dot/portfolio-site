// =====================================================================
//  PORTFOLIO ENGINE — non serve modificarlo per aggiungere progetti.
//  I progetti si trovano in js/projects/*.js (vedi README.MD).
// =====================================================================
(function () {
  'use strict';

  window.projectsData = window.projectsData || [];

  const MARMOSET_SRC = 'https://viewer.marmoset.co/main/marmoset.js';

  // Ritorna solo URL relativi (file del sito) oppure https://
  // Blocca "javascript:", "data:" ecc. nel caso venga incollato qualcosa di sbagliato.
  function safeUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return '';
    const u = url.trim();
    if (/^https:\/\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return ''; // altri protocolli bloccati
    return u;
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(k => {
        const v = attrs[k];
        if (v === undefined || v === null || v === false) return;
        if (k === 'text') node.textContent = v;
        else if (k === 'className') node.className = v;
        else if (k === 'style') node.style.cssText = v;
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(c => c && node.appendChild(c));
    return node;
  }

  // ------------------------------------------------------------------
  //  DATI
  // ------------------------------------------------------------------
  function getProjects() {
    return window.projectsData
      .filter(p => {
        if (p.draft) return false;
        if (!p.title || !p.coverImage || !p.category) {
          console.warn('[portfolio] Progetto nascosto: manca title, coverImage o category →', p);
          return false;
        }
        return true;
      })
      .map(p => Object.assign({}, p, { slug: p.slug || slugify(p.title) }))
      .sort((a, b) => (a.order ?? a.id ?? 999) - (b.order ?? b.id ?? 999));
  }

  // ------------------------------------------------------------------
  //  GRIGLIA
  // ------------------------------------------------------------------
  function renderProjects(categoryFilter) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.textContent = '';

    const all = getProjects();
    const list = !categoryFilter || categoryFilter === 'all'
      ? all
      : all.filter(p => p.category === categoryFilter);

    list.forEach((item, i) => {
      const img = el('img', {
        src: safeUrl(item.coverImage),
        alt: item.title,
        width: 960, height: 600,
        loading: i < 3 ? 'eager' : 'lazy',
        decoding: 'async'
      });
      if (item.coverPosition) img.style.objectPosition = item.coverPosition;

      const card = el('a', {
        className: 'project-card',
        href: '#project/' + item.slug,
        'aria-label': item.title + ' — ' + (item.categoryLabel || '')
      }, [
        img,
        el('div', { className: 'project-info' }, [
          el('span', { className: 'project-category', text: item.categoryLabel || '' }),
          el('h3', { className: 'project-title', text: item.title })
        ])
      ]);
      grid.appendChild(card);
    });

    if (!list.length) {
      grid.appendChild(el('p', { className: 'empty-grid', text: 'Coming soon.' }));
    }
  }

  function setupFilters() {
    const projects = getProjects();
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const cat = btn.dataset.filter;
      // Nasconde i filtri senza progetti pubblicati
      if (cat !== 'all' && !projects.some(p => p.category === cat)) {
        btn.hidden = true;
      }
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        renderProjects(cat);
      });
    });
  }

  // ------------------------------------------------------------------
  //  BLOCCHI DI CONTENUTO
  // ------------------------------------------------------------------
  function figure(url, caption, opts) {
    opts = opts || {};
    const src = safeUrl(url);
    if (!src) return null;
    const img = el('img', {
      src: src,
      alt: caption ? (opts.alt ? opts.alt + ' — ' + caption : caption) : (opts.alt || 'Project visual'),
      loading: 'lazy',
      decoding: 'async',
      className: 'zoomable'
    });
    if (opts.width) img.style.width = opts.width;
    if (opts.fit) img.dataset.fit = opts.fit;
    const fig = el('figure', { className: 'block-figure' }, [img]);
    if (opts.align) fig.style.textAlign = opts.align;
    if (caption) fig.appendChild(el('figcaption', { text: caption }));
    return fig;
  }

  const renderers = {
    // 1. TESTO — "content" accetta HTML semplice (<b>, <i>, <br>, <a>)
    text(block) {
      const allowed = ['p', 'h3', 'h4', 'blockquote'];
      const tag = allowed.includes(block.tag) ? block.tag : 'p';
      const node = el(tag, { className: 'block-text block-text--' + (block.size || 'normal') });
      node.innerHTML = block.content || '';
      node.style.textAlign = block.align || 'left';
      if (block.italic) node.style.fontStyle = 'italic';
      if (block.bold) node.style.fontWeight = '700';
      // link esterni sicuri
      node.querySelectorAll('a[href^="http"]').forEach(a => {
        a.target = '_blank'; a.rel = 'noopener noreferrer';
      });
      return node;
    },

    // 2. IMMAGINE SINGOLA
    image(block, ctx) {
      return figure(block.url, block.caption, { width: block.width, align: block.align || 'center', alt: ctx.title });
    },

    // 3. GRIGLIA IMMAGINI — images: ["url", ...] oppure [{url, caption}, ...]
    'image-grid'(block, ctx) {
      const grid = el('div', { className: 'block-grid' + (block.fit === 'contain' ? ' block-grid--contain' : '') });
      if (block.columns) grid.style.setProperty('--cols', block.columns);
      (block.images || []).forEach(item => {
        const url = typeof item === 'string' ? item : item.url;
        const cap = typeof item === 'string' ? '' : item.caption;
        const f = figure(url, cap, { fit: block.fit, alt: ctx.title });
        if (f) grid.appendChild(f);
      });
      return grid;
    },

    // 4. VIDEO (mp4) — autoplay = loop muto stile GIF
    video(block) {
      const src = safeUrl(block.url);
      if (!src) return null;
      const v = el('video', {
        poster: safeUrl(block.poster) || undefined,
        preload: block.autoplay ? 'metadata' : 'none',
        playsinline: true,
        controls: block.autoplay ? undefined : true,
        muted: block.autoplay ? true : undefined,
        loop: block.loop || block.autoplay ? true : undefined,
        'aria-label': block.caption || 'Project video'
      });
      v.muted = !!block.autoplay;
      if (block.autoplay) v.dataset.autoplay = '1';
      v.appendChild(el('source', { src: src, type: 'video/mp4' }));
      const fig = el('figure', { className: 'block-figure block-video' }, [v]);
      if (block.caption) fig.appendChild(el('figcaption', { text: block.caption }));
      return fig;
    },

    // 5. EMBED (YouTube, Sketchfab, ArtStation…)
    embed(block) {
      const src = safeUrl(block.url);
      if (!src) return null;
      const box = el('div', { className: 'block-embed' });
      if (block.ratio) box.style.aspectRatio = block.ratio; // es. "16/9" per i video
      else box.style.height = block.height || '500px';
      box.appendChild(el('iframe', {
        src: src,
        title: block.title || 'Embedded content',
        loading: 'lazy',
        allowfullscreen: true,
        allow: 'autoplay; fullscreen; xr-spatial-tracking',
        referrerpolicy: 'strict-origin-when-cross-origin'
      }));
      return box;
    },

    // 6. CAROSELLO — immagini scorribili con frecce (anche swipe su telefono)
    carousel(block, ctx) {
      const items = (block.images || []).map(it => typeof it === 'string' ? { url: it } : it)
        .filter(it => safeUrl(it.url));
      if (!items.length) return null;

      const track = el('div', { className: 'carousel-track', tabindex: '0', 'aria-label': block.label || 'Image carousel' });
      items.forEach((it, i) => {
        const f = figure(it.url, it.caption, { alt: ctx.title + ' — image ' + (i + 1) });
        f.classList.add('carousel-slide');
        f.setAttribute('aria-label', (i + 1) + ' / ' + items.length);
        track.appendChild(f);
      });

      const prev = el('button', { type: 'button', className: 'carousel-btn carousel-btn--prev', 'aria-label': 'Previous image' });
      prev.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      const next = el('button', { type: 'button', className: 'carousel-btn carousel-btn--next', 'aria-label': 'Next image' });
      next.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      const counter = el('div', { className: 'carousel-counter', 'aria-live': 'polite' });

      const current = () => track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0;
      const go = i => {
        const n = (i + items.length) % items.length; // dall'ultima torna alla prima
        track.scrollTo({ left: n * track.clientWidth, behavior: 'smooth' });
      };
      const update = () => { counter.textContent = (current() + 1) + ' / ' + items.length; };
      prev.addEventListener('click', () => go(current() - 1));
      next.addEventListener('click', () => go(current() + 1));
      track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
      track.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      });
      update();

      const wrap = el('div', { className: 'block-carousel' }, [track]);
      if (items.length > 1) { wrap.appendChild(prev); wrap.appendChild(next); wrap.appendChild(counter); }
      return wrap;
    },

    // 7. PULSANTI / LINK (download build, itch.io, Steam…)
    links(block) {
      const row = el('div', { className: 'block-links' });
      (block.items || []).forEach(item => {
        const href = safeUrl(item.url);
        if (!href) return;
        const a = el('a', { className: 'btn', href: href, target: '_blank', rel: 'noopener noreferrer' });
        if (item.icon) a.appendChild(el('i', { className: item.icon, 'aria-hidden': 'true' }));
        a.appendChild(document.createTextNode(' ' + (item.label || 'Link')));
        row.appendChild(a);
      });
      if (block.note) row.appendChild(el('p', { className: 'block-links-note', text: block.note }));
      return row.childNodes.length ? row : null;
    },

    // 8. MARMOSET VIEWER (.mview) — lo script viene caricato solo quando serve
    marmoset(block, ctx) {
      const height = parseInt(block.height, 10) || 550;
      const box = el('div', { className: 'block-marmoset' });
      box.style.height = height + 'px';
      const btn = el('button', { className: 'btn marmoset-start', type: 'button' });
      btn.innerHTML = '<i class="fa-solid fa-cube" aria-hidden="true"></i> Load interactive 3D model';
      if (block.poster) box.style.backgroundImage = 'url("' + safeUrl(block.poster) + '")';
      box.appendChild(btn);

      btn.addEventListener('click', () => {
        btn.disabled = true;
        btn.textContent = 'Loading…';
        loadScript(MARMOSET_SRC).then(() => {
          box.textContent = '';
          box.style.backgroundImage = '';
          const w = box.clientWidth || 800;
          const viewer = new window.marmoset.WebViewer(w, height, safeUrl(block.url));
          box.appendChild(viewer.domRoot);
          viewer.domRoot.style.width = '100%';
          viewer.domRoot.style.height = '100%';
          viewer.loadScene();
          ctx.cleanup.push(() => { try { viewer.unload && viewer.unload(); } catch (e) { /* noop */ } });
        }).catch(err => {
          console.error('Errore Marmoset:', err);
          box.textContent = 'Errore nel caricamento del modello 3D.';
        });
      });
      return box;
    }
  };

  const scriptCache = {};
  function loadScript(src) {
    if (!scriptCache[src]) {
      scriptCache[src] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = resolve;
        s.onerror = () => { delete scriptCache[src]; reject(new Error('Script non caricato: ' + src)); };
        document.head.appendChild(s);
      });
    }
    return scriptCache[src];
  }

  // ------------------------------------------------------------------
  //  MODALE
  // ------------------------------------------------------------------
  const modalState = { open: false, lastFocus: null, cleanup: [] };

  function openModal(slug) {
    const project = getProjects().find(p => p.slug === slug || String(p.id) === String(slug));
    if (!project) return false;

    const modal = document.getElementById('projectModal');
    const body = document.getElementById('modalBody');
    teardownModalBody();

    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalCategory').textContent = project.categoryLabel || '';
    const sw = document.getElementById('modalSoftware');
    sw.textContent = project.software ? 'Software: ' + project.software : '';
    sw.hidden = !project.software;
    document.getElementById('modalSep').hidden = !project.software || !project.categoryLabel;
    const desc = document.getElementById('modalDescription');
    desc.textContent = project.description || '';
    desc.hidden = !project.description;

    const ctx = { cleanup: modalState.cleanup, title: project.title };
    (project.contentBlocks || []).forEach(block => {
      const render = renderers[block.type];
      if (!render) { console.warn('[portfolio] Tipo di blocco sconosciuto:', block.type); return; }
      const node = render(block, ctx);
      if (node) body.appendChild(node);
    });

    if (!modalState.open) modalState.lastFocus = document.activeElement;
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.classList.add('modal-open');
    modalState.open = true;
    document.title = project.title + ' | Alessandra Bianchi';

    body.querySelectorAll('video[data-autoplay]').forEach(v => {
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    });
    modal.querySelector('.close-modal').focus({ preventScroll: true });
    return true;
  }

  function teardownModalBody() {
    modalState.cleanup.splice(0).forEach(fn => fn());
    const body = document.getElementById('modalBody');
    body.querySelectorAll('video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
    body.textContent = '';
  }

  function hideModal() {
    if (!modalState.open) return;
    teardownModalBody();
    document.getElementById('projectModal').hidden = true;
    document.body.classList.remove('modal-open');
    document.title = DEFAULT_TITLE;
    modalState.open = false;
    if (modalState.lastFocus && modalState.lastFocus.focus) modalState.lastFocus.focus({ preventScroll: true });
  }

  // Chiudere = tornare all'hash della griglia (così il tasto "indietro" funziona)
  function closeModal() {
    if (location.hash.startsWith('#project/')) {
      history.pushState(null, '', '#projects');
    }
    hideModal();
  }

  function syncWithHash() {
    const m = location.hash.match(/^#project\/([\w-]+)/);
    if (m) {
      if (!openModal(m[1])) hideModal();
    } else {
      hideModal();
    }
  }

  // ------------------------------------------------------------------
  //  LIGHTBOX (clic sulle immagini nella modale)
  // ------------------------------------------------------------------
  function setupLightbox() {
    const lb = document.getElementById('lightbox');
    const lbImg = lb.querySelector('img');
    document.getElementById('modalBody').addEventListener('click', e => {
      const img = e.target.closest('img.zoomable');
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lb.hidden = false;
      lb.focus();
    });
    lb.addEventListener('click', () => { lb.hidden = true; lbImg.removeAttribute('src'); });
  }

  // ------------------------------------------------------------------
  //  AVVIO
  // ------------------------------------------------------------------
  const DEFAULT_TITLE = document.title;

  document.addEventListener('DOMContentLoaded', () => {
    setupFilters();
    renderProjects('all');
    setupLightbox();

    const modal = document.getElementById('projectModal');
    modal.querySelector('.close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const lb = document.getElementById('lightbox');
      if (!lb.hidden) { lb.hidden = true; return; }
      if (modalState.open) closeModal();
    });

    window.addEventListener('hashchange', syncWithHash);
    window.addEventListener('popstate', syncWithHash);
    syncWithHash();

    // Email: l'indirizzo non è scritto nell'HTML, così i bot che raccolgono email per lo spam non lo trovano
    document.querySelectorAll('[data-email-user]').forEach(a => {
      a.href = 'mailto:' + a.dataset.emailUser + '@' + a.dataset.emailDomain;
    });

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  });

  // Compatibilità con il vecchio codice
  window.renderProjects = renderProjects;
  window.closeModal = closeModal;
})();
