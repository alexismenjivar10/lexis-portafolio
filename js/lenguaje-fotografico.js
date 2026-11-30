/**
 * Galería Lenguaje Fotográfico
 */

document.addEventListener('DOMContentLoaded', () => {
  /* Catálogo de fotografías */
  const PHOTOS = [
    {
      id: 0,
      num: '01 / 10',
      series: 'ilopango',
      seriesLabel: 'SERIE LAGO DE ILOPANGO',
      title: 'RUMBO AL CRÁTER',
      subtitle: 'PERSPECTIVA Y LÍNEA DE PROA',
      src: 'assets/media/fotografia/foto-01-proa-ilopango.webp',
      featured: true,
      desc: 'La proa de la embarcación funciona como línea guía hacia los farallones verdes de la caldera volcánica, contrastando tonos cálidos frente al azul profundo del agua y el cielo.',
      location: 'Lago de Ilopango, El Salvador',
      shot: 'Simetría frontal en navegación'
    },
    {
      id: 1,
      num: '02 / 10',
      series: 'ilopango',
      seriesLabel: 'SERIE LAGO DE ILOPANGO',
      title: 'SILUETA VOLCÁNICA',
      subtitle: 'PROFUNDIDAD ATMOSFÉRICA',
      src: 'assets/media/fotografia/foto-02-volcan-horizonte.webp',
      featured: false,
      desc: 'Las ondas del lago en primer plano conducen la mirada hacia la silueta distante del volcán Chinchontepec bajo una cortina de nubes bajas.',
      location: 'Horizonte Oriente · Ilopango',
      shot: 'Plano general de paisaje'
    },
    {
      id: 2,
      num: '03 / 10',
      series: 'ilopango',
      seriesLabel: 'SERIE LAGO DE ILOPANGO',
      title: 'ISLA ESMERALDA',
      subtitle: 'EQUILIBRIO Y MINIMALISMO NATURAL',
      src: 'assets/media/fotografia/foto-03-isla-esmeralda.webp',
      featured: false,
      desc: 'Composición centrada donde la vegetación tupida del islote emerge sobre la textura turquesa del agua.',
      location: 'Islotes de Ilopango, El Salvador',
      shot: 'Encuadre central a nivel del agua'
    },
    {
      id: 3,
      num: '04 / 10',
      series: 'ilopango',
      seriesLabel: 'SERIE LAGO DE ILOPANGO',
      title: 'VIDA EN LA ORILLA',
      subtitle: 'FAUNA Y TEXTURA ORGÁNICA',
      src: 'assets/media/fotografia/foto-04-fauna-orilla.webp',
      featured: false,
      desc: 'Una tortuga silvestre descansa al sol sobre un tronco sumergido entre reflejos verdosos y ramas costeras.',
      location: 'Ribera Natural · Ilopango',
      shot: 'Plano medio de naturaleza'
    },
    {
      id: 4,
      num: '05 / 10',
      series: 'ilopango',
      seriesLabel: 'SERIE LAGO DE ILOPANGO',
      title: 'MIRADOR DE LA CALDERA',
      subtitle: 'ESCALA Y COSTUMBRISMO',
      src: 'assets/media/fotografia/foto-05-mirador-lago.webp',
      featured: false,
      desc: 'Vista elevada sobre la franja costera donde las lanchas artesanales esperan en aguas cristalinas frente a la cordillera.',
      location: 'Malecón de Ilopango, El Salvador',
      shot: 'Picado panorámico'
    },
    {
      id: 5,
      num: '06 / 10',
      series: 'feria',
      seriesLabel: 'SERIE FERIA NOCTURNA',
      title: 'NOSTALGIA EN CÁLIDOS',
      subtitle: 'ILUMINACIÓN CLÁSICA DE CARRUSEL',
      src: 'assets/media/fotografia/foto-06-carrusel-nocturno.webp',
      featured: true,
      desc: 'El resplandor ámbar y carmesí de cientos de bombillas incandescentes recorta la arquitectura clásica del carrusel contra la noche.',
      location: 'Campo de la Feria, San Salvador',
      shot: 'Contrapicado nocturno en cálidos'
    },
    {
      id: 6,
      num: '07 / 10',
      series: 'feria',
      seriesLabel: 'SERIE FERIA NOCTURNA',
      title: 'ARQUITECTURA EFÍMERA',
      subtitle: 'SIMETRÍA Y HAZ DE LUZ',
      src: 'assets/media/fotografia/foto-07-torre-neon.webp',
      featured: false,
      desc: 'Geometría radial desde la base de la torre mecánica roja, coronada por un destello superior que perfora la oscuridad.',
      location: 'Feria Nocturna, San Salvador',
      shot: 'Contrapicado geométrico extremo'
    },
    {
      id: 7,
      num: '08 / 10',
      series: 'feria',
      seriesLabel: 'SERIE FERIA NOCTURNA',
      title: 'CICLO ELÉCTRICO',
      subtitle: 'CONTRASTE NEÓN AZUL Y ÁMBAR',
      src: 'assets/media/fotografia/foto-08-aro-electrico.webp',
      featured: false,
      desc: 'El trazado circular de la montaña rusa dibuja un aro de luz azul eléctrica y acero naranja en plena noche.',
      location: 'Campo de la Feria, San Salvador',
      shot: 'Composición circular nocturna'
    },
    {
      id: 8,
      num: '09 / 10',
      series: 'retrato',
      seriesLabel: 'SERIE RETRATO & ACCIÓN 4K',
      title: 'ANTES DEL COMBATE',
      subtitle: 'RETRATO DOCUMENTAL EN GIMNASIO',
      src: 'assets/media/fotografia/foto-09-ritual-combate.webp',
      featured: false,
      desc: 'La mirada directa del atleta mientras ajusta sus protecciones rojas sintetiza la concentración previa al entrenamiento.',
      location: 'Academia Muay Thai, San Salvador',
      shot: 'Retrato documental 4K en picado'
    },
    {
      id: 9,
      num: '10 / 10',
      series: 'retrato',
      seriesLabel: 'SERIE RETRATO & ACCIÓN 4K',
      title: 'TENSIÓN Y GUARDIA',
      subtitle: 'ACCIÓN DEPORTIVA EN ESCENA',
      src: 'assets/media/fotografia/foto-10-guardia-combate.webp',
      featured: false,
      desc: 'Instante de intercambio técnico entre atletas donde la iluminación lateral del gimnasio acentúa el movimiento y la postura.',
      location: 'Academia Muay Thai, San Salvador',
      shot: 'Plano medio de acción deportiva'
    }
  ];

  /* Datos de series para la sección inferior */
  const SERIES_STORIES = [
    {
      kicker: 'SERIE 01 / 03 · PAISAJE Y NATURALEZA',
      title: 'LAGO DE ILOPANGO — HORIZONTES VOLCÁNICOS',
      narrative:
        'Cinco capturas a plena luz del día que exploran la riqueza cromática de la caldera de Ilopango. El contraste entre el naranja vivo de la embarcación, los tonos verde esmeralda de las orillas, la fauna silvestre y la silueta lejana del volcán Chinchontepec construye un relato de calma y exploración natural.',
      specs: {
        location: 'Caldera del Lago de Ilopango, El Salvador',
        plane: 'Luz natural cenital de mediodía',
        format: 'Adobe Lightroom · Realce turquesa y verde',
        focus: 'Paisaje, perspectiva y fauna local'
      }
    },
    {
      kicker: 'SERIE 02 / 03 · CRÓNICA URBANA NOCTURNA',
      title: 'FERIA NOCTURNA — GEOMETRÍA Y LUZ EN LA NOCHE',
      narrative:
        'Estudio fotográfico sobre el color y la geometría de las estructuras mecánicas iluminadas contra el cielo nocturno de San Salvador. El revelado preserva la profundidad de las sombras mientras destaca la intensidad de los tonos ámbar, rojo carmesí y azul eléctrico.',
      specs: {
        location: 'Campo de la Feria, San Salvador',
        plane: 'Iluminación artificial de neón e incandescencia',
        format: 'Revelado de alto contraste nocturno',
        focus: 'Simetría estructural y color nocturno'
      }
    },
    {
      kicker: 'SERIE 03 / 03 · FOTOGRAFÍA DOCUMENTAL',
      title: 'RETRATO Y ACCIÓN — LA FUERZA DEL INSTANTE',
      narrative:
        'A partir de capturas en resolución 4K UHD dentro del tatami de entrenamiento, esta serie documental se enfoca en el lenguaje corporal, la mirada de concentración y el rigor físico de los atletas de Muay Thai.',
      specs: {
        location: 'Academia de Artes Marciales, San Salvador',
        plane: 'Luz ambiente lateral y cenital de gimnasio',
        format: 'Extracción Master 4K UHD · Revelado editorial',
        focus: 'Expresión humana, carácter y deporte'
      }
    }
  ];

  let currentFilter = 'all';
  let filteredPhotos = [...PHOTOS];
  let activeLightboxIdx = 0;

  /* Elementos del DOM */
  const photoGrid = document.getElementById('photo-editorial-grid');
  const filterBtns = document.querySelectorAll('.photo-filter-btn');
  const filterStatus = document.getElementById('photo-filter-status');

  const lightbox = document.getElementById('photo-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxKicker = document.getElementById('lightbox-kicker');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxLoc = document.getElementById('lightbox-loc');
  const lightboxShot = document.getElementById('lightbox-shot');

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

  /* Renderizado de galería */
  function renderGallery() {
    if (!photoGrid) return;
    photoGrid.innerHTML = '';

    filteredPhotos =
      currentFilter === 'all'
        ? [...PHOTOS]
        : PHOTOS.filter((p) => p.series === currentFilter);

    if (filterStatus) {
      const countStr = filteredPhotos.length.toString().padStart(2, '0');
      filterStatus.textContent = `MOSTRANDO ${countStr} ENCUADRES`;
    }

    filteredPhotos.forEach((photo, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      const isFeatured =
        (currentFilter === 'all' && photo.featured) ||
        (currentFilter !== 'all' && idx === 0 && filteredPhotos.length % 2 === 1);
      card.className = `photo-card${isFeatured ? ' photo-card--featured' : ''}`;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `Ampliar fotografía ${photo.num}: ${photo.title}`);

      card.innerHTML = `
        <div class="photo-card-frame">
          <span class="photo-card-badge">${photo.seriesLabel}</span>
          <img src="${photo.src}" alt="${photo.title} — ${photo.subtitle}" class="photo-card-img" loading="lazy" />
          <div class="photo-card-overlay" aria-hidden="true">
            <span class="photo-zoom-pill">
              <span>AMPLIAR ENCUADRE</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polyline points="15 3 21 3 21 9"></polyline>
                <polyline points="9 21 3 21 3 15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            </span>
          </div>
        </div>
        <div class="photo-card-meta">
          <div>
            <span class="photo-card-title">${photo.title}</span>
            <span class="photo-card-subtitle">${photo.subtitle}</span>
          </div>
          <span class="photo-card-num">${photo.num}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        openLightbox(idx);
      });

      photoGrid.appendChild(card);
    });
  }

  /* Funciones del Lightbox */
  function updateLightboxContent() {
    const p = filteredPhotos[activeLightboxIdx];
    if (!p) return;

    lightboxKicker.textContent = `${p.num} · ${p.seriesLabel}`;
    lightboxImg.src = p.src;
    lightboxImg.alt = `${p.title} — ${p.subtitle}`;
    lightboxTitle.textContent = p.title;
    lightboxDesc.textContent = p.desc;
    lightboxLoc.textContent = p.location;
    lightboxShot.textContent = p.shot;
  }

  function openLightbox(idx) {
    activeLightboxIdx = idx;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!filteredPhotos.length) return;
    activeLightboxIdx = (activeLightboxIdx + delta + filteredPhotos.length) % filteredPhotos.length;
    updateLightboxContent();
  }

  /* Eventos de filtro y Lightbox */
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderGallery();
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* Sección desplegable de historia */
  function updateStorySeries(idx) {
    const s = SERIES_STORIES[idx];
    if (!s) return;

    storyKicker.textContent = s.kicker;
    storyTitle.textContent = s.title;
    storyNarrative.textContent = s.narrative;
    specLocation.textContent = s.specs.location;
    specPlane.textContent = s.specs.plane;
    specFormat.textContent = s.specs.format;
    specFocus.textContent = s.specs.focus;

    storyTabs.forEach((tab) => {
      const tIdx = parseInt(tab.getAttribute('data-story-index'), 10);
      tab.classList.toggle('is-active', tIdx === idx);
    });
  }

  storyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.getAttribute('data-story-index'), 10);
      updateStorySeries(idx);
    });
  });

  function openStoryDrawer() {
    if (!storySection || !btnConocerMas) return;
    storySection.hidden = false;
    btnConocerMas.setAttribute('aria-expanded', 'true');
    if (btnConocerLabel) btnConocerLabel.textContent = 'OCULTAR HISTORIA';
    setTimeout(() => {
      storySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function closeStoryDrawer() {
    if (!storySection || !btnConocerMas) return;
    btnConocerMas.setAttribute('aria-expanded', 'false');
    if (btnConocerLabel) btnConocerLabel.textContent = 'CONOCER MÁS';
    storySection.hidden = true;
  }

  if (btnConocerMas) {
    btnConocerMas.addEventListener('click', () => {
      const isExpanded = btnConocerMas.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeStoryDrawer();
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

  renderGallery();
});
