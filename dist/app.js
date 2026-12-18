// =============================================================================
// INTERACTIVIDAD — NexoAula & NexoExp Portal Comercial
// =============================================================================
(function () {
  'use strict';

  const DATA = window.NEXO_CATALOG;
  if (!DATA) return;

  // ---------------------------------------------------------------------------
  // 1. Header scroll + Menú móvil
  // ---------------------------------------------------------------------------
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  mobileBtn?.addEventListener('click', () => {
    const open = !mobileDrawer.hidden;
    mobileDrawer.hidden = open;
    mobileBtn.setAttribute('aria-expanded', String(!open));
  });
  mobileDrawer?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Canvas sutil de constelación científica en el Hero
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('heroCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, pts = [];
    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      const count = Math.min(54, Math.max(22, Math.floor((w * h) / 24000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 1.6
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 135) * 0.2})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // ---------------------------------------------------------------------------
  // 3. Visor dual interactivo del Hero
  // ---------------------------------------------------------------------------
  const HERO_VIEWS = {
    nexoaula: {
      img: './assets/screenshots/nexoaula-portal.jpg',
      alt: 'NexoAula Portal Directivo con 23 módulos y KPIs SIMAT',
      url: 'portal.tuinstitucion.edu.co / nexoaula',
      galleryIndex: 0
    },
    nexoexp3d: {
      img: './assets/screenshots/nexoexp-3d-optica.jpg',
      alt: 'NexoExp Laboratorio 3D WebGL de Óptica Geométrica y Dispersión',
      url: 'labs.tuinstitucion.edu.co / nexoexp-3d',
      galleryIndex: 1
    },
    sat: {
      img: './assets/screenshots/nexoaula-sat.jpg',
      alt: 'NexoAula Sistema de Alerta Temprana SAT Escolar',
      url: 'portal.tuinstitucion.edu.co / alerta-temprana',
      galleryIndex: 2
    }
  };

  let currentHeroView = 'nexoaula';
  const heroImg = document.getElementById('heroPreviewImg');
  const heroUrl = document.getElementById('heroBrowserUrl');

  document.querySelectorAll('[data-hero-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.heroView;
      const v = HERO_VIEWS[key];
      if (!v) return;
      currentHeroView = key;
      document.querySelectorAll('[data-hero-view]').forEach(b => {
        const active = b.dataset.heroView === key;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      heroImg.style.opacity = '0.25';
      setTimeout(() => {
        heroImg.src = v.img;
        heroImg.alt = v.alt;
        heroUrl.textContent = v.url;
        heroImg.style.opacity = '1';
      }, 130);
    });
  });

  const openHeroLightbox = () => openLightboxBySrc(HERO_VIEWS[currentHeroView].img);
  heroImg?.addEventListener('click', openHeroLightbox);
  document.getElementById('heroZoomBtn')?.addEventListener('click', openHeroLightbox);

  // ---------------------------------------------------------------------------
  // 4. Showcases con pestañas (NexoAula + NexoExp)
  // ---------------------------------------------------------------------------
  function initShowcase({ tabsEl, screens, imgEl, urlEl, badgeEl, titleEl, captionEl, listEl, zoomBtns, urlPrefix }) {
    let activeIdx = 0;

    tabsEl.innerHTML = screens.map((s, idx) => `
      <button type="button" class="showcase-tab ${idx === 0 ? 'active' : ''}" role="tab" aria-selected="${idx === 0}" data-idx="${idx}">
        ${s.tab}
      </button>`).join('');

    const render = (idx) => {
      activeIdx = idx;
      const s = screens[idx];
      tabsEl.querySelectorAll('.showcase-tab').forEach((b, i) => {
        b.classList.toggle('active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      imgEl.style.opacity = '0.25';
      setTimeout(() => {
        imgEl.src = s.image;
        imgEl.alt = s.title;
        imgEl.style.opacity = '1';
      }, 120);
      urlEl.textContent = `${urlPrefix} / ${s.id}`;
      badgeEl.textContent = s.badge;
      titleEl.textContent = s.title;
      captionEl.textContent = s.caption;
      listEl.innerHTML = s.highlights.map(h => `<li>${h}</li>`).join('');
    };

    tabsEl.addEventListener('click', e => {
      const btn = e.target.closest('.showcase-tab');
      if (!btn) return;
      render(Number(btn.dataset.idx));
    });

    const zoomAction = () => openLightboxBySrc(screens[activeIdx].image);
    imgEl.addEventListener('click', zoomAction);
    zoomBtns.forEach(b => b?.addEventListener('click', zoomAction));

    render(0);
  }

  initShowcase({
    tabsEl: document.getElementById('naTabs'),
    screens: DATA.nexoaulaScreens,
    imgEl: document.getElementById('naScreenImg'),
    urlEl: document.getElementById('naScreenUrl'),
    badgeEl: document.getElementById('naScreenBadge'),
    titleEl: document.getElementById('naScreenTitle'),
    captionEl: document.getElementById('naScreenCaption'),
    listEl: document.getElementById('naScreenHighlights'),
    zoomBtns: [document.getElementById('naZoomBtn'), document.getElementById('naOpenGalleryBtn')],
    urlPrefix: 'nexoaula.tuinstitucion.edu.co'
  });

  initShowcase({
    tabsEl: document.getElementById('neTabs'),
    screens: DATA.nexoexpScreens,
    imgEl: document.getElementById('neScreenImg'),
    urlEl: document.getElementById('neScreenUrl'),
    badgeEl: document.getElementById('neScreenBadge'),
    titleEl: document.getElementById('neScreenTitle'),
    captionEl: document.getElementById('neScreenCaption'),
    listEl: document.getElementById('neScreenHighlights'),
    zoomBtns: [document.getElementById('neZoomBtn'), document.getElementById('neOpenGalleryBtn')],
    urlPrefix: 'nexoexp.tuinstitucion.edu.co'
  });

  // ---------------------------------------------------------------------------
  // 5. Explorador de los 23 módulos de NexoAula
  // ---------------------------------------------------------------------------
  const naGrid = document.getElementById('naModulesGrid');
  const renderModules = (group = 'all') => {
    const items = group === 'all'
      ? DATA.nexoaulaModules
      : DATA.nexoaulaModules.filter(m => m.group === group);
    naGrid.innerHTML = items.map(m => `
      <article class="module-card">
        <div class="module-top">
          <span class="module-code ${m.group}">${m.code}</span>
          <span class="module-group">${m.groupLabel}</span>
        </div>
        <h4>${m.title}</h4>
        <p>${m.desc}</p>
      </article>`).join('');
  };
  renderModules('all');

  document.getElementById('naModuleFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    document.querySelectorAll('#naModuleFilters .filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderModules(btn.dataset.group);
  });

  // ---------------------------------------------------------------------------
  // 6. Catálogo curricular de NexoExp (4 áreas · 55 laboratorios)
  // ---------------------------------------------------------------------------
  const neAreasGrid = document.getElementById('neAreasGrid');
  neAreasGrid.innerHTML = DATA.nexoexpAreas.map(area => `
    <article class="area-card" data-accent="${area.accent}">
      <div class="area-card-top">
        <div>
          <h4>${area.name}</h4>
          <span class="area-badge">${area.badge}</span>
        </div>
        <span class="area-count">${area.count}</span>
      </div>
      <p class="area-summary">${area.summary}</p>
      <div class="area-groups">
        ${area.groups.map(g => `
          <div class="area-group">
            <h5>${g.title}</h5>
            <ul>${g.items.map(it => `<li>${it}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
    </article>`).join('');

  // ---------------------------------------------------------------------------
  // 7. Galería Real + Lightbox Fullscreen
  // ---------------------------------------------------------------------------
  const galleryGrid = document.getElementById('galleryGrid');
  let activeGalleryFilter = 'all';

  const renderGallery = (filter = 'all') => {
    activeGalleryFilter = filter;
    const list = filter === 'all'
      ? DATA.gallery
      : DATA.gallery.filter(g => g.product === filter);
    galleryGrid.innerHTML = list.map(item => {
      const globalIdx = DATA.gallery.indexOf(item);
      return `
        <article class="gallery-item" data-lb-index="${globalIdx}" tabindex="0" role="button" aria-label="Ampliar ${item.title}">
          <div class="gallery-thumb">
            <img src="${item.src}" alt="${item.title}" width="1440" height="900" loading="lazy" />
            <span class="gallery-zoom-badge">Ampliar vista</span>
          </div>
          <div class="gallery-body">
            <span class="gallery-tag ${item.product}">${item.tag}</span>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
        </article>`;
    }).join('');
  };
  renderGallery('all');

  document.getElementById('galleryFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    document.querySelectorAll('#galleryFilters .filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTag = document.getElementById('lbTag');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbCounter = document.getElementById('lbCounter');
  let lbIndex = 0;

  function showLightbox(index) {
    lbIndex = (index + DATA.gallery.length) % DATA.gallery.length;
    const item = DATA.gallery[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTag.textContent = item.tag;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbCounter.textContent = `${lbIndex + 1} / ${DATA.gallery.length}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openLightboxBySrc(src) {
    const idx = DATA.gallery.findIndex(g => g.src === src);
    showLightbox(idx >= 0 ? idx : 0);
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryGrid.addEventListener('click', e => {
    const card = e.target.closest('.gallery-item');
    if (card) showLightbox(Number(card.dataset.lbIndex));
  });
  galleryGrid.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.gallery-item');
      if (card) { e.preventDefault(); showLightbox(Number(card.dataset.lbIndex)); }
    }
  });

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.querySelector('[data-lb-close]')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => showLightbox(lbIndex - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => showLightbox(lbIndex + 1));

  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1);
    else if (e.key === 'ArrowRight') showLightbox(lbIndex + 1);
  });

  // ---------------------------------------------------------------------------
  // 8. FAQ Accordion
  // ---------------------------------------------------------------------------
  document.getElementById('faqList')?.addEventListener('click', e => {
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    const item = btn.parentElement;
    const willOpen = !item.classList.contains('open');
    document.querySelectorAll('#faqList .faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });

  // ---------------------------------------------------------------------------
  // 9. Selección de plan + Cotizador directo a WhatsApp (305 812 2939)
  // ---------------------------------------------------------------------------
  const qProducto = document.getElementById('qProducto');
  document.querySelectorAll('[data-select-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (qProducto) qProducto.value = btn.dataset.selectPlan;
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('qInstitucion')?.focus(), 550);
    });
  });

  document.getElementById('quoteForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const inst = document.getElementById('qInstitucion').value.trim();
    const nombre = document.getElementById('qNombre').value.trim();
    const cargo = document.getElementById('qCargo').value;
    const producto = document.getElementById('qProducto').value;
    const estudiantes = document.getElementById('qEstudiantes').value;
    const ciudad = document.getElementById('qCiudad').value.trim();
    const mensaje = document.getElementById('qMensaje').value.trim();

    if (!inst || !nombre) {
      showToast('Por favor escribe el nombre de la institución y tu nombre.');
      (!inst ? document.getElementById('qInstitucion') : document.getElementById('qNombre')).focus();
      return;
    }

    const lines = [
      'Hola, quiero solicitar una demostración y propuesta comercial:',
      `• Institución: ${inst}`,
      `• Contacto: ${nombre} (${cargo})`,
      `• Solución: ${producto}`,
      `• Matrícula aprox.: ${estudiantes}`,
      ciudad ? `• Ciudad: ${ciudad}` : '',
      mensaje ? `• Interés especial: ${mensaje}` : ''
    ].filter(Boolean);

    const url = `${DATA.contact.waBase}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
    showToast('Abriendo WhatsApp con tu solicitud hacia el 305 812 2939...');
  });

  // ---------------------------------------------------------------------------
  // 10. Copiar teléfono + Toast + Scroll Reveal
  // ---------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3200);
  }

  document.querySelectorAll('[data-copy-phone]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('305 812 2939');
        showToast('Número copiado: 305 812 2939');
      } catch {
        showToast('Teléfono de contacto: 305 812 2939');
      }
    });
  });

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        revealObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
})();
