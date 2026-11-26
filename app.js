(() => {
  'use strict';

  const PROJECTS = [
    {
      slug: 'motobuddy',
      name: 'MotoBuddy Breakdown AI',
      shortStack: 'FLUTTER · NODE · AI',
      stack: ['Flutter Web', 'Node.js', 'Express.js', 'MongoDB', 'OTP Auth'],
      year: '2025–2026',
      img: './assets/motobuddy.webp',
      gallery: [
        { img: './assets/motobuddy.webp', caption: '01 // MotoBuddy Hero & Service Landing UI' },
        { img: './assets/motobuddy-ai.webp', caption: '02 // MotoBuddy Expert AI Live Breakdown Chat' }
      ],
      repo: 'https://github.com/Harshmarodia/Vehicle-Service-App',
      summary: 'Final-year team project (Team of 3): On-demand vehicle servicing & breakdown assistance platform connecting vehicle owners with mechanics.',
      architecture: 'Flutter Web frontend integrated with Node.js & Express.js REST APIs and MongoDB storing users, vehicles, and service requests across 4 OTP-verified roles.',
      highlights: [
        'Designed 4 distinct user roles (Customer, Agent, Mechanic, Admin) with OTP-based login.',
        'Led project architecture & planning, guided the 3-member team, and built frontend + backend modules.',
        'Built REST APIs for emergency breakdown requests, vehicle storage, and mechanic dispatch.'
      ]
    },
    {
      slug: 'library',
      name: 'Library Management System',
      shortStack: 'PHP · MYSQL · XAMPP',
      stack: ['PHP 8', 'MySQL', 'XAMPP', 'HTML5', 'CSS3'],
      year: '2025',
      img: './assets/library.webp',
      repo: 'https://github.com/Harshmarodia/library-management-system',
      summary: 'Web-based system built to digitize library record management with a centralized interface for book inventory and member rentals.',
      architecture: 'PHP server-side backend connected to a normalized MySQL database, engineered and tested in XAMPP with dedicated admin and member workflows.',
      highlights: [
        'Centralized catalog interface with real-time book issuance and return tracking.',
        'Normalized relational MySQL database connectivity and role-based dashboards.',
        'Built responsive multi-device UI for librarians and student members.'
      ]
    },
    {
      slug: 'momo-express',
      name: 'Momo Express Kitchen',
      shortStack: 'NODE · HTML · CSS',
      stack: ['Node.js', 'HTML5', 'CSS3', 'JavaScript', 'Admin Console'],
      year: '2026',
      img: './assets/momo-express.webp',
      repo: 'https://github.com/Harshmarodia/momo-express',
      summary: 'Full-stack cloud kitchen ordering web app and admin portal built for authentic Bihari and Nepali food delivery in Ahmedabad.',
      architecture: 'Node.js backend server powering an interactive menu storefront, combo & tiffin subscription flows, and an admin order dashboard.',
      highlights: [
        'Categorized menu UX covering combos, daily tiffins, momos, and regional specialties.',
        'Dedicated admin.html management interface backed by server.js.',
        'Fast mobile-first checkout flow designed for local customer conversions.'
      ]
    },
    {
      slug: 'tictactoe',
      name: 'Tic Tac Toe & Game UIs',
      shortStack: 'JS · STITCH UI',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Stitch UI Design'],
      year: '2025',
      img: './assets/tictactoe.webp',
      repo: 'https://github.com/Harshmarodia/TIC-TAC-TOE',
      summary: 'Multi-mode interactive 3x3 JavaScript engine (Easy, Hard AI, Pass & Play) alongside an Indian street-themed endless runner mobile game UI flow designed in Stitch.',
      architecture: 'Pure vanilla JavaScript state machine with separate mode engines (easy.js, Hardtic.js, playvsplay.js) plus high-contrast game screen flows.',
      highlights: [
        'Instant move validation, win-line detection, and draw state handling.',
        'Three distinct game modes including unbeatable Hard AI logic.',
        'Designed endless runner mobile game screens and UI flow using Stitch.'
      ]
    },
    {
      slug: 'ecommerce',
      name: 'RealLOOK Shopify Storefront',
      shortStack: 'SHOPIFY · BOOKING UX',
      stack: ['Shopify', 'Appointment Booking', 'Storefront UX', 'Navigation Architecture'],
      year: '2024–2025',
      img: './assets/ecommerce.webp',
      gallery: [
        { img: './assets/ecommerce.webp', caption: '01 // RealLOOK Custom Shopify Storefront' },
        { img: './assets/ecommerce-booking.webp', caption: '02 // Integrated Service Slot & Booking Confirmation' }
      ],
      repo: 'https://github.com/Harshmarodia',
      summary: 'Custom-built Shopify storefront (RealLOOK) featuring salon service catalogs, appointment time-slot scheduling, and conversion-focused UI/UX.',
      architecture: 'Structured collection hierarchy, product detail templates, appointment slot booking modal, and streamlined mobile cart flows.',
      highlights: [
        'Configured custom product & service booking flows with time-zone aware slot confirmation.',
        'Redesigned navigation and landing showcase emphasizing clear calls to action.',
        'Responsive storefront tuning across mobile and desktop viewports.'
      ]
    },
    {
      slug: 'blog',
      name: 'Coffee & Editorial Blogs',
      shortStack: 'WP · HTML/CSS/JS',
      stack: ['WordPress', 'WooCommerce', 'HTML5', 'CSS3', 'JavaScript'],
      year: '2023–2024',
      img: './assets/blog.webp',
      repo: 'https://github.com/Harshmarodia',
      summary: 'Multi-page responsive editorial blogs and WooCommerce coffee storytelling platform combining clean typography with fast semantic markup.',
      architecture: 'Combined custom HTML/CSS/JS multi-page site architecture with WordPress + WooCommerce catalog publishing.',
      highlights: [
        'Semantic HTML structure engineered for clean search indexing and speed.',
        'WooCommerce integration showcasing coffee varieties and brew guides.',
        'Mobile-first responsive reading experience across all article templates.'
      ]
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     1. CLOCK + TEXT SCRAMBLE TAGLINES + COPY EMAIL
     ========================================================= */
  function updateClocks() {
    const now = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour12: false
    });
    const [hh, mm, ss] = now.split(':');
    const istEl = $('#ist-clock');
    if (istEl) {
      istEl.innerHTML = `${hh}<span class="clock-colon">:</span>${mm}<span class="clock-colon">:</span>${ss} IST`;
    }
    const infoClock = $('#info-clock');
    if (infoClock) {
      infoClock.textContent = `${now} IST`;
    }
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-*';
  function scrambleText(el, finalText) {
    if (RM) {
      el.textContent = finalText;
      return;
    }
    let step = 0;
    clearInterval(el._scrTimer);
    el._scrTimer = setInterval(() => {
      el.textContent = [...finalText]
        .map((ch, idx) => {
          if (ch === ' ' || ch === '.') return ch;
          if (idx < step / 2) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      step += 1;
      if (step > finalText.length * 2) {
        clearInterval(el._scrTimer);
        el.textContent = finalText;
      }
    }, 24);
  }

  const TAGLINES = [
    'SYSTEMS OVER NOISE.',
    'AI + FULL-STACK AT ZIU.',
    'CODE THAT SHIPS CLEAN.',
    'AHMEDABAD TO PRODUCTION.'
  ];
  let taglineIdx = 0;
  const taglineEl = $('#tagline-text');
  $('#tagline-pill')?.addEventListener('click', () => {
    taglineIdx = (taglineIdx + 1) % TAGLINES.length;
    scrambleText(taglineEl, TAGLINES[taglineIdx]);
  });
  if (!RM) {
    setInterval(() => {
      taglineIdx = (taglineIdx + 1) % TAGLINES.length;
      if (taglineEl) scrambleText(taglineEl, TAGLINES[taglineIdx]);
    }, 6000);
  }

  function copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(email).catch(() => fallbackCopy(email));
    }
    fallbackCopy(email);
    return Promise.resolve();
  }
  function fallbackCopy(txt) {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
  }

  const copyBtn = $('#btn-copy-email');
  copyBtn?.addEventListener('click', () => {
    const email = copyBtn.dataset.email;
    copyEmail(email).then(() => {
      const state = $('#copy-email-state');
      state.textContent = 'COPIED ✓';
      setTimeout(() => { state.textContent = 'COPY'; }, 2000);
    });
  });

  /* =========================================================
     2. FIXED MENU, EXPAND PANEL & SCROLL COLLAPSE
     ========================================================= */
  const fixedMenu = $('#fixed-menu');
  const btnExpand = $('#btn-expand');
  const menuExpanded = $('#menu-expanded');
  const btnMenuToggle = $('#btn-menu-toggle');
  let isExpanded = false;

  function setExpanded(next) {
    isExpanded = next;
    fixedMenu.classList.toggle('is-expanded', isExpanded);
    menuExpanded.classList.toggle('is-open', isExpanded);
    btnExpand.setAttribute('aria-expanded', String(isExpanded));
    scrambleText(btnExpand, isExpanded ? 'MINIMIZE' : 'EXPAND');
    if (isExpanded) {
      fixedMenu.classList.remove('is-scroll-collapsed');
      fixedMenu.classList.add('is-mobile-open');
    }
  }

  btnExpand?.addEventListener('click', () => setExpanded(!isExpanded));
  $('#btn-close-expand')?.addEventListener('click', () => setExpanded(false));

  btnMenuToggle?.addEventListener('click', () => {
    if (window.innerWidth <= 860) {
      const open = fixedMenu.classList.toggle('is-mobile-open');
      btnMenuToggle.setAttribute('aria-expanded', String(open));
      btnMenuToggle.textContent = open ? 'CLOSE' : 'MENU';
    } else {
      fixedMenu.classList.remove('is-scroll-collapsed');
    }
  });

  let currentRoute = 'home';
  addEventListener('scroll', () => {
    if (window.innerWidth > 860 && currentRoute !== 'home' && !isExpanded) {
      fixedMenu.classList.toggle('is-scroll-collapsed', window.scrollY > 90);
    }
  }, { passive: true });

  /* =========================================================
     3. ROUTER & CASE STUDY RENDERING
     ========================================================= */
  const veil = $('#pt-veil');
  const veilLabel = $('#pt-veil-label');
  const holdWrap = $('#btn-hold-carousel');

  function renderCaseStudy(slug) {
    const pIdx = PROJECTS.findIndex(p => p.slug === slug);
    const p = PROJECTS[pIdx >= 0 ? pIdx : 0];
    const next1 = PROJECTS[(pIdx + 1) % PROJECTS.length];
    const next2 = PROJECTS[(pIdx + 2) % PROJECTS.length];

    $('#case-container').innerHTML = `
      <div class="case-hero">
        <div class="case-hero-bar">
          <span>${p.year} // CASE STUDY</span>
          <strong>${p.name}</strong>
          <a href="#work" data-route="work" class="mini-btn">&lt; ALL WORK</a>
        </div>
        <div class="case-hero-media">
          <img src="${p.img}" alt="${p.name} interface preview">
        </div>
      </div>

      <div class="case-grid">
        <div class="white-card">
          <div class="white-band">
            <div class="band-label">About the Project</div>
            <h2 style="font-family:var(--display);font-size:1.45rem;margin-bottom:8px">${p.name}</h2>
            <p>${p.summary}</p>
          </div>
          <div class="white-band">
            <div class="band-label">Architecture &amp; Engineering</div>
            <p style="color:var(--ink-muted)">${p.architecture}</p>
          </div>
          <div class="white-band">
            <div class="band-label">Destination</div>
            <a href="${p.repo}" target="_blank" rel="noopener" class="cta-dark-btn">VIEW REPOSITORY ON GITHUB &gt;</a>
          </div>
        </div>

        <div class="white-card">
          <div class="white-band">
            <div class="band-label">Timeline &amp; Author</div>
            <p><strong>${p.year}</strong> · Built by Harsh Marodia (Ahmedabad)</p>
          </div>
          <div class="white-band">
            <div class="band-label">Technologies</div>
            <div class="skills-wrap">${p.stack.map(s => `<span class="skill-pill">${s}</span>`).join('')}</div>
          </div>
          <div class="white-band">
            <div class="band-label">Key Deliverables</div>
            <ul class="band-list">${p.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
          </div>
        </div>
      </div>

      ${p.gallery ? `
        <div class="case-gallery-grid">
          ${p.gallery.map(g => `
            <figure class="case-gallery-card">
              <img src="${g.img}" alt="${g.caption}" loading="lazy">
              <figcaption class="case-gallery-cap">${g.caption}</figcaption>
            </figure>
          `).join('')}
        </div>
      ` : ''}

      <div style="padding-top:16px;border-top:1px solid var(--line-light)">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="upper" style="color:var(--turmeric)">More Work</span>
          <a href="#work" data-route="work" class="mini-btn is-accent">VIEW ALL WORK &gt;</a>
        </div>
        <div class="more-work-grid">
          ${[next1, next2].map(nx => `
            <a href="#work/${nx.slug}" data-route="case:${nx.slug}" class="work-feed-card" data-cursor="VIEW">
              <div class="work-feed-img"><img src="${nx.img}" alt="${nx.name}" loading="lazy"></div>
              <div class="work-feed-meta">
                <div><h3>${nx.name}</h3><p>${nx.shortStack}</p></div>
                <span>${nx.year}</span>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function navigateTo(target, pushHash = true) {
    let viewKey = target;
    let caseSlug = null;

    if (target.startsWith('case:')) {
      viewKey = 'case';
      caseSlug = target.split(':')[1];
    } else if (target.startsWith('work/')) {
      viewKey = 'case';
      caseSlug = target.split('/')[1];
    }

    const valid = ['home', 'work', 'case', 'terminal', 'info', 'archive', 'contact'];
    if (!valid.includes(viewKey)) viewKey = 'home';

    setExpanded(false);
    fixedMenu.classList.remove('is-mobile-open', 'is-scroll-collapsed');
    if (btnMenuToggle) {
      btnMenuToggle.setAttribute('aria-expanded', 'false');
      btnMenuToggle.textContent = 'MENU';
    }

    const executeSwitch = () => {
      currentRoute = viewKey;
      if (viewKey === 'case') renderCaseStudy(caseSlug || PROJECTS[0].slug);

      $$('.view').forEach(v => v.classList.toggle('is-active', v.id === `view-${viewKey}`));

      const activeNavRoute = viewKey === 'case' ? 'work' : viewKey;
      $$('.nav-link').forEach(a => a.classList.toggle('is-active', a.dataset.route === activeNavRoute));

      holdWrap?.classList.toggle('is-hidden', viewKey !== 'home');

      if (viewKey !== 'home') {
        exitCarouselMode();
      }

      if (pushHash) {
        const nextHash = viewKey === 'case' ? `#work/${caseSlug}` : `#${viewKey}`;
        if (location.hash !== nextHash) history.replaceState(null, '', nextHash);
      }

      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    if (RM || currentRoute === viewKey && viewKey !== 'case') {
      executeSwitch();
      return;
    }

    veilLabel.textContent = `LOADING // ${viewKey.toUpperCase()}`;
    veil.classList.add('is-active');
    setTimeout(() => {
      executeSwitch();
      requestAnimationFrame(() => veil.classList.remove('is-active'));
    }, 220);
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('[data-route]');
    if (!link) return;
    e.preventDefault();
    navigateTo(link.dataset.route);
  });

  function syncFromHash() {
    const raw = location.hash.replace(/^#/, '');
    if (!raw) return;
    navigateTo(raw, false);
  }
  addEventListener('hashchange', syncFromHash);

  /* =========================================================
     4. HOME SELECTED WORK AUTOPLAY SWEEP & BACKGROUND
     ========================================================= */
  const swRowsEl = $('#sw-rows');
  const bgStageEl = $('#hero-bg-stage');
  let activeWorkIdx = 0;
  let sweepProgress = 0;
  let sweepPaused = false;

  swRowsEl.innerHTML = PROJECTS.map((p, idx) => `
    <div class="sw-row${idx === 0 ? ' is-active' : ''}" data-idx="${idx}" data-cursor="VIEW">
      <div class="sw-layer sw-layer--base">
        <span class="sw-name"><span>0${idx + 1}</span><span>${p.name}</span></span>
        <span class="sw-stack">${p.shortStack}</span>
        <span class="sw-year">${p.year}</span>
      </div>
      <div class="sw-layer sw-layer--invert" aria-hidden="true">
        <span class="sw-name"><span>0${idx + 1}</span><span>${p.name}</span></span>
        <span class="sw-stack">${p.shortStack}</span>
        <span class="sw-year">${p.year}</span>
      </div>
    </div>
  `).join('');

  bgStageEl.innerHTML = PROJECTS.map((p, idx) => `
    <div class="hero-bg-slide${idx === 0 ? ' is-current' : ''}" style="background-image:url('${p.img}')"></div>
  `).join('');

  const swRows = $$('.sw-row', swRowsEl);
  const bgSlides = $$('.hero-bg-slide', bgStageEl);

  function setActiveWork(idx) {
    activeWorkIdx = idx;
    sweepProgress = 0;
    swRows.forEach((r, i) => {
      r.classList.toggle('is-active', i === idx);
      r.style.setProperty('--prog', i === idx ? '0%' : '0%');
    });
    bgSlides.forEach((s, i) => s.classList.toggle('is-current', i === idx));
  }

  swRows.forEach((row, idx) => {
    row.addEventListener('mouseenter', () => {
      sweepPaused = true;
      setActiveWork(idx);
      row.style.setProperty('--prog', '100%');
    });
    row.addEventListener('mouseleave', () => {
      sweepPaused = false;
      sweepProgress = 25;
    });
    row.addEventListener('click', () => {
      navigateTo(`case:${PROJECTS[idx].slug}`);
    });
  });

  let lastFrame = performance.now();
  function tickSweep(now) {
    const dt = now - lastFrame;
    lastFrame = now;
    if (currentRoute === 'home' && !sweepPaused && !$('#view-home').classList.contains('is-carousel-solid')) {
      sweepProgress += (dt / 6500) * 100;
      if (sweepProgress >= 100) {
        setActiveWork((activeWorkIdx + 1) % PROJECTS.length);
      } else {
        swRows[activeWorkIdx].style.setProperty('--prog', `${sweepProgress.toFixed(2)}%`);
      }
    }
    requestAnimationFrame(tickSweep);
  }
  requestAnimationFrame(tickSweep);

  /* =========================================================
     5. HOME GENERATIVE BANDHANI DOT-WAVE CANVAS (#hero-canvas)
     ========================================================= */
  const heroCanvas = $('#hero-canvas');
  const hctx = heroCanvas.getContext('2d');
  let hw = 0, hh = 0, mx = -999, my = -999, phase = 0;

  function resizeHeroCanvas() {
    hw = heroCanvas.width = heroCanvas.offsetWidth;
    hh = heroCanvas.height = heroCanvas.offsetHeight;
  }
  resizeHeroCanvas();
  addEventListener('resize', resizeHeroCanvas);

  addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    const fxRoot = $('#esc-fx');
    if (fxRoot) {
      fxRoot.style.setProperty('--fx-x', `${mx}px`);
      fxRoot.style.setProperty('--fx-y', `${my}px`);
    }
    const lens = $('#fx-lens');
    if (lens) {
      lens.style.left = `${mx}px`;
      lens.style.top = `${my}px`;
    }
    const tag = $('#cursor-tag');
    if (tag) {
      tag.style.left = `${mx}px`;
      tag.style.top = `${my}px`;
    }
  });

  document.addEventListener('mouseover', e => {
    const tag = $('#cursor-tag');
    if (!tag) return;
    const hit = e.target.closest('[data-cursor]');
    if (hit) {
      tag.textContent = hit.dataset.cursor;
      tag.classList.add('is-visible');
    } else {
      tag.classList.remove('is-visible');
    }
  });

  function drawHeroDots() {
    if (currentRoute === 'home' && !RM) {
      phase += 0.022;
      hctx.clearRect(0, 0, hw, hh);
      const spacing = 38;
      for (let y = spacing / 2; y < hh; y += spacing) {
        for (let x = spacing / 2; x < hw; x += spacing) {
          const dist = Math.hypot(x - mx, y - my);
          const influence = Math.max(0, 1 - dist / 210);
          const wave = Math.sin(phase + x * 0.012 + y * 0.012) * 0.5 + 0.5;
          const r = 1.2 + wave * 1.4 + influence * 6.5;
          if (influence > 0.35) {
            hctx.fillStyle = 'rgba(230, 0, 126, 0.78)';
          } else if (influence > 0.05) {
            hctx.fillStyle = 'rgba(245, 183, 0, 0.58)';
          } else {
            hctx.fillStyle = 'rgba(245, 183, 0, 0.16)';
          }
          hctx.beginPath();
          hctx.arc(x, y, r, 0, Math.PI * 2);
          hctx.fill();
        }
      }
    }
    requestAnimationFrame(drawHeroDots);
  }
  requestAnimationFrame(drawHeroDots);

  /* =========================================================
     6. CLICK & HOLD CAROUSEL MODE
     ========================================================= */
  const viewHome = $('#view-home');
  const holdFg = $('#hold-fg');
  const carouselTrack = $('#carousel-track');
  const carouselViewport = $('#carousel-viewport');
  let holdTimer = null;
  let holdStart = 0;
  let carouselX = 0;

  carouselTrack.innerHTML = PROJECTS.map(p => `
    <article class="carousel-card" data-slug="${p.slug}">
      <div class="carousel-card-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="carousel-card-cap">
        <strong>${p.name}</strong>
        <span>${p.year}</span>
        <span>${p.shortStack}</span>
      </div>
    </article>
  `).join('');

  function enterCarouselMode() {
    viewHome.classList.add('is-carousel-solid');
    $('#carousel-stage').setAttribute('aria-hidden', 'false');
    holdWrap.classList.remove('is-holding');
    holdFg.style.setProperty('--dash', '94.2');
    carouselX = 0;
    carouselTrack.style.transform = 'translateX(0px)';
  }

  function exitCarouselMode() {
    viewHome.classList.remove('is-carousel-solid');
    $('#carousel-stage').setAttribute('aria-hidden', 'true');
  }

  function startHold() {
    if (viewHome.classList.contains('is-carousel-solid')) {
      exitCarouselMode();
      return;
    }
    holdStart = performance.now();
    holdWrap.classList.add('is-holding');
    const tickHold = now => {
      const p = Math.min(1, (now - holdStart) / 950);
      holdFg.style.setProperty('--dash', String(94.2 * (1 - p)));
      if (p >= 1) {
        enterCarouselMode();
        return;
      }
      holdTimer = requestAnimationFrame(tickHold);
    };
    holdTimer = requestAnimationFrame(tickHold);
  }

  function cancelHold() {
    if (holdTimer) cancelAnimationFrame(holdTimer);
    holdTimer = null;
    holdWrap.classList.remove('is-holding');
    holdFg.style.setProperty('--dash', '94.2');
  }

  holdWrap?.addEventListener('pointerdown', startHold);
  addEventListener('pointerup', cancelHold);
  holdWrap?.addEventListener('pointerleave', cancelHold);
  $('#btn-exit-carousel')?.addEventListener('click', exitCarouselMode);

  let isDragging = false, dragStartX = 0, dragBaseX = 0, dragMoved = false;
  carouselViewport?.addEventListener('pointerdown', e => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragBaseX = carouselX;
    carouselViewport.classList.add('is-dragging');
  });

  addEventListener('pointermove', e => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) dragMoved = true;
    const maxPull = Math.max(0, carouselTrack.scrollWidth - window.innerWidth + 400);
    carouselX = Math.max(-maxPull, Math.min(0, dragBaseX + dx));
    carouselTrack.style.transform = `translateX(${carouselX}px)`;
  });

  addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    carouselViewport.classList.remove('is-dragging');
  });

  carouselViewport?.addEventListener('wheel', e => {
    if (!viewHome.classList.contains('is-carousel-solid')) return;
    e.preventDefault();
    const maxPull = Math.max(0, carouselTrack.scrollWidth - window.innerWidth + 400);
    carouselX = Math.max(-maxPull, Math.min(0, carouselX - (e.deltaY + e.deltaX)));
    carouselTrack.style.transform = `translateX(${carouselX}px)`;
  }, { passive: false });

  carouselTrack.addEventListener('click', e => {
    if (dragMoved) return;
    const card = e.target.closest('.carousel-card');
    if (card) navigateTo(`case:${card.dataset.slug}`);
  });

  /* =========================================================
     7. WORK INDEX STICKY SCROLL-SPY & FEED
     ========================================================= */
  const workIndexEl = $('#work-index-list');
  const workFeedEl = $('#work-feed');

  workIndexEl.innerHTML = `
    <div class="work-index-head"><span>Year</span><span>Project</span><span style="text-align:right">Stack</span></div>
    ${PROJECTS.map((p, idx) => `
      <div class="work-index-row${idx === 0 ? ' is-active' : ''}" data-idx="${idx}" data-slug="${p.slug}">
        <span>${p.year}</span>
        <span class="wi-name">${p.name}</span>
        <span class="wi-stack">${p.shortStack}</span>
      </div>
    `).join('')}
  `;

  workFeedEl.innerHTML = PROJECTS.map((p, idx) => `
    <article class="work-feed-card" id="feed-${p.slug}" data-idx="${idx}" data-route="case:${p.slug}" data-cursor="VIEW">
      <div class="work-feed-img"><img src="${p.img}" alt="${p.name} preview" loading="lazy"></div>
      <div class="work-feed-meta">
        <div>
          <h3>${p.name}</h3>
          <p>${p.summary}</p>
        </div>
        <span class="mini-btn is-accent">CASE STUDY &gt;</span>
      </div>
    </article>
  `).join('');

  const workRows = $$('.work-index-row', workIndexEl);
  workRows.forEach(row => {
    row.addEventListener('click', () => navigateTo(`case:${row.dataset.slug}`));
  });

  const workObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const idx = Number(entry.target.dataset.idx);
      workRows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
    });
  }, { threshold: 0.45 });
  $$('.work-feed-card', workFeedEl).forEach(card => workObserver.observe(card));

  /* =========================================================
     8. ARCHIVE & LIGHTBOX MODAL
     ========================================================= */
  const archiveGrid = $('#archive-grid');
  const lightbox = $('#lightbox');
  let lbIdx = 0;

  const ARCHIVE_ITEMS = [
    { name: 'MotoBuddy · Hero Landing Page', year: '2025–2026', img: './assets/motobuddy.webp' },
    { name: 'MotoBuddy · Expert AI Assistant', year: '2025–2026', img: './assets/motobuddy-ai.webp' },
    { name: 'Library System · Admin Dashboard', year: '2025', img: './assets/library.webp' },
    { name: 'RealLOOK · Shopify Storefront', year: '2024–2025', img: './assets/ecommerce.webp' },
    { name: 'RealLOOK · Booking Confirmation', year: '2024–2025', img: './assets/ecommerce-booking.webp' },
    { name: 'Tic Tac Toe · Hard Mode Board', year: '2025', img: './assets/tictactoe.webp' },
    { name: 'Momo Express · Cloud Kitchen', year: '2026', img: './assets/momo-express.webp' },
    { name: 'Coffee & Editorial Blogs', year: '2023–2024', img: './assets/blog.webp' }
  ];

  archiveGrid.innerHTML = ARCHIVE_ITEMS.map((p, idx) => `
    <figure class="archive-item" data-idx="${idx}" data-cursor="INSPECT">
      <div class="archive-img"><img src="${p.img}" alt="${p.name} UI preview" loading="lazy"></div>
      <figcaption class="archive-cap"><strong>${p.name}</strong><span>${p.year}</span></figcaption>
    </figure>
  `).join('');

  function openLightbox(idx) {
    lbIdx = (idx + ARCHIVE_ITEMS.length) % ARCHIVE_ITEMS.length;
    const item = ARCHIVE_ITEMS[lbIdx];
    $('#lb-title').textContent = `${item.name} // ${item.year}`;
    $('#lb-img').src = item.img;
    $('#lb-img').alt = item.name;
    lightbox.classList.add('is-open');
  }

  archiveGrid.addEventListener('click', e => {
    const item = e.target.closest('.archive-item');
    if (item) openLightbox(Number(item.dataset.idx));
  });
  $('#lb-prev').addEventListener('click', () => openLightbox(lbIdx - 1));
  $('#lb-next').addEventListener('click', () => openLightbox(lbIdx + 1));
  $('#lb-close').addEventListener('click', () => lightbox.classList.remove('is-open'));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.classList.remove('is-open');
  });

  /* =========================================================
     9. INTERACTIVE ESC EFFECTS ENGINE (100% Free Canvas + CSS)
     ========================================================= */
  const escFx = $('#esc-fx');
  const fxBadge = $('#fx-badge');
  const fxCanvas = $('#fx-canvas');
  const fctx = fxCanvas.getContext('2d');
  let fxMode = 0;
  let fxW = 0, fxH = 0;

  const FX_NAMES = [
    '',
    'FX 01 // FILM GRAIN + SPOTLIGHT',
    'FX 02 // MATRIX PIXELS + INVERT LENS',
    'FX 03 // INFRARED BANDHANI PASS'
  ];

  function resizeFxCanvas() {
    fxW = fxCanvas.width = window.innerWidth;
    fxH = fxCanvas.height = window.innerHeight;
  }
  resizeFxCanvas();
  addEventListener('resize', resizeFxCanvas);

  function cycleFxMode() {
    fxMode = (fxMode + 1) % 4;
    escFx.setAttribute('data-mode', String(fxMode));
    escFx.classList.toggle('is-on', fxMode > 0);
    fxBadge.textContent = fxMode > 0 ? `${FX_NAMES[fxMode]} [PRESS ESC]` : 'FX OFF';
    fxBadge.classList.add('is-on');
    clearTimeout(fxBadge._t);
    if (fxMode === 0) {
      fxBadge._t = setTimeout(() => fxBadge.classList.remove('is-on'), 1400);
    }
  }

  $('#btn-esc-fx')?.addEventListener('click', cycleFxMode);

  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (lightbox.classList.contains('is-open')) {
      lightbox.classList.remove('is-open');
      return;
    }
    if (isExpanded) {
      setExpanded(false);
      return;
    }
    if (viewHome.classList.contains('is-carousel-solid')) {
      exitCarouselMode();
      return;
    }
    if (window.innerWidth > 860) cycleFxMode();
  });

  function drawFxLoop() {
    if (fxMode > 0 && !RM) {
      fctx.clearRect(0, 0, fxW, fxH);
      if (fxMode === 1) {
        for (let i = 0; i < 110; i++) {
          fctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(245,183,0,0.06)';
          fctx.fillRect(Math.random() * fxW, Math.random() * fxH, 2, 2);
        }
      } else if (fxMode === 2) {
        const cell = 36;
        fctx.fillStyle = 'rgba(245, 183, 0, 0.08)';
        for (let y = 0; y < fxH; y += cell) {
          for (let x = 0; x < fxW; x += cell) {
            if (Math.hypot(x - mx, y - my) < 220) {
              fctx.fillRect(x, y, 4, 4);
            }
          }
        }
      }
    }
    requestAnimationFrame(drawFxLoop);
  }
  requestAnimationFrame(drawFxLoop);

  /* =========================================================
     10. INTERACTIVE DEVELOPER TERMINAL + CONFETTI
     ========================================================= */
  const termOut = $('#term-out');
  const termIn = $('#term-in');
  const termChips = $('#term-chips');
  const cmdHistory = [];
  let histPos = -1;

  function confettiBurst() {
    const colors = ['#F5B700', '#E6007E', '#16A34A', '#FFFFFF'];
    for (let i = 0; i < 60; i++) {
      const dot = document.createElement('span');
      dot.className = 'confetti-dot';
      dot.style.background = colors[i % colors.length];
      dot.style.left = `${window.innerWidth / 2}px`;
      dot.style.top = `${window.innerHeight / 2}px`;
      document.body.appendChild(dot);
      const angle = Math.random() * Math.PI * 2;
      const dist = 140 + Math.random() * 340;
      dot.animate([
        { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist + 180}px) scale(0) rotate(240deg)`, opacity: 0 }
      ], {
        duration: 1100 + Math.random() * 500,
        easing: 'cubic-bezier(.2,.8,.3,1)'
      }).onfinish = () => dot.remove();
    }
  }

  const TERM_CMDS = {
    help: () => 'Available: whoami, ziu, skills, projects, seo, github, contact, sudo hire harsh, clear',
    whoami: () => 'Harsh Marodia — Full-Stack Software Developer & AI Developer Intern at ZIU.\nLocation: Ahmedabad, Gujarat, India | Education: BCA (GLS, 2023–2026).',
    ziu: () => '<span class="cmd-ok">LIVE ROLE</span>: <span class="cmd-hi">AI Developer Intern @ ZIU</span> (Nov to Present)\nBuilding applied AI integrations & production full-stack workflows.',
    skills: () => 'Languages  : C++, Java, Dart, JavaScript, PHP\nFrameworks : Flutter, Node.js, Express\nDatabases  : MongoDB, MySQL\nAlso       : Data Structures & Algorithms, Technical SEO, Shopify, WordPress',
    projects: () => PROJECTS.map((p, i) => `${i + 1}. ${p.name} [${p.shortStack}] -> ${p.repo}`).join('\n'),
    seo: () => 'Miskon International (04/2024 – 06/2024) | Ahmedabad\nOn-page SEO, keyword architecture & site performance -> +15% organic traffic.',
    github: () => 'GitHub: https://github.com/Harshmarodia\nRepos : Vehicle-Service-App, library-management-system, momo-express, TIC-TAC-TOE',
    contact: () => 'Email   : harshmarodia1207@gmail.com\nPhone   : +91 7461900381\nLinkedIn: https://www.linkedin.com/in/harsh-marodia-297aa63b9',
    'sudo hire harsh': () => {
      confettiBurst();
      return '<span class="cmd-ok">PERMISSION GRANTED.</span> Offer ready! Reach out at <span class="cmd-hi">harshmarodia1207@gmail.com</span>.';
    },
    clear: () => {
      termOut.innerHTML = '';
      return null;
    }
  };

  function runTerminalCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    cmdHistory.unshift(cmd);
    histPos = -1;
    const safeCmd = cmd.replace(/</g, '&lt;');
    termOut.innerHTML += `<span class="cmd-echo">$ ${safeCmd}</span>\n`;
    const res = TERM_CMDS[cmd]
      ? TERM_CMDS[cmd]()
      : `command not found: ${safeCmd}. Type <span class="cmd-hi">help</span> to list commands.`;
    if (res !== null) termOut.innerHTML += `${res}\n\n`;
    termOut.scrollTop = termOut.scrollHeight;
  }

  termIn?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      runTerminalCmd(termIn.value);
      termIn.value = '';
    } else if (e.key === 'ArrowUp' && cmdHistory.length) {
      e.preventDefault();
      histPos = Math.min(cmdHistory.length - 1, histPos + 1);
      termIn.value = cmdHistory[histPos];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      histPos = Math.max(-1, histPos - 1);
      termIn.value = histPos >= 0 ? cmdHistory[histPos] : '';
    }
  });

  Object.keys(TERM_CMDS).forEach(k => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'term-chip';
    btn.textContent = k;
    btn.addEventListener('click', () => runTerminalCmd(k));
    termChips.appendChild(btn);
  });
  runTerminalCmd('help');

  /* =========================================================
     11. FREE ZERO-BACKEND CONTACT FORM HANDLER
     ========================================================= */
  $('#contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#f-name').value.trim();
    const org = $('#f-org').value.trim();
    const email = $('#f-email').value.trim();
    const type = $('#f-type').value;
    const timeline = $('#f-timeline').value;
    const msg = $('#f-msg').value.trim();

    const bodyText = `Hi Harsh,\n\nName: ${name}\nOrganization: ${org || 'N/A'}\nReply Email: ${email}\nInquiry Type: ${type}\nTimeline: ${timeline}\n\nMessage:\n${msg}`;
    copyEmail(bodyText);

    const status = $('#form-status');
    status.textContent = 'Brief copied to clipboard & opening email client ✓';
    status.style.color = '#0E3B2C';

    const mailto = `mailto:harshmarodia1207@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${type} — ${name}`)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailto;
  });

  /* Initialize hash route on load */
  syncFromHash();
})();
