/**
 * Galería Perspectiva Aérea
 */

document.addEventListener('DOMContentLoaded', () => {
  /* Datos de proyectos */
  const PROJECTS = [
    {
      indexLabel: '01 / 04',
      shortNum: '01',
      title: 'NATURALEZA',
      subtitle: 'PAISAJES QUE INSPIRAN',
      badge: 'TOMA CENITAL · DRON HD',
      video: 'assets/media/aerea/aerea-01-naturaleza.mp4',
      poster: 'assets/media/aerea/aerea-01-naturaleza.webp',
      storyKicker: 'TOMA 01 / 04 · PLAYA SAN DIEGO',
      storyTitle: 'NATURALEZA — PAISAJES QUE INSPIRAN',
      narrative:
        'Un encuadre cenital completamente vertical sobre las aguas color verde esmeralda del Pacífico salvadoreño. El contraste entre la inmensidad serena del océano y la pequeña embarcación artesanal en el centro sintetiza la esencia cromática y visual de LEXIS: equilibrio, escala y conexión directa con la naturaleza.',
      specs: {
        location: 'Costa de La Libertad, El Salvador',
        plane: 'Cenital 90° en suspensión y giro suave',
        format: 'DJI Full HD 1080p · 50 fps',
        focus: 'Minimalismo y contraste natural'
      }
    },
    {
      indexLabel: '02 / 04',
      shortNum: '02',
      title: 'CIUDADES',
      subtitle: 'NUEVAS PERSPECTIVAS',
      badge: 'RECORRIDO URBANO · DRON HD',
      video: 'assets/media/aerea/aerea-02-ciudades.mp4',
      poster: 'assets/media/aerea/aerea-02-ciudades.webp',
      storyKicker: 'TOMA 02 / 04 · SAN SALVADOR',
      storyTitle: 'CIUDADES — NUEVAS PERSPECTIVAS',
      narrative:
        'Un desplazamiento elevado sobre las arterias viales, pasarelas y arquitectura vertical de San Salvador abrazada por la cordillera verde al fondo. La toma busca revelar cómo conviven el ritmo acelerado de la ciudad y el relieve montañoso que define nuestro paisaje urbano.',
      specs: {
        location: 'Zona Alta de San Salvador, El Salvador',
        plane: 'Paneo panorámico gran angular',
        format: 'DJI Full HD 1080p · 30 fps',
        focus: 'Geometría urbana e integración paisajística'
      }
    },
    {
      indexLabel: '03 / 04',
      shortNum: '03',
      title: 'DETALLES',
      subtitle: 'LO EXTRAORDINARIO EN LO COTIDIANO',
      badge: 'SEGUIMIENTO A BAJA ALTURA · DRON HD',
      video: 'assets/media/aerea/aerea-03-detalles.mp4',
      poster: 'assets/media/aerea/aerea-03-detalles.webp',
      storyKicker: 'TOMA 03 / 04 · CONTRALUZ MARINO',
      storyTitle: 'DETALLES — LO EXTRAORDINARIO EN LO COTIDIANO',
      narrative:
        'Un vuelo rasante acompañando la faena diaria en altamar bajo el resplandor cálido de la mañana. Al acercar el dron a pocos metros de la superficie del agua, el reflejo del sol sobre las olas convierte una escena cotidiana de pesca en una secuencia cargada de textura y movimiento.',
      specs: {
        location: 'Litoral Central, El Salvador',
        plane: 'Travelling lateral a baja altura',
        format: 'DJI Full HD 1080p · 50 fps',
        focus: 'Textura del agua, contraluz y factor humano'
      }
    },
    {
      indexLabel: '04 / 04',
      shortNum: '04',
      title: 'EXPLORACIÓN',
      subtitle: 'SIN LÍMITES',
      badge: 'HORA DORADA · PUERTO Y COSTA',
      video: 'assets/media/aerea/aerea-04-exploracion.mp4',
      poster: 'assets/media/aerea/aerea-04-exploracion.webp',
      storyKicker: 'TOMA 04 / 04 · ROMPEOLAS AL ATARDECER',
      storyTitle: 'EXPLORACIÓN — SIN LÍMITES',
      narrative:
        'Capturada durante los últimos minutos de luz cálida frente al puerto industrial y el rompeolas de roca. La lancha cortando el mar hacia el horizonte frente a los buques y grúas portuarias transmite profundidad, escala y el espíritu de exploración constante de LEXIS.',
      specs: {
        location: 'Zona Portuaria del Pacífico, El Salvador',
        plane: 'Vuelo de seguimiento hacia horizonte abierto',
        format: 'DJI Full HD 1080p · 60 fps',
        focus: 'Profundidad atmosférica y atardecer'
      }
    }
  ];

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
      card.setAttribute('aria-label', `Reproducir toma ${proj.shortNum}: ${proj.title} — ${proj.subtitle}`);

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
  }

  function updateStoryBox(idx) {
    const p = PROJECTS[idx];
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
      selectProject(idx);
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
        if (featuredContainer.requestFullscreen) {
          featuredContainer.requestFullscreen();
        } else if (featuredVideo && featuredVideo.webkitEnterFullscreen) {
          featuredVideo.webkitEnterFullscreen();
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    });
  }

  if (btnConocerMas && storySection) {
    btnConocerMas.addEventListener('click', () => {
      const isHidden = storySection.hasAttribute('hidden');
      if (isHidden) {
        storySection.removeAttribute('hidden');
        btnConocerMas.setAttribute('aria-expanded', 'true');
        if (btnConocerLabel) btnConocerLabel.textContent = 'VER HISTORIA ABAJO';
      }
      setTimeout(() => {
        storySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  }

  if (btnVolverVideos && galeriaSuperior) {
    btnVolverVideos.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (featuredVideo) featuredVideo.focus({ preventScroll: true });
    });
  }
});
