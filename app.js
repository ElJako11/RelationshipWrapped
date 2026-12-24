/**
 * ============================================================
 *  SWEET HOME: NUESTRO 2026 WRAPPED — LÓGICA INTERACTIVA
 * ============================================================
 *  Navegación tipo Stories, swipe móvil, contadores animados,
 *  partículas/confeti navideño, audio y descarga de póster.
 */

(function () {
  'use strict';

  const TOTAL_SLIDES = 9;
  let currentIndex = 0;
  let liveTimer = null;
  let counterAnimFrame = null;
  let toastTimeout = null;

  // Referencias DOM
  const appShell = document.getElementById('appShell');
  const progressBarsEl = document.getElementById('progressBars');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const slideCounter = document.getElementById('slideCounter');
  const tapPrev = document.getElementById('tapPrev');
  const tapNext = document.getElementById('tapNext');
  const startBtn = document.getElementById('startBtn');
  const replayBtn = document.getElementById('replayBtn');
  const saveBtn = document.getElementById('saveBtn');
  const audioEl = document.getElementById('bgAudio');
  const audioToggle = document.getElementById('audioToggle');
  const toastEl = document.getElementById('toast');
  const fxCanvas = document.getElementById('fxCanvas');

  // Iconos SVG minimalistas reutilizables
  const ICONS = {
    river: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`,
    tree: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 6 10h4l-5 7h14l-5-7h4L12 2z"/><path d="M12 17v5"/></svg>`,
    bazar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1"/><circle cx="12" cy="12" r="3"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z"/><path d="M12 16s-3-1.8-3-3.7a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1C15 14.2 12 16 12 16z"/></svg>`,
    // Pixel art Minecraft (Torre cozy)
    minecraft: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges">
      <rect x="4" y="2" width="2" height="2" fill="#95d5b2"/>
      <rect x="7" y="2" width="2" height="2" fill="#95d5b2"/>
      <rect x="10" y="2" width="2" height="2" fill="#95d5b2"/>
      <rect x="4" y="4" width="8" height="10" fill="#52b788"/>
      <rect x="5" y="4" width="6" height="10" fill="#40916c"/>
      <rect x="7" y="6" width="2" height="2" fill="#ffd97d"/>
      <rect x="6" y="10" width="4" height="4" fill="#6f4e37"/>
      <rect x="2" y="13" width="12" height="2" fill="#2d6a4f"/>
    </svg>`,
    // Pixel art Stardew Valley (Estrella / cultivo cozy)
    stardew: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges">
      <rect x="7" y="1" width="2" height="3" fill="#ffd166"/>
      <rect x="5" y="4" width="6" height="2" fill="#ffd166"/>
      <rect x="2" y="6" width="12" height="2" fill="#f4a261"/>
      <rect x="4" y="8" width="8" height="2" fill="#e76f51"/>
      <rect x="3" y="10" width="4" height="3" fill="#f4a261"/>
      <rect x="9" y="10" width="4" height="3" fill="#f4a261"/>
      <rect x="6" y="6" width="1" height="2" fill="#2b2d42"/>
      <rect x="9" y="6" width="1" height="2" fill="#2b2d42"/>
    </svg>`,
  };

  /* ----------------------------------------------------------
     Utilidades
  ---------------------------------------------------------- */
  function formatES(num) {
    return Math.round(num).toLocaleString('es-ES');
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function loadImageSafe(container, src, alt) {
    if (!src) return;
    const img = new Image();
    img.alt = alt || '';
    img.decoding = 'async';
    img.onload = () => {
      container.appendChild(img);
    };
    img.onerror = () => {
      // Mantiene el placeholder visual bonito sin mostrar icono roto
    };
    img.src = src;
  }

  /* ----------------------------------------------------------
     Construcción de barras de progreso
  ---------------------------------------------------------- */
  function buildProgressBars() {
    progressBarsEl.innerHTML = '';
    for (let i = 0; i < TOTAL_SLIDES; i++) {
      const seg = document.createElement('div');
      seg.className = 'progress-segment';
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      seg.appendChild(fill);
      progressBarsEl.appendChild(seg);
    }
  }

  function updateProgressBars() {
    const segs = progressBarsEl.querySelectorAll('.progress-segment');
    segs.forEach((seg, i) => {
      seg.classList.toggle('is-done', i < currentIndex);
      seg.classList.toggle('is-active', i === currentIndex);
    });
    progressBarsEl.setAttribute('aria-valuenow', String(currentIndex + 1));
  }

  /* ----------------------------------------------------------
     Poblar contenido desde CONFIG (data.js)
  ---------------------------------------------------------- */
  function hydrateContent() {
    // Audio
    if (CONFIG.audio && CONFIG.audio.src) {
      audioEl.src = CONFIG.audio.src;
      audioEl.volume = typeof CONFIG.audio.volume === 'number' ? CONFIG.audio.volume : 0.45;
    }

    // Pantalla 1
    document.getElementById('introTitle1').textContent = CONFIG.intro.titleLine1;
    document.getElementById('introTitle2').textContent = CONFIG.intro.titleLine2;
    document.getElementById('introRecipientLabel').textContent = CONFIG.intro.recipientLabel;
    document.getElementById('introRecipientName').textContent = CONFIG.intro.recipientName;
    document.getElementById('introRecipientSub').textContent = CONFIG.intro.recipientSub;
    document.getElementById('startBtnText').textContent = CONFIG.intro.buttonText;
    document.getElementById('introHint').textContent = CONFIG.intro.hint;

    // Pantalla 2
    document.getElementById('timeTitle').textContent = CONFIG.timeTogether.title;
    document.getElementById('timeSubtitle').textContent = CONFIG.timeTogether.subtitle;
    document.getElementById('statYears').textContent = CONFIG.timeTogether.fixedValues.yearsLabel;
    document.getElementById('timeClosing').textContent = CONFIG.timeTogether.closingQuote;

    // Pantalla 3: Top 3 Planes (sin espacio de fotos)
    document.getElementById('plansTitle').textContent = CONFIG.topPlans.title;
    const plansList = document.getElementById('plansList');
    plansList.innerHTML = '';

    CONFIG.topPlans.items.forEach((plan, idx) => {
      const card = document.createElement('article');
      card.className = 'plan-card anim-item';
      card.style.setProperty('--d', `${0.18 + idx * 0.14}s`);
      card.innerHTML = `
        <div class="plan-top-row">
          <span class="rank-badge">${plan.rank}</span>
          <span class="plan-date">${plan.date}</span>
        </div>
        <h3 class="plan-title">${plan.title}</h3>
        <p class="plan-quote">"${plan.quote}"</p>
      `;
      plansList.appendChild(card);
    });

    // Pantalla 4: Gaming (sin íconos/emojis en las cards)
    document.getElementById('gamingTitle').textContent = CONFIG.gaming.title;
    document.getElementById('gamingSubtitle').textContent = CONFIG.gaming.subtitle;
    document.getElementById('gamingFooter').textContent = CONFIG.gaming.footerQuote;

    const gamingCards = document.getElementById('gamingCards');
    gamingCards.innerHTML = '';
    CONFIG.gaming.cards.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = `game-card theme-${item.theme} anim-item`;
      card.style.setProperty('--d', `${0.26 + idx * 0.14}s`);
      card.innerHTML = `
        <div class="game-head">
          <div class="game-meta">
            <span class="game-tag">${item.tag}</span>
            <h3 class="game-title">${item.game}</h3>
            <span class="game-world">${item.worldLabel}</span>
          </div>
        </div>
        <p class="game-anecdote">"${item.anecdote}"</p>
      `;
      gamingCards.appendChild(card);
    });

    // Pantalla 5: Música
    document.getElementById('musicTitle').textContent = CONFIG.music.title;
    document.getElementById('musicTag').textContent = CONFIG.music.spotifyTag;
    document.getElementById('musicArtist').textContent = CONFIG.music.artist;
    document.getElementById('musicListeningLabel').textContent = CONFIG.music.listeningLabel;
    document.getElementById('musicListeningValue').textContent = CONFIG.music.listeningValue;
    document.getElementById('musicPlaylistNote').textContent = CONFIG.music.playlistNote;
    loadImageSafe(document.getElementById('musicCover'), CONFIG.music.coverImage, CONFIG.music.artist);

    // Pantalla 6: Hitos simbólicos
    document.getElementById('milestonesTitle').textContent = CONFIG.milestones.title;
    const milestonesList = document.getElementById('milestonesList');
    milestonesList.innerHTML = '';
    CONFIG.milestones.items.forEach((m, idx) => {
      const item = document.createElement('div');
      item.className = 'timeline-item anim-item';
      item.style.setProperty('--d', `${0.18 + idx * 0.16}s`);
      item.innerHTML = `
        <div class="timeline-node" aria-hidden="true">${ICONS[m.icon] || ICONS.home}</div>
        <div class="timeline-card">
          <h3>${m.title}</h3>
          <p>"${m.text}"</p>
        </div>
      `;
      milestonesList.appendChild(item);
    });

    // Pantalla 7: Favoritas (fade-in más pausado)
    document.getElementById('favoritesTitle').textContent = CONFIG.favorites.title;
    document.getElementById('favoritesSubtitle').textContent = CONFIG.favorites.subtitle;
    const favoritesList = document.getElementById('favoritesList');
    favoritesList.innerHTML = '';
    CONFIG.favorites.items.forEach((fav, idx) => {
      const card = document.createElement('article');
      card.className = 'favorite-card anim-item slow-anim';
      card.style.setProperty('--d', `${0.58 + idx * 0.34}s`);
      card.innerHTML = `
        <span class="fav-num">${fav.num}</span>
        <div class="fav-body">
          <h3>${fav.title}</h3>
          <p>${fav.text}</p>
        </div>
      `;
      favoritesList.appendChild(card);
    });

    // Pantalla 8: Capturas + mensaje central
    const memMsg = document.getElementById('memoriesMessage');
    const memTop = document.getElementById('memoriesTop');
    const memBottom = document.getElementById('memoriesBottom');
    if (CONFIG.memories && memMsg && memTop && memBottom) {
      memMsg.textContent = `"${CONFIG.memories.message}"`;
      memTop.innerHTML = '';
      memBottom.innerHTML = '';

      CONFIG.memories.photos.slice(0, 2).forEach((photo) => {
        const frame = document.createElement('div');
        frame.className = 'memory-frame';
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.alt || '';
        img.decoding = 'async';
        frame.appendChild(img);
        memTop.appendChild(frame);
      });

      if (CONFIG.memories.photos[2]) {
        const frame = document.createElement('div');
        frame.className = 'memory-frame';
        const img = document.createElement('img');
        img.src = CONFIG.memories.photos[2].src;
        img.alt = CONFIG.memories.photos[2].alt || '';
        img.decoding = 'async';
        frame.appendChild(img);
        memBottom.appendChild(frame);
      }
    }

    // Pantalla 9: Resumen final
    document.getElementById('summaryTitle').textContent = CONFIG.summary.title;
    document.getElementById('posterBrand').textContent = CONFIG.summary.posterBrand;
    const posterGrid = document.getElementById('posterGrid');
    posterGrid.innerHTML = '';
    CONFIG.summary.posterStats.forEach((s) => {
      const box = document.createElement('div');
      box.className = 'poster-stat';
      box.innerHTML = `
        <span class="poster-stat-label">${s.label}</span>
        <strong class="poster-stat-value">${s.value}</strong>
      `;
      posterGrid.appendChild(box);
    });
    document.getElementById('summaryXmasLabel').textContent = CONFIG.summary.christmasLabel;
    document.getElementById('summaryXmasBody').textContent = CONFIG.summary.christmasMessage;
    document.getElementById('summarySigPrefix').textContent = CONFIG.summary.signaturePrefix;
    document.getElementById('summarySigName').textContent = CONFIG.summary.signatureName;
    document.getElementById('replayBtnText').textContent = CONFIG.summary.replayButton;
    document.getElementById('saveBtnText').textContent = CONFIG.summary.saveButton;
  }

  /* ----------------------------------------------------------
     Contadores animados (Pantalla 2)
  ---------------------------------------------------------- */
  function computeTimeStats() {
    if (!CONFIG.timeTogether.useLiveCounter) {
      return CONFIG.timeTogether.fixedValues;
    }

    const start = new Date(CONFIG.timeTogether.startDateISO);
    const now = new Date();
    const diffMs = Math.max(0, now - start);
    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    let months =
      (now.getFullYear() - start.getFullYear()) * 12 +
      (now.getMonth() - start.getMonth());
    if (now.getDate() < start.getDate()) months -= 1;
    months = Math.max(0, months);

    const years = Math.floor(months / 12);
    const remMonths = months % 12;
    const yearsLabel =
      years > 0
        ? `${years} ${years === 1 ? 'año' : 'años'} y ${remMonths} ${remMonths === 1 ? 'mes' : 'meses'}`
        : `${remMonths} ${remMonths === 1 ? 'mes' : 'meses'}`;

    return { yearsLabel, months, days, hours, minutes, seconds };
  }

  function animateCounters() {
    cancelAnimationFrame(counterAnimFrame);
    clearInterval(liveTimer);

    const stats = computeTimeStats();
    const els = {
      years: document.getElementById('statYears'),
      months: document.getElementById('statMonths'),
      days: document.getElementById('statDays'),
      hours: document.getElementById('statHours'),
      minutes: document.getElementById('statMinutes'),
      seconds: document.getElementById('statSeconds'),
    };

    els.years.textContent = stats.yearsLabel;

    const duration = 1250;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease-out cúbico
      const eased = 1 - Math.pow(1 - progress, 3);

      els.months.textContent = formatES(stats.months * eased);
      els.days.textContent = formatES(stats.days * eased);
      els.hours.textContent = formatES(stats.hours * eased);
      els.minutes.textContent = formatES(stats.minutes * eased);
      els.seconds.textContent = formatES(stats.seconds * eased);

      if (progress < 1) {
        counterAnimFrame = requestAnimationFrame(step);
      } else if (CONFIG.timeTogether.useLiveCounter) {
        liveTimer = setInterval(() => {
          const live = computeTimeStats();
          els.years.textContent = live.yearsLabel;
          els.months.textContent = formatES(live.months);
          els.days.textContent = formatES(live.days);
          els.hours.textContent = formatES(live.hours);
          els.minutes.textContent = formatES(live.minutes);
          els.seconds.textContent = formatES(live.seconds);
        }, 1000);
      }
    }

    counterAnimFrame = requestAnimationFrame(step);
  }

  /* ----------------------------------------------------------
     Navegación entre las 8 pantallas
  ---------------------------------------------------------- */
  function goToSlide(index) {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    if (clamped === currentIndex && slides[clamped].classList.contains('is-active')) {
      return;
    }

    currentIndex = clamped;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === currentIndex);
      slide.classList.toggle('is-prev', i < currentIndex);
      if (i === currentIndex) {
        const scroller = slide.querySelector('.scrollable-content');
        if (scroller) scroller.scrollTop = 0;
      }
    });

    appShell.classList.toggle('on-intro', currentIndex === 0);
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === TOTAL_SLIDES - 1;
    slideCounter.textContent = `${currentIndex + 1} / ${TOTAL_SLIDES}`;
    updateProgressBars();

    // Efectos especiales por pantalla
    if (currentIndex === 1) {
      animateCounters();
    } else {
      clearInterval(liveTimer);
      cancelAnimationFrame(counterAnimFrame);
    }

    if (currentIndex === 8) {
      triggerConfettiBurst();
    }

    setParticleTheme(currentIndex);
  }

  /* ----------------------------------------------------------
     Audio de fondo
  ---------------------------------------------------------- */
  function setAudioUI(playing) {
    audioToggle.classList.toggle('is-playing', playing);
    audioToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  async function tryPlayAudio(showHintOnFail = false) {
    if (!audioEl.src) return;
    try {
      await audioEl.play();
      setAudioUI(true);
    } catch {
      setAudioUI(false);
      if (showHintOnFail) {
        showToast('Agrega tu canción en ./musica.mp3 o en data.js');
      }
    }
  }

  audioToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audioEl.paused) {
      tryPlayAudio(true);
    } else {
      audioEl.pause();
      setAudioUI(false);
    }
  });

  /* ----------------------------------------------------------
     Guardar póster resumen como imagen PNG
  ---------------------------------------------------------- */
  async function saveSummaryImage() {
    if (typeof window.html2canvas !== 'function') {
      showToast('Toma una captura de pantalla para guardar este recuerdo');
      return;
    }

    const captureTarget = document.querySelector('.slide-8');
    saveBtn.disabled = true;
    showToast('Preparando tu recuerdo...');

    try {
      const canvas = await window.html2canvas(captureTarget, {
        scale: 2.2,
        backgroundColor: '#1a0b10',
        useCORS: true,
        ignoreElements: (el) => el.classList && el.classList.contains('summary-actions'),
      });
      const link = document.createElement('a');
      link.download = 'sweet-home-2026-wrapped.png';
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Recuerdo guardado');
    } catch {
      showToast('No se pudo exportar; puedes tomar captura');
    } finally {
      saveBtn.disabled = false;
    }
  }

  /* ----------------------------------------------------------
     Motor de partículas / nieve / confeti navideño (Canvas)
  ---------------------------------------------------------- */
  const ctx = fxCanvas.getContext('2d');
  let particles = [];
  let confetti = [];
  let particleMode = 'sparkle';

  function resizeCanvas() {
    const rect = appShell.getBoundingClientRect();
    fxCanvas.width = Math.max(1, Math.floor(rect.width * window.devicePixelRatio));
    fxCanvas.height = Math.max(1, Math.floor(rect.height * window.devicePixelRatio));
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function setParticleTheme() {
    particleMode = 'snow';
  }

  function initParticles() {
    const w = appShell.clientWidth || 400;
    const h = appShell.clientHeight || 800;
    particles = Array.from({ length: 52 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.45 + Math.random() * 0.95,
      alpha: 0.25 + Math.random() * 0.65,
      twinkle: Math.random() * Math.PI * 2,
      swayAmp: 0.25 + Math.random() * 0.65,
      isFlake: Math.random() > 0.72,
    }));
  }

  function triggerConfettiBurst() {
    const w = appShell.clientWidth || 400;
    const colors = ['#f6c453', '#d62839', '#2d936c', '#fff6e9', '#e63950'];
    confetti = Array.from({ length: 58 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 140,
      y: 120 + Math.random() * 40,
      w: 5 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 6.5,
      vy: -2.8 - Math.random() * 4.2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
    }));
  }

  function drawSnowflake(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = `rgba(255, 252, 246, ${alpha})`;
    ctx.lineWidth = 1.1;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function renderFX() {
    const w = appShell.clientWidth || 400;
    const h = appShell.clientHeight || 800;
    ctx.clearRect(0, 0, w, h);

    // Copos de nieve cayendo en loop continuo en todas las pantallas
    for (const p of particles) {
      p.twinkle += 0.025;
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.twinkle) * p.swayAmp;

      if (p.y > h + 10) {
        p.y = -10;
        p.x = Math.random() * w;
      }
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;

      const a = p.alpha * (0.72 + 0.28 * Math.sin(p.twinkle));
      if (p.isFlake) {
        drawSnowflake(p.x, p.y, p.r * 1.45, a * 0.88);
      } else {
        ctx.fillStyle = `rgba(255, 252, 246, ${a * 0.82})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Confeti navideño al llegar al resumen
    confetti = confetti.filter((c) => c.life > 0.02);
    for (const c of confetti) {
      c.vy += 0.14;
      c.x += c.vx;
      c.y += c.vy;
      c.rot += c.vr;
      c.life -= 0.008;

      ctx.save();
      ctx.globalAlpha = Math.max(0, c.life);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    requestAnimationFrame(renderFX);
  }

  /* ----------------------------------------------------------
     Eventos: toque, swipe, teclado y botones
  ---------------------------------------------------------- */
  function bindEvents() {
    startBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      tryPlayAudio(false);
      goToSlide(1);
    });

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentIndex + 1);
    });

    tapPrev.addEventListener('click', () => {
      if (currentIndex > 0) goToSlide(currentIndex - 1);
    });

    tapNext.addEventListener('click', () => {
      if (currentIndex === 0) {
        tryPlayAudio(false);
      }
      if (currentIndex < TOTAL_SLIDES - 1) goToSlide(currentIndex + 1);
    });

    replayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(0);
    });

    saveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      saveSummaryImage();
    });

    // Swipe horizontal en móvil
    let touchStartX = 0;
    let touchStartY = 0;
    appShell.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    appShell.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx < 0 && currentIndex < TOTAL_SLIDES - 1) {
            if (currentIndex === 0) tryPlayAudio(false);
            goToSlide(currentIndex + 1);
          } else if (dx > 0 && currentIndex > 0) {
            goToSlide(currentIndex - 1);
          }
        }
      },
      { passive: true }
    );

    // Teclado (flechas / espacio)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (currentIndex < TOTAL_SLIDES - 1) {
          e.preventDefault();
          if (currentIndex === 0) tryPlayAudio(false);
          goToSlide(currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          e.preventDefault();
          goToSlide(currentIndex - 1);
        }
      } else if (e.key === 'Home') {
        goToSlide(0);
      }
    });

    window.addEventListener('resize', resizeCanvas);
  }

  /* ----------------------------------------------------------
     Inicialización
  ---------------------------------------------------------- */
  function init() {
    buildProgressBars();
    hydrateContent();
    bindEvents();
    resizeCanvas();
    initParticles();
    appShell.classList.add('on-intro');
    updateProgressBars();
    renderFX();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
