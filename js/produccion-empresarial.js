/**
 * Galería Producción Audiovisual Empresarial
 */

document.addEventListener('DOMContentLoaded', () => {
  /* Datos de proyectos */
  const PROJECTS = [
    {
      indexLabel: '01 / 04',
      shortNum: '01',
      title: 'LOTERÍA TELETÓN',
      subtitle: 'COBERTURA DE EVENTO CON CAUSA',
      badge: 'RECAP INSTITUCIONAL · EVENTO CON CAUSA',
      video: 'assets/media/empresarial/emp-01-teleton.mp4',
      poster: 'assets/media/empresarial/emp-01-teleton.webp',
      storyKicker: 'PROYECTO 01 / 04 · FUNDACIÓN TELETÓN & PARTY SHOW',
      storyTitle: 'LOTERÍA TELETÓN — JUGUEMOS POR UNA CAUSA',
      narrative:
        'Pieza recap oficial del evento benéfico Lotería Teletón en colaboración con Party Show El Salvador y Panadería Santa Marta. El montaje articula la conducción en escenario, la participación activa de los asistentes en salón y el cierre institucional con identidad gráfica animada, celebrando la recaudación de cerca de 3,000 terapias gratuitas.',
      specs: {
        location: 'Lotería Teletón · Party Show El Salvador',
        plane: 'Aftermovie institucional y cierre gráfico',
        format: 'HD 16:9 · Montaje multicámara',
        focus: 'Impacto social, dinamismo y marca'
      }
    },
    {
      indexLabel: '02 / 04',
      shortNum: '02',
      title: 'SHOW ESCÉNICO',
      subtitle: 'PRODUCCIÓN DE ENTRETENIMIENTO',
      badge: 'PUESTA EN ESCENA · PARTY SHOW EL SALVADOR',
      video: 'assets/media/empresarial/emp-02-escenica.mp4',
      poster: 'assets/media/empresarial/emp-02-escenica.webp',
      storyKicker: 'PROYECTO 02 / 04 · PARTY SHOW EL SALVADOR',
      storyTitle: 'SHOW ESCÉNICO — EXPERIENCIA E ILUMINACIÓN EN VIVO',
      narrative:
        'Secuencia enfocada en la dirección escénica, vestuario lumínico y personajes de espejo durante la apertura del espectáculo corporativo. El trabajo de cámara resalta los destellos de iluminación verde y carmesí sobre las texturas reflectantes para transmitir el nivel de producción del show en vivo.',
      specs: {
        location: 'Party Show El Salvador · Salón de Eventos',
        plane: 'Planos medios en movimiento e iluminación escénica',
        format: 'HD 16:9 · 30 fps',
        focus: 'Contraste lumínico, ritmo y espectáculo'
      }
    },
    {
      indexLabel: '03 / 04',
      shortNum: '03',
      title: 'ACTIVACIÓN',
      subtitle: 'EXPERIENCIA DE MARCA EN SALÓN',
      badge: 'COBERTURA CORPORATIVA · CONFERENCE CENTER',
      video: 'assets/media/empresarial/emp-03-activacion.mp4',
      poster: 'assets/media/empresarial/emp-03-activacion.webp',
      storyKicker: 'PROYECTO 03 / 04 · CONFERENCE CENTER & MARCAS',
      storyTitle: 'ACTIVACIÓN CORPORATIVA — RECEPCIÓN Y PROTOCOLO',
      narrative:
        'Registro audiovisual de activaciones de marca en centro de convenciones, integrando embajadores temáticos, recepción de invitados corporativos, montaje de pista LED y espectáculo de robots lumínicos. Diseñado para mostrar la versatilidad logística y el alcance comercial del servicio.',
      specs: {
        location: 'Conference Center, San Salvador',
        plane: 'Recorrido dinámico y planos de interacción',
        format: 'Cinema Canvas 16:9 · H.264',
        focus: 'Presencia de marca e interacción con público'
      }
    },
    {
      indexLabel: '04 / 04',
      shortNum: '04',
      title: 'DOCUMENTAL',
      subtitle: 'SEMINARIO DEPORTIVO MUAY THAI',
      badge: 'COBERTURA DE ACADEMIA · 4K MASTER',
      video: 'assets/media/empresarial/emp-04-deportivo.mp4',
      poster: 'assets/media/empresarial/emp-04-deportivo.webp',
      storyKicker: 'PROYECTO 04 / 04 · SEMINARIO MUAY THAI DAY',
      storyTitle: 'DOCUMENTAL DEPORTIVO — FORMACIÓN Y ALTO RENDIMIENTO',
      narrative:
        'Cobertura documental para academia de artes marciales durante el seminario especial Muay Thai Day. Capturado originalmente en resolución 4K, este corte prioriza la instrucción técnica, el trabajo en parejas y la atmósfera de disciplina deportiva para posicionar la imagen profesional del gimnasio.',
      specs: {
        location: 'Academia de Artes Marciales, El Salvador',
        plane: 'Cámara en mano documental y planos de acción',
        format: 'Master 4K UHD · Entrega 16:9',
        focus: 'Rigor técnico, comunidad y energía deportiva'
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
      card.setAttribute('aria-label', `Reproducir proyecto ${proj.shortNum}: ${proj.title} — ${proj.subtitle}`);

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
