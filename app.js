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
      summary: 'Final-year team project (Team of 3): On-demand vehicle servicing & AI breakdown assistance platform connecting vehicle owners with mechanics.',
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
      summary: 'Web-based system built to digitize library record management with a centralized admin dashboard for book inventory and member rentals.',
      architecture: 'PHP server-side backend connected to a normalized MySQL database, engineered and tested in XAMPP with dedicated admin and member workflows.',
      highlights: [
        'Centralized catalog interface with real-time book issuance and return tracking.',
        'Normalized relational MySQL database connectivity and role-based dashboards.',
        'Built responsive multi-device UI for librarians and student members.'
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

  const REEL_FRAMES = [
    { slug: 'motobuddy', name: 'MotoBuddy · Hero Landing', stack: 'FLUTTER · NODE · AI', year: '2025–2026', img: './assets/motobuddy.webp' },
    { slug: 'motobuddy', name: 'MotoBuddy · Expert AI Chat', stack: 'AI ASSISTANT · DISPATCH', year: '2025–2026', img: './assets/motobuddy-ai.webp' },
    { slug: 'library', name: 'Library · Admin Dashboard', stack: 'PHP · MYSQL · XAMPP', year: '2025', img: './assets/library.webp' },
    { slug: 'ecommerce', name: 'RealLOOK · Shopify Store', stack: 'SHOPIFY · UX DESIGN', year: '2024–2025', img: './assets/ecommerce.webp' },
    { slug: 'ecommerce', name: 'RealLOOK · Slot Booking', stack: 'BOOKING FLOW · MODAL', year: '2024–2025', img: './assets/ecommerce-booking.webp' },
    { slug: 'tictactoe', name: 'Tic Tac Toe · Hard Mode', stack: 'JAVASCRIPT · GAME', year: '2025', img: './assets/tictactoe.webp' },
    { slug: 'blog', name: 'Coffee & Editorial Blogs', stack: 'WORDPRESS · HTML/CSS', year: '2023–2024', img: './assets/blog.webp' }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* =========================================================
     1. CINEMATIC PRELOADER CURTAIN (00 -> 100)
     ========================================================= */
  const bootCurtain = $('#boot-curtain');
  const bootNum = $('#boot-num');
  const bootBar = $('#boot-bar-fill');
  if (bootCurtain) {
    let pct = 0;
    const stepTime = RM ? 1 : 18;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + (RM ? 100 : Math.ceil(Math.random() * 14)));
      bootNum.textContent = String(pct).padStart(2, '0');
      bootBar.style.width = `${pct}%`;
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => bootCurtain.classList.add('is-done'), RM ? 0 : 180);
      }
    }, stepTime);
  }

  /* =========================================================
     2. DUAL-LAYER SPRING CURSOR & MAGNETIC BUTTONS
     ========================================================= */
  const curDot = $('#cur-dot');
  const curRing = $('#cur-ring');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  if (fine && window.innerWidth > 860 && curDot && curRing) {
    addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      curDot.style.transform = `translate(${mx}px, ${my}px)`;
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
    });

    document.addEventListener('mouseover', e => {
      const hit = e.target.closest('[data-cursor]');
      if (hit) {
        curRing.textContent = hit.dataset.cursor;
        curRing.classList.add('is-labeled');
      } else {
        curRing.textContent = '';
        curRing.classList.remove('is-labeled');
      }
    });

    (function cursorLoop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      curRing.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(cursorLoop);
    })();
  }

  function bindMagnetic(root = document) {
    if (!fine || RM) return;
    $$('.mag', root).forEach(el => {
      if (el._magBound) return;
      el._magBound = true;
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.22;
        const dy = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }
  bindMagnetic();

  function bindTiltCards(root = document) {
    if (!fine || RM) return;
    $$('.tilt-card', root).forEach(card => {
      if (card._tiltBound) return;
      card._tiltBound = true;
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* =========================================================
     3. LIVE IST CLOCK + SCRAMBLE TAGLINES + COPY EMAIL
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
    if (infoClock) infoClock.textContent = `${now} IST`;
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-*';
  function scrambleText(el, finalText) {
    if (!el) return;
    if (RM) { el.textContent = finalText; return; }
    let step = 0;
    clearInterval(el._scrTimer);
    el._scrTimer = setInterval(() => {
      el.textContent = [...finalText].map((ch, idx) => {
        if (ch === ' ' || ch === '.') return ch;
        if (idx < step / 2) return ch;
        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }).join('');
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

  function copyEmail(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt).catch(() => fallbackCopy(txt));
    }
    fallbackCopy(txt);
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
    copyEmail(copyBtn.dataset.email).then(() => {
      const state = $('#copy-email-state');
      state.textContent = 'COPIED ✓';
      setTimeout(() => { state.textContent = 'COPY'; }, 2000);
    });
  });

  /* =========================================================
     4. FIXED MENU, EXPAND DRAWER & SCROLL COLLAPSE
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
     5. ROUTER & CASE STUDY RENDERING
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
            <a href="${p.repo}" target="_blank" rel="noopener" class="cta-dark-btn mag">VIEW REPOSITORY ON GITHUB &gt;</a>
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
            <figure class="case-gallery-card tilt-card">
              <div class="case-gallery-card-media"><img src="${g.img}" alt="${g.caption}" loading="lazy"></div>
              <figcaption class="case-gallery-cap">${g.caption}</figcaption>
            </figure>
          `).join('')}
        </div>
      ` : ''}

      <div style="padding-top:16px;border-top:1px solid var(--line-light)">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="upper" style="color:var(--gold)">More Work</span>
          <a href="#work" data-route="work" class="mini-btn is-accent mag">VIEW ALL WORK &gt;</a>
        </div>
        <div class="more-work-grid">
          ${[next1, next2].map(nx => `
            <a href="#work/${nx.slug}" data-route="case:${nx.slug}" class="work-feed-card tilt-card" data-cursor="VIEW">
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
    bindMagnetic($('#case-container'));
    bindTiltCards($('#case-container'));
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
      if (viewKey !== 'home') exitCarouselMode();

      if (pushHash) {
        const nextHash = viewKey === 'case' ? `#work/${caseSlug}` : `#${viewKey}`;
        if (location.hash !== nextHash) history.replaceState(null, '', nextHash);
      }

      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    if (RM || (currentRoute === viewKey && viewKey !== 'case')) {
      executeSwitch();
      return;
    }

    veilLabel.textContent = `LOADING // ${viewKey.toUpperCase()}`;
    veil.classList.add('is-active');
    setTimeout(() => {
      executeSwitch();
      requestAnimationFrame(() => veil.classList.remove('is-active'));
    }, 200);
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
     6. HOME SELECTED WORK AUTOPLAY SWEEP & HERO CANVAS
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
      r.style.setProperty('--prog', '0%');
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
    row.addEventListener('click', () => navigateTo(`case:${PROJECTS[idx].slug}`));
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

  const heroCanvas = $('#hero-canvas');
  const hctx = heroCanvas.getContext('2d');
  let hw = 0, hh = 0, phase = 0;
  function resizeHeroCanvas() {
    hw = heroCanvas.width = heroCanvas.offsetWidth;
    hh = heroCanvas.height = heroCanvas.offsetHeight;
  }
  resizeHeroCanvas();
  addEventListener('resize', resizeHeroCanvas);

  function drawHeroDots() {
    if (currentRoute === 'home' && !RM && !$('#view-home').classList.contains('is-carousel-solid')) {
      phase += 0.02;
      hctx.clearRect(0, 0, hw, hh);
      const spacing = 40;
      for (let y = spacing / 2; y < hh; y += spacing) {
        for (let x = spacing / 2; x < hw; x += spacing) {
          const dist = Math.hypot(x - mx, y - my);
          const inf = Math.max(0, 1 - dist / 220);
          const wave = Math.sin(phase + x * 0.011 + y * 0.011) * 0.5 + 0.5;
          const r = 1.1 + wave * 1.2 + inf * 5.6;
          if (inf > 0.35) hctx.fillStyle = 'rgba(201, 46, 90, 0.72)';
          else if (inf > 0.05) hctx.fillStyle = 'rgba(229, 169, 59, 0.52)';
          else hctx.fillStyle = 'rgba(229, 169, 59, 0.13)';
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
     7. 3D MOVIE-REEL CAROUSEL (Drag Left = Back, Drag Right = Forward)
     ========================================================= */
  const viewHome = $('#view-home');
  const holdFg = $('#hold-fg');
  const carouselViewport = $('#carousel-viewport');
  const sprocketTop = $('#reel-sprocket-top');
  const sprocketBot = $('#reel-sprocket-bot');
  const reelCapTitle = $('#reel-cap-title');
  const reelCapStack = $('#reel-cap-stack');
  const reelCapYear = $('#reel-cap-year');
  const reelCounter = $('#reel-frame-counter');

  let reelCurrent = 0;   // animated continuous reel index
  let reelTarget = 0;    // target reel index (drag right decreases? Wait: see direction mapping below!)
  let reelVelocity = 0;
  let isReelDragging = false;
  let reelDragStartX = 0;
  let reelDragBaseTarget = 0;
  let reelDragMoved = false;
  let reelLastX = 0;
  let reelLastCenterIdx = 0;

  carouselViewport.innerHTML = REEL_FRAMES.map((f, idx) => `
    <article class="reel-card${idx === 0 ? ' is-center' : ''}" data-idx="${idx}" data-slug="${f.slug}">
      <div class="reel-frame-meta">
        <span>FRAME 0${idx + 1} // 35MM</span>
        <span>${f.year}</span>
      </div>
      <div class="carousel-card-img"><img src="${f.img}" alt="${f.name}" draggable="false" loading="lazy"></div>
    </article>
  `).join('');

  const reelCards = $$('.reel-card', carouselViewport);
  const N = REEL_FRAMES.length;

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function updateReelCaption(centerIdx) {
    const f = REEL_FRAMES[centerIdx];
    reelCapTitle.textContent = f.name;
    reelCapStack.textContent = f.stack;
    reelCapYear.textContent = f.year;
    reelCounter.textContent = `FRAME ${String(centerIdx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  }
  updateReelCaption(0);

  function renderReelFrame() {
    if (viewHome.classList.contains('is-carousel-solid')) {
      const diff = reelTarget - reelCurrent;
      reelVelocity = diff * 0.14;
      reelCurrent += reelVelocity;

      const cardW = reelCards[0]?.offsetWidth || 540;
      const spreadX = cardW * 0.68;

      const centerIdx = mod(Math.round(reelCurrent), N);
      if (centerIdx !== reelLastCenterIdx) {
        reelLastCenterIdx = centerIdx;
        updateReelCaption(centerIdx);
      }

      if (sprocketTop && sprocketBot) {
        const sx = `${(-reelCurrent * 140).toFixed(1)}px`;
        sprocketTop.style.setProperty('--sprocket-x', sx);
        sprocketBot.style.setProperty('--sprocket-x', sx);
      }

      reelCards.forEach((card, i) => {
        // Wrapped shortest distance in [-N/2, N/2]
        let d = mod(i - reelCurrent + N / 2, N) - N / 2;
        const absD = Math.abs(d);

        // Movie-reel depth:
        // Left side (d < 0) & right side (d > 0) recede cleanly into 3D Z-space behind center card
        // Dragging LEFT sends center card into the LEFT back stack (d < 0, deeper Z, smaller scale, monochrome)
        // Dragging RIGHT advances cards FORWARD out of the rear reel toward front center (scale 1, Z +40)
        const tx = d * spreadX;
        const tz = 40 - absD * 210;
        const ry = Math.max(-34, Math.min(34, -d * 18 - reelVelocity * 28));
        const sc = Math.max(0.56, 1 - absD * 0.17);
        const op = Math.max(0, 1 - absD * 0.3);
        const gray = Math.min(1, absD * 0.85);
        const bright = Math.max(0.42, 1 - absD * 0.25);

        card.style.transform = `translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        card.style.opacity = op.toFixed(3);
        card.style.zIndex = String(Math.round(50 - absD * 10));
        card.style.filter = `grayscale(${gray.toFixed(2)}) brightness(${bright.toFixed(2)})`;
        card.classList.toggle('is-center', absD < 0.45);
      });
    }
    requestAnimationFrame(renderReelFrame);
  }
  requestAnimationFrame(renderReelFrame);

  // Hold ring + quick-click friendly entry
  let holdTimer = null;
  let holdStart = 0;

  function enterCarouselMode() {
    viewHome.classList.add('is-carousel-solid');
    $('#carousel-stage').setAttribute('aria-hidden', 'false');
    holdWrap.classList.remove('is-holding');
    holdFg.style.setProperty('--dash', '100.5');
    reelTarget = activeWorkIdx;
    reelCurrent = activeWorkIdx;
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
      const p = Math.min(1, (now - holdStart) / 650);
      holdFg.style.setProperty('--dash', String(100.5 * (1 - p)));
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
    holdFg.style.setProperty('--dash', '100.5');
  }

  holdWrap?.addEventListener('pointerdown', startHold);
  addEventListener('pointerup', cancelHold);
  holdWrap?.addEventListener('pointerleave', cancelHold);
  $('#btn-exit-carousel')?.addEventListener('click', exitCarouselMode);

  // Drag physics:
  // Drag LEFT (dx < 0) => reelTarget += positive => active frame moves LEFT & recedes into BACK Z-depth!
  // Drag RIGHT (dx > 0) => reelTarget -= negative => rear frames come FORWARD to front center!
  carouselViewport?.addEventListener('pointerdown', e => {
    if (!viewHome.classList.contains('is-carousel-solid')) return;
    isReelDragging = true;
    reelDragMoved = false;
    reelDragStartX = e.clientX;
    reelLastX = e.clientX;
    reelDragBaseTarget = reelTarget;
    carouselViewport.classList.add('is-dragging');
    try { carouselViewport.setPointerCapture(e.pointerId); } catch (_) {}
  });

  addEventListener('pointermove', e => {
    if (!isReelDragging) return;
    const dx = e.clientX - reelDragStartX;
    const stepDx = e.clientX - reelLastX;
    reelLastX = e.clientX;
    if (Math.abs(dx) > 5) reelDragMoved = true;
    const pxPerCard = Math.max(200, (reelCards[0]?.offsetWidth || 500) * 0.48);
    reelTarget = reelDragBaseTarget - dx / pxPerCard;
    reelVelocity = -stepDx / pxPerCard;
  });

  function endReelDrag() {
    if (!isReelDragging) return;
    isReelDragging = false;
    carouselViewport.classList.remove('is-dragging');
    reelTarget = Math.round(reelTarget + Math.max(-0.5, Math.min(0.5, reelVelocity * 3)));
  }

  addEventListener('pointerup', endReelDrag);
  addEventListener('pointercancel', endReelDrag);

  carouselViewport?.addEventListener('wheel', e => {
    if (!viewHome.classList.contains('is-carousel-solid')) return;
    e.preventDefault();
    const delta = e.deltaY + e.deltaX;
    reelTarget += delta > 0 ? 1 : -1;
  }, { passive: false });

  $('#btn-reel-prev')?.addEventListener('click', () => { reelTarget -= 1; });
  $('#btn-reel-next')?.addEventListener('click', () => { reelTarget += 1; });
  $('#btn-reel-open')?.addEventListener('click', () => {
    const center = REEL_FRAMES[mod(Math.round(reelTarget), N)];
    navigateTo(`case:${center.slug}`);
  });

  carouselViewport?.addEventListener('click', e => {
    if (reelDragMoved) return;
    const card = e.target.closest('.reel-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const centerIdx = mod(Math.round(reelTarget), N);
    if (idx === centerIdx) {
      navigateTo(`case:${card.dataset.slug}`);
    } else {
      const shortest = mod(idx - reelTarget + N / 2, N) - N / 2;
      reelTarget += shortest;
    }
  });

  /* =========================================================
     8. WORK INDEX STICKY SCROLL-SPY & FEED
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
    <article class="work-feed-card tilt-card" id="feed-${p.slug}" data-idx="${idx}" data-route="case:${p.slug}" data-cursor="VIEW">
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
  bindTiltCards(workFeedEl);

  const workRows = $$('.work-index-row', workIndexEl);
  workRows.forEach(row => row.addEventListener('click', () => navigateTo(`case:${row.dataset.slug}`)));

  const workObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const idx = Number(entry.target.dataset.idx);
      workRows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
    });
  }, { threshold: 0.45 });
  $$('.work-feed-card', workFeedEl).forEach(card => workObserver.observe(card));

  /* =========================================================
     9. ARCHIVE & LIGHTBOX MODAL (7 Full-Fit Visuals)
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
    { name: 'Coffee & Editorial Blogs', year: '2023–2024', img: './assets/blog.webp' }
  ];

  archiveGrid.innerHTML = ARCHIVE_ITEMS.map((p, idx) => `
    <figure class="archive-item tilt-card" data-idx="${idx}" data-cursor="INSPECT">
      <div class="archive-img"><img src="${p.img}" alt="${p.name} UI preview" loading="lazy"></div>
      <figcaption class="archive-cap"><strong>${p.name}</strong><span>${p.year}</span></figcaption>
    </figure>
  `).join('');
  bindTiltCards(archiveGrid);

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
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('is-open'); });

  /* =========================================================
     10. INTERACTIVE ESC EFFECTS ENGINE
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
    'FX 03 // INFRARED LUT PASS'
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
    if (viewHome.classList.contains('is-carousel-solid')) {
      if (e.key === 'ArrowLeft') { reelTarget -= 1; return; }
      if (e.key === 'ArrowRight') { reelTarget += 1; return; }
    }
    if (e.key !== 'Escape') return;
    if (lightbox.classList.contains('is-open')) { lightbox.classList.remove('is-open'); return; }
    if (isExpanded) { setExpanded(false); return; }
    if (viewHome.classList.contains('is-carousel-solid')) { exitCarouselMode(); return; }
    if (window.innerWidth > 860) cycleFxMode();
  });

  function drawFxLoop() {
    if (fxMode > 0 && !RM) {
      fctx.clearRect(0, 0, fxW, fxH);
      if (fxMode === 1) {
        for (let i = 0; i < 110; i++) {
          fctx.fillStyle = i % 2 ? 'rgba(244,239,230,0.06)' : 'rgba(229,169,59,0.06)';
          fctx.fillRect(Math.random() * fxW, Math.random() * fxH, 2, 2);
        }
      } else if (fxMode === 2) {
        const cell = 36;
        fctx.fillStyle = 'rgba(229, 169, 59, 0.09)';
        for (let y = 0; y < fxH; y += cell) {
          for (let x = 0; x < fxW; x += cell) {
            if (Math.hypot(x - mx, y - my) < 220) fctx.fillRect(x, y, 4, 4);
          }
        }
      }
    }
    requestAnimationFrame(drawFxLoop);
  }
  requestAnimationFrame(drawFxLoop);

  /* =========================================================
     11. INTERACTIVE TERMINAL + CONFETTI
     ========================================================= */
  const termOut = $('#term-out');
  const termIn = $('#term-in');
  const termChips = $('#term-chips');
  const cmdHistory = [];
  let histPos = -1;

  function confettiBurst() {
    const colors = ['#E5A93B', '#C92E5A', '#2DBE7B', '#F4EFE6'];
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
      ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => dot.remove();
    }
  }

  const TERM_CMDS = {
    help: () => 'Available: whoami, ziu, skills, projects, seo, reel, github, contact, sudo hire harsh, clear',
    whoami: () => 'Harsh Marodia — Full-Stack Software Developer & AI Developer Intern at ZIU.\nLocation: Ahmedabad, Gujarat, India | Education: BCA (GLS, 2023–2026).',
    ziu: () => '<span class="cmd-ok">LIVE ROLE</span>: <span class="cmd-hi">AI Developer Intern @ ZIU</span> (Nov to Present)\nBuilding applied AI integrations & production full-stack workflows.',
    skills: () => 'Languages  : C++, Java, Dart, JavaScript, PHP\nFrameworks : Flutter, Node.js, Express\nDatabases  : MongoDB, MySQL\nTools      : ChatGPT, Gemini, Google Antigravity, Stitch, Google Analytics, Git',
    projects: () => PROJECTS.map((p, i) => `${i + 1}. ${p.name} [${p.shortStack}] -> ${p.repo}`).join('\n'),
    seo: () => 'Miskon International (04/2024 – 06/2024) | Ahmedabad\n3 months hands-on SEO training, keyword research & Google Analytics -> +15% organic traffic.',
    reel: () => {
      navigateTo('home');
      setTimeout(enterCarouselMode, 260);
      return '<span class="cmd-ok">LAUNCHING</span> 3D 35mm Movie Reel Carousel...';
    },
    github: () => 'GitHub: https://github.com/Harshmarodia\nRepos : Vehicle-Service-App, library-management-system, TIC-TAC-TOE',
    contact: () => 'Email   : harshmarodia1207@gmail.com\nPhone   : +91 7461900381\nLinkedIn: https://www.linkedin.com/in/harsh-marodia-297aa63b9',
    'sudo hire harsh': () => {
      confettiBurst();
      return '<span class="cmd-ok">PERMISSION GRANTED.</span> Offer ready! Reach out at <span class="cmd-hi">harshmarodia1207@gmail.com</span>.';
    },
    clear: () => { termOut.innerHTML = ''; return null; }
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
     12. ZERO-BACKEND CONTACT FORM HANDLER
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
    status.style.color = '#113226';

    const mailto = `mailto:harshmarodia1207@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${type} — ${name}`)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailto;
  });

  syncFromHash();
})();
