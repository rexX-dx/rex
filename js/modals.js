/**
 * NavMenu Overlay, Connect Links Modal & Request / Contact Modal Controller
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

  // Connect Links Modal (LinkedIn, GitHub, Email, Download Resume)
  const connectOverlay = document.getElementById('connect-modal-overlay');
  const connectCloseBtn = document.getElementById('connect-modal-close-btn');
  const switchToRequestBtn = document.getElementById('switch-to-request-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  function openConnectModal() {
    stopScroll();
    if (connectOverlay) connectOverlay.classList.add('open');
  }

  function closeConnectModal() {
    if (connectOverlay) connectOverlay.classList.remove('open');
    startScroll();
  }

  document.querySelectorAll('[data-open-modal="connect"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (navOverlay && navOverlay.classList.contains('open')) {
        closeNavMenu();
        setTimeout(openConnectModal, 200);
      } else {
        openConnectModal();
      }
    });
  });

  if (connectCloseBtn) connectCloseBtn.addEventListener('click', closeConnectModal);

  if (connectOverlay) {
    connectOverlay.addEventListener('click', (e) => {
      if (e.target === connectOverlay) {
        closeConnectModal();
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const email = copyEmailBtn.getAttribute('data-copy-email') || 'duttaritama65@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      copyEmailBtn.textContent = 'Copied!';
      copyEmailBtn.classList.add('copied');
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
        copyEmailBtn.classList.remove('copied');
      }, 1800);
    });
  }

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

  if (switchToRequestBtn) {
    switchToRequestBtn.addEventListener('click', () => {
      closeConnectModal();
      setTimeout(openRequestModal, 200);
    });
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
      if (connectOverlay && connectOverlay.classList.contains('open')) closeConnectModal();
      else if (modalOverlay && modalOverlay.classList.contains('open')) closeRequestModal();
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
