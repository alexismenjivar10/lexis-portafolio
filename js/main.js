/**
 * Script principal — LEXIS
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Barra de navegación y submenús */
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.getAttribute('data-section')))
    .filter(Boolean);

  const dropdownItems = document.querySelectorAll('.nav-item--has-dropdown');

  function closeAllDropdowns(exceptItem = null) {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove('is-open');
        const toggle = item.querySelector('.nav-dropdown-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  dropdownItems.forEach((item) => {
    const toggle = item.querySelector('.nav-dropdown-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
    });

    item.querySelectorAll('.nav-dropdown-link').forEach((sublink) => {
      sublink.addEventListener('click', () => closeAllDropdowns());
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item--has-dropdown')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });

  /* Indicador de sección activa */
  function updateHeaderAndSpy() {
    const scrollY = window.scrollY;

    if (header && !header.hasAttribute('data-always-scrolled')) {
      if (scrollY > 80) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    if (sections.length === 0) return;

    const triggerPoint = scrollY + window.innerHeight * 0.38;
    let currentSectionId = '';

    for (const sec of sections) {
      if (sec.offsetTop <= triggerPoint) {
        currentSectionId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      if (link.getAttribute('data-section') === currentSectionId) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  /* Efecto parallax */
  const parallaxNodes = document.querySelectorAll('[data-parallax], [data-parallax-x]');
  let ticking = false;

  function updateParallax() {
    if (prefersReducedMotion) return;

    const viewportHalf = window.innerHeight / 2;

    parallaxNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -250 || rect.top > window.innerHeight + 250) return;

      const elementCenter = rect.top + rect.height / 2;
      const deltaFromCenter = elementCenter - viewportHalf;

      const speedY = parseFloat(el.getAttribute('data-parallax') || '0');
      const speedX = parseFloat(el.getAttribute('data-parallax-x') || '0');

      const offsetY = -(deltaFromCenter * speedY);
      const offsetX = -(deltaFromCenter * speedX);

      if (el.classList.contains('corner-motif--left')) {
        el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) rotate(-32deg)`;
      } else if (el.classList.contains('corner-motif--right')) {
        el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) rotate(32deg)`;
      } else {
        el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
      }
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateHeaderAndSpy();
          updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  updateHeaderAndSpy();
  updateParallax();

  /* Animaciones de entrada en scroll */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  }

  /* Vista previa de video en tarjetas de proyectos */
  const videoCards = document.querySelectorAll('.work-card[data-has-video="true"]');

  videoCards.forEach((card) => {
    const video = card.querySelector('video');
    if (!video) return;

    const playClip = () => {
      card.classList.add('is-playing');
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    };

    const pauseClip = () => {
      card.classList.remove('is-playing');
      video.pause();
    };

    card.addEventListener('mouseenter', playClip);
    card.addEventListener('mouseleave', pauseClip);
    card.addEventListener('focus', playClip);
    card.addEventListener('blur', pauseClip);
  });

  /* Formulario de contacto */
  const contactForm = document.getElementById('lexis-contact-form');
  const feedbackBox = document.getElementById('form-feedback');
  const DESTINO_CORREO = 'alexismenjivar96@gmail.com';
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${DESTINO_CORREO}`;

  if (contactForm && feedbackBox) {
    const submitBtn = contactForm.querySelector('.btn-submit');
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const mensajeInput = document.getElementById('mensaje');
    const honeyInput = contactForm.querySelector('input[name="_honey"]');

    const showFeedback = (htmlOrText, type = 'info', allowHTML = false) => {
      feedbackBox.classList.remove('form-feedback--error', 'form-feedback--success');
      if (type === 'error') feedbackBox.classList.add('form-feedback--error');
      if (type === 'success') feedbackBox.classList.add('form-feedback--success');

      if (allowHTML) {
        feedbackBox.innerHTML = htmlOrText;
      } else {
        feedbackBox.textContent = htmlOrText;
      }
      feedbackBox.classList.add('is-visible');
    };

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (honeyInput && honeyInput.value.trim() !== '') {
        return;
      }

      const nombre = nombreInput ? nombreInput.value.trim() : '';
      const correo = correoInput ? correoInput.value.trim() : '';
      const mensaje = mensajeInput ? mensajeInput.value.trim() : '';

      if (!nombre || !correo || !mensaje) {
        showFeedback('Por favor, completa todos los campos antes de enviar tu mensaje.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(correo)) {
        showFeedback('Por favor, ingresa una dirección de correo electrónico válida.', 'error');
        return;
      }

      if (window.location.protocol === 'file:') {
        const mailtoHref = `mailto:${DESTINO_CORREO}?subject=${encodeURIComponent(
          `Portafolio LEXIS — Mensaje de ${nombre}`
        )}&body=${encodeURIComponent(`Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`)}`;

        showFeedback(
          `Nota: Estás abriendo el archivo como ruta local (<code>file://</code>). Para el envío directo automático abre el sitio con <strong>Live Server</strong> (<code>http://127.0.0.1:5500</code>), o <a href="${mailtoHref}">haz clic aquí para enviarlo desde tu aplicación de correo</a>.`,
          'error',
          true
        );
        return;
      }

      const originalBtnText = submitBtn ? submitBtn.textContent : 'ENVIAR';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'ENVIANDO...';
      }
      showFeedback('Enviando tu mensaje...', 'info');

      try {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            Nombre: nombre,
            email: correo,
            _replyto: correo,
            Mensaje: mensaje,
            _subject: `Portafolio LEXIS — Nuevo mensaje de ${nombre}`,
            _template: 'table',
            _captcha: 'false'
          })
        });

        const result = await response.json().catch(() => ({}));
        const isSuccess = response.ok && (result.success === 'true' || result.success === true);

        if (isSuccess) {
          showFeedback(
            `¡Gracias, ${nombre}! Tu mensaje fue enviado directamente al correo de LEXIS. Pronto recibirás respuesta.`,
            'success'
          );
          contactForm.reset();
        } else if (result.message && /activation|activate/i.test(result.message)) {
          showFeedback(
            `¡Casi listo! Por ser el primer envío, se ha mandado un correo de activación por única vez a ${DESTINO_CORREO}. Pídele a Alexis (o revisa la bandeja/Spam) que pulse "Activate Form" y todos los mensajes llegarán directo.`,
            'info'
          );
        } else {
          throw new Error(result.message || 'Error en el servicio de envío');
        }
      } catch (err) {
        const mailtoFallback = `mailto:${DESTINO_CORREO}?subject=${encodeURIComponent(
          `Portafolio LEXIS — Mensaje de ${nombre}`
        )}&body=${encodeURIComponent(`Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`)}`;

        showFeedback(
          `No se pudo conectar con el servidor de correo en este momento. Verifica tu conexión a internet o <a href="${mailtoFallback}">envía tu mensaje directamente aquí</a>.`,
          'error',
          true
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});
