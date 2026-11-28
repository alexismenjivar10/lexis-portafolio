/**
 * Perfil Profesional — LEXIS
 */

document.addEventListener('DOMContentLoaded', () => {
  /* Visor modal de certificados */
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img');
  const modalTitle = document.getElementById('cert-modal-title');
  const closeBtn = document.getElementById('cert-modal-close');
  const triggers = document.querySelectorAll('.cert-preview-btn');

  if (!modal || !modalImg || !modalTitle) return;

  let lastFocusedTrigger = null;

  function openModal(src, title, triggerEl) {
    lastFocusedTrigger = triggerEl;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.setAttribute('hidden', '');
    modalImg.src = '';
    document.body.style.overflow = '';
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-cert-src');
      const title = btn.getAttribute('data-cert-title');
      if (src) openModal(src, title || 'Certificado', btn);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
      closeModal();
    }
  });
});
