'use strict';

document.documentElement.classList.add('js-ready');

const SITE_CONFIG = {
  studioName: "CITRA.", // Nombre provisorio fácil de cambiar
  studioTagline: "STUDIO",
  useCustomAssets: false, // Mantener en false hasta subir fotos reales a /assets
  web3formsKey: "__WEB3FORMS_ACCESS_KEY__", // Reemplazado en deploy o manualmente
  contactEmail: "", // Si está vacío, ocultar link de mail
  whatsappNumber: "", // Ej: "54911XXXXXXXX" - si está vacío, ocultar botón WhatsApp
  instagramUrl: "", // Si está vacío, ocultar icono IG
  linkedinUrl: "" // Si está vacío, ocultar icono LinkedIn
};

const LANGS = ['es', 'en', 'pt'];
const LANG_TAGS = { es: 'es', en: 'en', pt: 'pt-BR' };
const STORAGE_KEY = 'citra-language';
const DICT = window.I18N || {};

let currentLang = 'es';

function t(key) {
  const current = DICT[currentLang] || {};
  const fallback = DICT.es || {};
  return current[key] != null ? current[key] : (fallback[key] != null ? fallback[key] : key);
}

function getSavedLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(saved) ? saved : 'es';
  } catch (error) {
    return 'es';
  }
}

function saveLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (error) {
    /* El navegador puede bloquear localStorage; el idioma sigue funcionando en la sesión. */
  }
}

function applyTranslations(lang, persist) {
  currentLang = LANGS.includes(lang) ? lang : 'es';
  const dict = DICT[currentLang] || DICT.es || {};

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value != null) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const value = dict[el.dataset.i18nHtml];
    if (value != null) el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const value = dict[el.dataset.i18nPlaceholder];
    if (value != null) el.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const value = dict[el.dataset.i18nAriaLabel];
    if (value != null) el.setAttribute('aria-label', value);
  });

  document.querySelectorAll('img[data-alt-key]').forEach((img) => {
    const value = dict[img.dataset.altKey];
    if (value != null) img.alt = value;
  });

  document.querySelectorAll('[data-error-key]').forEach((el) => {
    const value = dict[el.dataset.errorKey];
    if (value != null) el.textContent = value;
  });

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && dict['meta.description']) {
    metaDescription.setAttribute('content', dict['meta.description']);
  }
  if (dict['meta.title']) {
    document.title = dict['meta.title'].replace(/CITRA\./g, SITE_CONFIG.studioName);
  }

  document.documentElement.lang = LANG_TAGS[currentLang];

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === currentLang));
  });

  const menuButton = document.querySelector('.menu-btn');
  if (menuButton) {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-label', t(isOpen ? 'a11y.closeMenu' : 'a11y.openMenu'));
  }

  const submitLabel = document.querySelector('#submit-btn [data-i18n]');
  if (submitLabel) {
    const submitButton = document.getElementById('submit-btn');
    const key = submitButton && submitButton.dataset.mode === 'sending' ? 'form.sending' : 'form.submit';
    submitLabel.dataset.i18n = key;
    submitLabel.textContent = t(key);
  }

  if (persist) saveLang(currentLang);
}

function applyConfig() {
  document.querySelectorAll('[data-studio-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.studioName;
  });
  document.querySelectorAll('[data-studio-tagline]').forEach((el) => {
    el.textContent = SITE_CONFIG.studioTagline;
  });
  document.querySelectorAll('.brand').forEach((el) => {
    el.setAttribute('aria-label', SITE_CONFIG.studioName + ' ' + SITE_CONFIG.studioTagline);
  });

  const sealText = document.querySelector('[data-seal-text]');
  if (sealText) {
    sealText.textContent = 'BRANDING · 360° · ' + SITE_CONFIG.studioName + ' ·';
  }

  const channels = {
    email: SITE_CONFIG.contactEmail.trim(),
    whatsapp: SITE_CONFIG.whatsappNumber.trim(),
    instagram: SITE_CONFIG.instagramUrl.trim(),
    linkedin: SITE_CONFIG.linkedinUrl.trim()
  };

  document.querySelectorAll('[data-channel]').forEach((el) => {
    const type = el.dataset.channel;
    const value = channels[type] || '';
    if (!value) {
      el.hidden = true;
      return;
    }

    let href = '';
    if (type === 'email') {
      href = 'mailto:' + value;
    } else if (type === 'whatsapp') {
      const digits = value.replace(/\D/g, '');
      if (!digits) {
        el.hidden = true;
        return;
      }
      href = 'https://wa.me/' + digits;
    } else {
      href = /^https?:\/\//i.test(value) ? value : 'https://' + value.replace(/^\/+/, '');
    }

    el.setAttribute('href', href);
    el.hidden = false;

    const valueNode = el.querySelector('[data-channel-value]');
    if (valueNode && (type === 'email' || type === 'whatsapp')) {
      valueNode.textContent = value;
    }
  });

  const contactChannels = document.getElementById('contact-channels');
  if (contactChannels) {
    contactChannels.hidden = !contactChannels.querySelector('[data-channel]:not([hidden])');
  }

  const socials = document.querySelector('.socials');
  if (socials) {
    socials.hidden = !socials.querySelector('[data-channel]:not([hidden])');
  }
}

function initLanguageButtons() {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.lang === currentLang) return;
      applyTranslations(button.dataset.lang, true);
    });
  });
}

function initMobileMenu() {
  const menuButton = document.querySelector('.menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!menuButton || !menu) return;

  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', t(open ? 'a11y.closeMenu' : 'a11y.openMenu'));
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (menuButton.getAttribute('aria-expanded') !== 'true') return;
    if (!event.target.closest('.site-header')) setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) setMenu(false);
  });
}

function initReveal() {
  const elements = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach((el) => observer.observe(el));

  window.addEventListener('load', () => {
    window.setTimeout(() => {
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-visible');
        }
      });
    }, 1200);
  });
}

function initCustomAssets() {
  if (!SITE_CONFIG.useCustomAssets) return;

  document.querySelectorAll('[data-portrait]').forEach((portrait) => {
    const src = portrait.dataset.asset;
    if (!src) return;

    const img = document.createElement('img');
    img.className = 'portrait__img';
    img.src = src;
    img.alt = t(portrait.dataset.altKey || '');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.dataset.altKey = portrait.dataset.altKey || '';
    img.addEventListener('load', () => portrait.classList.add('is-custom'));
    img.addEventListener('error', () => {
      img.remove();
      portrait.classList.remove('is-custom');
    });
    portrait.appendChild(img);
  });

  document.querySelectorAll('[data-visual]').forEach((visual) => {
    const src = visual.dataset.asset;
    if (!src) return;

    const img = document.createElement('img');
    img.className = 'visual__img';
    img.src = src;
    img.alt = t(visual.dataset.altKey || '');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.dataset.altKey = visual.dataset.altKey || '';
    img.addEventListener('load', () => visual.classList.add('is-custom'));
    img.addEventListener('error', () => {
      img.remove();
      visual.classList.remove('is-custom');
    });
    visual.appendChild(img);
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const success = document.getElementById('form-success');
  const resetButton = document.getElementById('reset-form');
  const submitButton = document.getElementById('submit-btn');
  const errorGeneric = document.getElementById('form-error');

  const fields = {
    name: form.querySelector('#name'),
    email: form.querySelector('#email'),
    company: form.querySelector('#company'),
    service: form.querySelector('#service'),
    message: form.querySelector('#message'),
    hp: form.querySelector('#website_hp')
  };

  let submitting = false;

  const hideGenericError = () => {
    if (!errorGeneric) return;
    errorGeneric.hidden = true;
  };

  const clearFieldError = (field) => {
    if (!field) return;
    const wrapper = field.closest('.field');
    if (wrapper) wrapper.classList.remove('has-error');
    field.removeAttribute('aria-invalid');
    const errorNode = document.querySelector('[data-error-for="' + field.name + '"]');
    if (errorNode) {
      errorNode.textContent = '';
      errorNode.removeAttribute('data-error-key');
    }
  };

  const setFieldError = (field, key) => {
    if (!field) return;
    const wrapper = field.closest('.field');
    if (wrapper) wrapper.classList.add('has-error');
    field.setAttribute('aria-invalid', 'true');
    const errorNode = document.querySelector('[data-error-for="' + field.name + '"]');
    if (errorNode) {
      errorNode.dataset.errorKey = key;
      errorNode.textContent = t(key);
    }
  };

  const clearAllErrors = () => {
    Object.values(fields).forEach((field) => clearFieldError(field));
    hideGenericError();
  };

  const validateForm = () => {
    let valid = true;
    let firstInvalid = null;

    const markInvalid = (field, key) => {
      setFieldError(field, key);
      if (!firstInvalid) firstInvalid = field;
      valid = false;
    };

    const nameValue = fields.name.value.trim();
    const emailValue = fields.email.value.trim();
    const serviceValue = fields.service.value;
    const messageValue = fields.message.value.trim();

    clearAllErrors();

    if (!nameValue) markInvalid(fields.name, 'form.error.name');

    if (!emailValue) {
      markInvalid(fields.email, 'form.error.email');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
      markInvalid(fields.email, 'form.error.emailInvalid');
    }

    if (!serviceValue) markInvalid(fields.service, 'form.error.service');
    if (!messageValue) markInvalid(fields.message, 'form.error.message');

    if (firstInvalid) firstInvalid.focus();
    return valid;
  };

  const setSubmitting = (on) => {
    submitting = on;
    submitButton.disabled = on;
    submitButton.dataset.mode = on ? 'sending' : 'idle';
    const label = submitButton.querySelector('[data-i18n]');
    if (label) {
      label.dataset.i18n = on ? 'form.sending' : 'form.submit';
      label.textContent = t(on ? 'form.sending' : 'form.submit');
    }
  };

  const showSuccess = () => {
    form.hidden = true;
    if (success) {
      success.hidden = false;
      success.focus({ preventScroll: true });
      success.scrollIntoView({ block: 'center' });
    }
    form.reset();
    clearAllErrors();
  };

  form.addEventListener('input', (event) => {
    const field = event.target;
    if (field.matches('input, textarea, select')) {
      clearFieldError(field);
      hideGenericError();
    }
  });

  form.addEventListener('change', (event) => {
    const field = event.target;
    if (field.matches('input, textarea, select')) {
      clearFieldError(field);
      hideGenericError();
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting) return;

    hideGenericError();

    // Honeypot: un humano no completa este campo.
    if (fields.hp && fields.hp.value.trim() !== '') {
      showSuccess();
      return;
    }

    if (!validateForm()) return;

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const company = fields.company.value.trim();
    const service = fields.service.options[fields.service.selectedIndex]
      ? fields.service.options[fields.service.selectedIndex].textContent.trim()
      : fields.service.value;
    const message = fields.message.value.trim();

    setSubmitting(true);

    try {
      const isDemoMode = !SITE_CONFIG.web3formsKey || SITE_CONFIG.web3formsKey === '__WEB3FORMS_ACCESS_KEY__';

      if (isDemoMode) {
        await new Promise((resolve) => window.setTimeout(resolve, 500));
        console.warn('CITRA. — Formulario en modo demo: configurá SITE_CONFIG.web3formsKey para enviar consultas reales.');
        showSuccess();
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsKey,
          subject: 'Nueva consulta web (' + service + ') - ' + name,
          from_name: SITE_CONFIG.studioName,
          name: name,
          email: email,
          company: company,
          service: service,
          message: message
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        showSuccess();
      } else {
        throw new Error((result && result.message) || 'No se pudo enviar la consulta');
      }
    } catch (error) {
      console.warn('CITRA. — No se pudo enviar el formulario:', error);
      if (errorGeneric) {
        errorGeneric.dataset.errorKey = 'form.error.generic';
        errorGeneric.textContent = t('form.error.generic');
        errorGeneric.hidden = false;
      }
    } finally {
      setSubmitting(false);
    }
  });

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (success) success.hidden = true;
      form.hidden = false;
      form.reset();
      clearAllErrors();
      fields.name.focus();
    });
  }
}

function init() {
  applyConfig();
  applyTranslations(getSavedLang(), false);
  initLanguageButtons();
  initMobileMenu();
  initCustomAssets();
  initReveal();
  initContactForm();
}

init();
