const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name')?.toString().trim();
    const email = formData.get('email')?.toString().trim();
    const projectType = formData.get('projectType')?.toString().trim();
    const message = formData.get('message')?.toString().trim();

    if (!name || !email || !projectType || !message) {
      feedback.textContent = 'Por favor, preencha todos os campos antes de enviar.';
      return;
    }

    feedback.textContent = 'Solicitação enviada. Entraremos em contato em breve.';
    form.reset();
  });
}

const links = document.querySelectorAll('a[href^="#"]');

links.forEach((link) => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.startsWith('#') && targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        if (document.body.classList.contains('nav-open')) {
          closeNav({ returnFocus: false });
        }
      }
    }
  });
});

// Mobile nav toggle with focus trap and Escape handling
const navToggle = document.querySelector('.nav-toggle');
const navBackdrop = document.querySelector('.nav-backdrop');
const mobileNav = document.getElementById('mobileNav');

const focusableSelectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
function trapFocus(container, enable) {
  if (!container) return;
  const focusable = Array.from(container.querySelectorAll(focusableSelectors));
  if (enable && focusable.length) {
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first.focus();
    container._navKeyHandler = function (e) {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === 'Escape') {
        closeNav();
      }
    };
    document.addEventListener('keydown', container._navKeyHandler);
  } else if (container._navKeyHandler) {
    document.removeEventListener('keydown', container._navKeyHandler);
    delete container._navKeyHandler;
  }
}

function openNav() {
  document.body.classList.add('nav-open');
  if (navToggle) {
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Fechar menu');
  }
  trapFocus(mobileNav, true);
}

function closeNav({ returnFocus = true } = {}) {
  document.body.classList.remove('nav-open');
  if (navToggle) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
  }
  trapFocus(mobileNav, false);
  if (returnFocus && navToggle) navToggle.focus();
}

if (navToggle) {
  navToggle.addEventListener('click', () => {
    if (document.body.classList.contains('nav-open')) closeNav();
    else openNav();
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener('click', () => closeNav({ returnFocus: false }));
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 820 && document.body.classList.contains('nav-open')) {
    closeNav({ returnFocus: false });
  }
});
