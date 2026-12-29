/**
 * NavMenu Overlay & Request / Contact Modal Controller
 */
import { stopScroll, startScroll, scrollToId } from './scroll.js';

export function initModals() {
  // NavMenu Overlay
  const navOverlay = document.getElementById('nav-menu-overlay');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');

  function openNavMenu() {
    stopScroll();
    if (navOverlay) navOverlay.classList.add('open');
  }

  function closeNavMenu() {
    if (navOverlay) navOverlay.classList.remove('open');
    startScroll();
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener('click', openNavMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeNavMenu);

  document.querySelectorAll('[data-nav-target]').forEach(itemBtn => {
    itemBtn.addEventListener('click', () => {
      const target = itemBtn.getAttribute('data-nav-target');
      closeNavMenu();
      if (target === 'modal-request') {
        setTimeout(() => openRequestModal(), 200);
      } else {
        setTimeout(() => scrollToId(target), 200);
      }
    });
  });

  // Request / Contact Modal
  const modalOverlay = document.getElementById('request-modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalForm = document.getElementById('request-form');
  const modalFormView = document.getElementById('modal-form-view');
  const modalSuccessView = document.getElementById('modal-success-view');
  const modalSubmitBtn = document.getElementById('modal-submit-btn');
  const modalSubmitText = document.getElementById('modal-submit-text');
  const modalSuccessCloseBtn = document.getElementById('modal-success-close-btn');

  function openRequestModal() {
    stopScroll();
    if (modalOverlay) modalOverlay.classList.add('open');
  }

  function closeRequestModal() {
    if (modalOverlay) modalOverlay.classList.remove('open');
    startScroll();

    setTimeout(() => {
      if (modalForm) modalForm.reset();
      if (modalSubmitBtn) modalSubmitBtn.disabled = false;
      if (modalSubmitText) modalSubmitText.textContent = 'Send message';
      if (modalFormView) modalFormView.style.display = 'block';
      if (modalSuccessView) modalSuccessView.style.display = 'none';
    }, 300);
  }

  document.querySelectorAll('[data-open-modal="request"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (navOverlay && navOverlay.classList.contains('open')) {
        closeNavMenu();
        setTimeout(openRequestModal, 200);
      } else {
        openRequestModal();
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeRequestModal);
  if (modalSuccessCloseBtn) modalSuccessCloseBtn.addEventListener('click', closeRequestModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeRequestModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalOverlay && modalOverlay.classList.contains('open')) closeRequestModal();
      else if (navOverlay && navOverlay.classList.contains('open')) closeNavMenu();
    }
  });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (modalSubmitBtn) modalSubmitBtn.disabled = true;
      if (modalSubmitText) modalSubmitText.textContent = 'Sending…';

      setTimeout(() => {
        if (modalFormView) modalFormView.style.display = 'none';
        if (modalSuccessView) modalSuccessView.style.display = 'flex';
      }, 500);
    });
  }
}
