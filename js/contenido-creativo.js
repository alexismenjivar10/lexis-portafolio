/**
 * Galería Contenido Creativo — Bitácora Personal
 */

document.addEventListener('DOMContentLoaded', () => {
  /* Reels personales */
  const PROJECTS = [
    {
      indexLabel: '01 / 02',
      shortNum: '01',
      title: 'NOCHES DE FERIA',
      subtitle: 'LUCES, COLOR Y MOVIMIENTO ESPONTÁNEO',
      badge: 'PROYECTO PERSONAL · CRÓNICA NOCTURNA',
      video: 'assets/media/creativo/crea-02-feria.mp4',
      poster: 'assets/media/creativo/crea-02-feria.webp',
      storyKicker: 'CAPÍTULO 01 / 02 · CRÓNICA NOCTURNA ESPONTÁNEA',
      storyTitle: 'NOCHES DE FERIA — PULSO DE LUZ Y NOSTALGIA',
      narrative:
        'Nacido de una visita nocturna a la feria con el único objetivo de jugar con la luz y el movimiento. Entre el aroma del elote loco, el giro cálido del carrusel y la geometría eléctrica de las ruedas mecánicas, la edición busca capturar esa chispa nostálgica y vibrante que solo ocurre después del anochecer.',
      specs: {
        location: 'Campo de la Feria, San Salvador',
        plane: 'Exploración personal y match cuts nocturnos',
        format: 'Full HD 1080p · 50 fps',
        focus: 'Neón, ritmo libre y atmósfera urbana'
      }
    },
    {
      indexLabel: '02 / 02',
      shortNum: '02',
      title: 'LAGO DE ILOPANGO',
      subtitle: 'ESCAPE VISUAL Y BITÁCORA DE VIAJE',
      badge: 'PROYECTO PERSONAL · DIARIO DE EXPLORACIÓN',
      video: 'assets/media/creativo/crea-03-ilopango.mp4',
      poster: 'assets/media/creativo/crea-03-ilopango.webp',
      storyKicker: 'CAPÍTULO 02 / 02 · ESCAPADA DE FIN DE SEMANA',
      storyTitle: 'LAGO DE ILOPANGO — CRÓNICA DE UN ESCAPE',
      narrative:
        'Un diario audiovisual creado por el puro gusto de salir a desconectar y registrar la belleza natural de nuestra tierra. Desde el agua cristalina en la orilla y los sabores locales hasta navegar hacia los islotes verdes de la caldera, cada plano celebra la calma y la curiosidad de explorar sin prisas.',
      specs: {
        location: 'Caldera del Lago de Ilopango, El Salvador',
        plane: 'POV subjetivo, detalle local y paisaje vivo',
        format: 'Full HD 1080p · 50 fps',
        focus: 'Luz natural, frescura y narrativa de viaje'
      }
    }
  ];

  /* Capítulo de expectativa para próximos destinos */
  const UPCOMING_STORY = {
    storyKicker: 'CAPÍTULO ∞ · BITÁCORA ABIERTA',
    storyTitle: 'AÚN QUEDAN MÁS LUGARES POR DESCUBRIR',
    narrative:
      'Esta colección personal nunca se da por terminada. Cada carretera nueva, cada amanecer frente a un volcán o cada rincón inesperado de El Salvador es una invitación a seguir experimentando con la cámara y el montaje. Nuevos destinos, texturas y relatos visuales ya están en camino.',
    specs: {
      location: 'Próximas rutas por El Salvador',
      plane: 'Laboratorio creativo en constante evolución',
      format: 'Reels de autoría libre y exploración',
      focus: 'Curiosidad, autenticidad y nuevas miradas'
    }
  };

  let activeIndex = 0;

  /* Elementos del DOM */
  const featuredContainer = document.getElementById('featured-player-container');
  const featuredVideo = document.getElementById('featured-video');
  const featuredBadge = document.getElementById('featured-badge');
  const featuredTitle = document.getElementById('featured-title');
  const featuredSubtitle = document.getElementById('featured-subtitle');
  const featuredIndex = document.getElementById('featured-index');
  const thumbsGrid = document.getElementById('secondary-thumbs-grid');

  const stepperCounter = document.getElementById('stepper-counter');
  const stepperProgress = document.getElementById('stepper-progress');
  const btnPrev = document.getElementById('btn-prev-shot');
  const btnNext = document.getElementById('btn-next-shot');

  const btnTogglePlay = document.getElementById('btn-toggle-play');
  const iconPause = document.getElementById('icon-pause');
  const iconPlay = document.getElementById('icon-play');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  const btnConocerMas = document.getElementById('btn-conocer-mas');
  const btnConocerLabel = document.getElementById('btn-conocer-mas-label');
  const storySection = document.getElementById('historia-seccion');
  const btnVolverVideos = document.getElementById('btn-volver-videos');
  const galeriaSuperior = document.getElementById('galeria-superior');

  const storyTabs = document.querySelectorAll('.story-tab-btn');
  const storyKicker = document.getElementById('story-kicker');
  const storyTitle = document.getElementById('story-title');
  const storyNarrative = document.getElementById('story-narrative');
  const specLocation = document.getElementById('spec-location');
  const specPlane = document.getElementById('spec-plane');
  const specFormat = document.getElementById('spec-format');
  const specFocus = document.getElementById('spec-focus');

  /* Funciones de renderizado y actualización */
  function updatePlayButtonUI(isPaused) {
    if (!iconPause || !iconPlay || !btnTogglePlay) return;
    iconPause.style.display = isPaused ? 'none' : 'block';
    iconPlay.style.display = isPaused ? 'block' : 'none';
    btnTogglePlay.setAttribute('aria-label', isPaused ? 'Reproducir video' : 'Pausar video');
  }

  function renderSecondaryThumbs() {
    if (!thumbsGrid) return;
    thumbsGrid.innerHTML = '';

    PROJECTS.forEach((proj, idx) => {
      if (idx === activeIndex) return;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'thumb-card';
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `Reproducir reel ${proj.shortNum}: ${proj.title} — ${proj.subtitle}`);

      card.innerHTML = `
        <div class="thumb-frame">
          <img src="${proj.poster}" alt="${proj.title} — ${proj.subtitle}" class="thumb-img" loading="lazy" />
          <div class="thumb-play-overlay" aria-hidden="true">
            <span class="thumb-play-pill">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4"></polygon>
              </svg>
            </span>
          </div>
        </div>
        <div class="thumb-meta">
          <div>
            <span class="thumb-title">${proj.title}</span>
            <span class="thumb-subtitle">${proj.subtitle}</span>
          </div>
          <span class="thumb-num">${proj.indexLabel}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        selectProject(idx);
      });

      thumbsGrid.appendChild(card);
    });

    /* Tarjeta editorial de expectativa para próximos destinos */
    const upcomingCard = document.createElement('button');
    upcomingCard.type = 'button';
    upcomingCard.className = 'thumb-card thumb-card--upcoming';
    upcomingCard.setAttribute('role', 'listitem');
    upcomingCard.setAttribute('aria-label', 'Próximos destinos: aún quedan más lugares por descubrir');

    upcomingCard.innerHTML = `
      <div class="thumb-frame">
        <svg class="thumb-upcoming-icon" viewBox="0 0 360 150" aria-hidden="true">
          <path d="M180 8 L224 86 L180 144 L136 86 Z" />
          <path d="M44 82 L120 82 L156 144 L80 144 Z" />
          <path d="M240 82 L316 82 L280 144 L204 144 Z" />
        </svg>
        <span class="thumb-upcoming-kicker">BITÁCORA EN CURSO</span>
        <span class="thumb-upcoming-quote">AÚN QUEDAN MÁS LUGARES POR DESCUBRIR</span>
        <span class="thumb-upcoming-cta">VER CONCEPTO ↓</span>
      </div>
      <div class="thumb-meta">
        <div>
          <span class="thumb-title">PRÓXIMO CAPÍTULO</span>
          <span class="thumb-subtitle">NUEVAS RUTAS Y EXPERIMENTOS VISUALES</span>
        </div>
        <span class="thumb-num">03 / ∞</span>
      </div>
    `;

    upcomingCard.addEventListener('click', () => {
      updateStoryBox(2);
      openStoryDrawer();
    });

    thumbsGrid.appendChild(upcomingCard);
  }

  function updateStoryBox(idx) {
    const p = idx === 2 ? UPCOMING_STORY : PROJECTS[idx];
    if (!p) return;

    storyKicker.textContent = p.storyKicker;
    storyTitle.textContent = p.storyTitle;
    storyNarrative.textContent = p.narrative;
    specLocation.textContent = p.specs.location;
    specPlane.textContent = p.specs.plane;
    specFormat.textContent = p.specs.format;
    specFocus.textContent = p.specs.focus;

    storyTabs.forEach((tab) => {
      const tIdx = parseInt(tab.getAttribute('data-story-index'), 10);
      tab.classList.toggle('is-active', tIdx === idx);
    });
  }

  function selectProject(idx, updateVideo = true) {
    activeIndex = (idx + PROJECTS.length) % PROJECTS.length;
    const current = PROJECTS[activeIndex];

    if (updateVideo && featuredVideo) {
      featuredVideo.classList.add('is-switching');
      setTimeout(() => {
        featuredVideo.poster = current.poster;
        featuredVideo.src = current.video;
        featuredVideo.load();
        const playPromise = featuredVideo.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => updatePlayButtonUI(false))
            .catch(() => updatePlayButtonUI(true));
        }
        featuredVideo.classList.remove('is-switching');
      }, 160);
    }

    featuredBadge.textContent = current.badge;
    featuredTitle.textContent = current.title;
    featuredSubtitle.textContent = current.subtitle;
    featuredIndex.textContent = current.indexLabel;

    stepperCounter.textContent = current.indexLabel;
    stepperProgress.style.width = `${((activeIndex + 1) / PROJECTS.length) * 100}%`;

    renderSecondaryThumbs();
    updateStoryBox(activeIndex);
  }

  /* Inicialización y eventos */
  renderSecondaryThumbs();

  if (btnPrev) {
    btnPrev.addEventListener('click', () => selectProject(activeIndex - 1));
  }
  if (btnNext) {
    btnNext.addEventListener('click', () => selectProject(activeIndex + 1));
  }

  storyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.getAttribute('data-story-index'), 10);
      if (idx < PROJECTS.length) {
        selectProject(idx);
      } else {
        updateStoryBox(idx);
      }
    });
  });

  if (btnTogglePlay && featuredVideo) {
    btnTogglePlay.addEventListener('click', () => {
      if (featuredVideo.paused) {
        featuredVideo.play().then(() => updatePlayButtonUI(false)).catch(() => {});
      } else {
        featuredVideo.pause();
        updatePlayButtonUI(true);
      }
    });
  }

  if (btnFullscreen && featuredContainer) {
    btnFullscreen.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        (featuredContainer.requestFullscreen || featuredVideo.requestFullscreen).call(featuredContainer);
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    });
  }

  /* Sección desplegable de historia */
  function openStoryDrawer() {
    if (!storySection || !btnConocerMas) return;
    storySection.hidden = false;
    btnConocerMas.setAttribute('aria-expanded', 'true');
    if (btnConocerLabel) btnConocerLabel.textContent = 'OCULTAR HISTORIA';
    setTimeout(() => {
      storySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function closeStoryDrawer(scrollToTop = false) {
    if (!storySection || !btnConocerMas) return;
    btnConocerMas.setAttribute('aria-expanded', 'false');
    if (btnConocerLabel) btnConocerLabel.textContent = 'CONOCER MÁS';
    if (scrollToTop && galeriaSuperior) {
      galeriaSuperior.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        storySection.hidden = true;
      }, 450);
    } else {
      storySection.hidden = true;
    }
  }

  if (btnConocerMas) {
    btnConocerMas.addEventListener('click', () => {
      const isExpanded = btnConocerMas.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeStoryDrawer(false);
      } else {
        openStoryDrawer();
      }
    });
  }

  if (btnVolverVideos) {
    btnVolverVideos.addEventListener('click', () => {
      if (galeriaSuperior) {
        galeriaSuperior.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
});
