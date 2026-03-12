/* ============================================
   Demo Wizard — Shared Logic
   ============================================ */

const WizardApp = (() => {
  const STORAGE_KEY = 'wizard_data';
  const PAGES = ['index.html', 'preferences.html', 'account.html', 'review.html', 'success.html'];

  /* ---------- Storage ---------- */

  function savePageData(page, data) {
    const all = getAllData();
    all[page] = data;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }

  function getPageData(page) {
    return getAllData()[page] || {};
  }

  function getAllData() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function clearAll() {
    sessionStorage.removeItem(STORAGE_KEY);
  }

  /* ---------- Navigation ---------- */

  function getCurrentPageIndex() {
    let path = window.location.pathname.split('/').pop() || 'index.html';
    if (!path.includes('.')) path += '.html';
    const idx = PAGES.indexOf(path);
    return idx >= 0 ? idx : 0;
  }

  function goTo(page) {
    window.location.href = page;
  }

  function goNext() {
    const idx = getCurrentPageIndex();
    if (idx < PAGES.length - 1) goTo(PAGES[idx + 1]);
  }

  function goPrev() {
    const idx = getCurrentPageIndex();
    if (idx > 0) goTo(PAGES[idx - 1]);
  }

  /* ---------- Progress Bar ---------- */

  function initProgressBar() {
    const bar = document.querySelector('.progress-bar');
    if (!bar) return;

    const currentIdx = getCurrentPageIndex();
    const steps = bar.querySelectorAll('.progress-step');
    const track = bar.querySelector('.track');

    steps.forEach((step, i) => {
      if (i < currentIdx) step.classList.add('completed');
      else if (i === currentIdx) step.classList.add('active');
    });

    if (track && steps.length > 1) {
      const pct = (currentIdx / (steps.length - 1)) * 100;
      track.style.width = pct + '%';
    }
  }

  /* ---------- Validation ---------- */

  const validators = {
    required(value) {
      if (typeof value === 'string') return value.trim().length > 0;
      if (Array.isArray(value)) return value.length > 0;
      return value != null && value !== '';
    },

    email(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    },

    phone(value) {
      return /^\+?[\d\s\-()]{7,15}$/.test(value.trim());
    },

    minLength(value, min) {
      return value.trim().length >= min;
    },

    maxLength(value, max) {
      return value.trim().length <= max;
    },

    match(value, otherValue) {
      return value === otherValue;
    },

    passwordStrength(value) {
      let score = 0;
      if (value.length >= 8) score++;
      if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
      if (/\d/.test(value)) score++;
      if (/[^a-zA-Z0-9]/.test(value)) score++;
      return score; // 0–4
    }
  };

  function showError(field, message) {
    const input = typeof field === 'string' ? document.getElementById(field) : field;
    if (!input) return;

    input.classList.add('error');
    input.classList.remove('valid');

    const errorEl = input.closest('.form-group')?.querySelector('.error-message');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  function clearError(field) {
    const input = typeof field === 'string' ? document.getElementById(field) : field;
    if (!input) return;

    input.classList.remove('error');

    const errorEl = input.closest('.form-group')?.querySelector('.error-message');
    if (errorEl) {
      errorEl.classList.remove('visible');
    }
  }

  function markValid(field) {
    const input = typeof field === 'string' ? document.getElementById(field) : field;
    if (!input) return;

    input.classList.remove('error');
    input.classList.add('valid');
    clearError(field);
  }

  function validateField(fieldId, rules) {
    const input = document.getElementById(fieldId);
    if (!input) return true;

    const value = input.value;

    for (const rule of rules) {
      if (rule.type === 'required' && !validators.required(value)) {
        showError(fieldId, rule.message || 'This field is required');
        return false;
      }
      if (rule.type === 'email' && value && !validators.email(value)) {
        showError(fieldId, rule.message || 'Enter a valid email address');
        return false;
      }
      if (rule.type === 'phone' && value && !validators.phone(value)) {
        showError(fieldId, rule.message || 'Enter a valid phone number');
        return false;
      }
      if (rule.type === 'minLength' && value && !validators.minLength(value, rule.min)) {
        showError(fieldId, rule.message || `Minimum ${rule.min} characters`);
        return false;
      }
      if (rule.type === 'maxLength' && value && !validators.maxLength(value, rule.max)) {
        showError(fieldId, rule.message || `Maximum ${rule.max} characters`);
        return false;
      }
      if (rule.type === 'match') {
        const otherInput = document.getElementById(rule.matchField);
        if (otherInput && !validators.match(value, otherInput.value)) {
          showError(fieldId, rule.message || 'Fields do not match');
          return false;
        }
      }
    }

    if (value) markValid(fieldId);
    else clearError(fieldId);
    return true;
  }

  function validateRadioGroup(name, message) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    if (!checked) {
      const group = document.querySelector(`input[name="${name}"]`)?.closest('.form-group');
      const errorEl = group?.querySelector('.error-message');
      if (errorEl) {
        errorEl.textContent = message || 'Please select an option';
        errorEl.classList.add('visible');
      }
      return false;
    }
    const group = document.querySelector(`input[name="${name}"]`)?.closest('.form-group');
    const errorEl = group?.querySelector('.error-message');
    if (errorEl) errorEl.classList.remove('visible');
    return true;
  }

  function validateCheckbox(fieldId, message) {
    const input = document.getElementById(fieldId);
    if (!input || !input.checked) {
      showError(fieldId, message || 'This field is required');
      return false;
    }
    clearError(fieldId);
    return true;
  }

  /* ---------- Form Data Collection ---------- */

  function collectFormData(form) {
    const data = {};
    const formData = new FormData(form);
    for (const [key, value] of formData.entries()) {
      if (data[key]) {
        if (Array.isArray(data[key])) data[key].push(value);
        else data[key] = [data[key], value];
      } else {
        data[key] = value;
      }
    }
    // Collect unchecked checkboxes as false
    form.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      if (!formData.has(cb.name)) data[cb.name] = false;
    });
    return data;
  }

  /* ---------- Live Validation Binding ---------- */

  function bindLiveValidation(fieldId, rules) {
    const input = document.getElementById(fieldId);
    if (!input) return;

    input.addEventListener('blur', () => validateField(fieldId, rules));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(fieldId, rules);
      }
    });
  }

  /* ---------- Init ---------- */

  function init() {
    initProgressBar();
  }

  // Auto-init on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', init);

  /* ---------- Public API ---------- */
  return {
    savePageData,
    getPageData,
    getAllData,
    clearAll,
    goTo,
    goNext,
    goPrev,
    getCurrentPageIndex,
    validators,
    validateField,
    validateRadioGroup,
    validateCheckbox,
    showError,
    clearError,
    markValid,
    collectFormData,
    bindLiveValidation,
    PAGES
  };
})();
