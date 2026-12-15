/**
 * V5 Tech Innovations - Site Interactions
 * - Mobile navigation toggle
 * - Header scroll state
 * - Enquiry form validation + mailto handoff
 * - WhatsApp link configuration
 * - Footer year
 */
(function () {
  'use strict';

  // =========================================================
  // CONFIGURATION — update these values for your business
  // =========================================================
  var CONFIG = {
    // WhatsApp number in international format, digits only (no +, spaces, or dashes).
    // Currently set to the V5 Tech US office phone number.
    whatsappNumber: '17038140753',

    // Default message prefilled when a user clicks WhatsApp
    whatsappMessage: "Hello V5 Tech Innovations, I'd like to learn more about your staffing and IT services.",

    // Where enquiry form submissions are emailed (used for the mailto handoff)
    enquiryEmail: 'info@v5tech.ai'
  };

  var lenisInstance = null;

  // ---------------------------------------------------------
  // Lenis smooth scroll
  // ---------------------------------------------------------
  function initLenis() {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof window.Lenis !== 'function') return;

    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    function raf(time) {
      lenisInstance.raf(time);
      window.requestAnimationFrame(raf);
    }
    window.requestAnimationFrame(raf);
  }

  // ---------------------------------------------------------
  // WhatsApp links
  // ---------------------------------------------------------
  function buildWhatsAppUrl(message) {
    var text = encodeURIComponent(message || CONFIG.whatsappMessage);
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + text;
  }

  function initWhatsAppLinks() {
    var defaultUrl = buildWhatsAppUrl(CONFIG.whatsappMessage);
    var ids = ['whatsapp-float', 'cta-whatsapp', 'inline-whatsapp'];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute('href', defaultUrl);
    });

    // Also update any other inline wa.me links that use the placeholder number
    var links = document.querySelectorAll('a[href*="wa.me/"]');
    links.forEach(function (link) {
      // Keep custom text if present, otherwise use default
      var href = link.getAttribute('href') || '';
      if (href.indexOf('?text=') === -1) {
        link.setAttribute('href', defaultUrl);
      } else {
        link.setAttribute('href', href.replace(/wa\.me\/\d+/, 'wa.me/' + CONFIG.whatsappNumber));
      }
    });
  }

  // ---------------------------------------------------------
  // Header scroll state
  // ---------------------------------------------------------
  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------------------------------------------------------
  // Mobile navigation
  // ---------------------------------------------------------
  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    function openNav() {
      toggle.classList.add('is-open');
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.classList.add('nav-open');
      if (lenisInstance) lenisInstance.stop();
    }

    function closeNav() {
      toggle.classList.remove('is-open');
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('nav-open');
      if (lenisInstance) lenisInstance.start();
    }

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.contains('is-open');
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close when a nav link is clicked
    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeNav();
      });
    });

    // Dropdown menus (Legal, etc.)
    var dropdowns = nav.querySelectorAll('.nav-dropdown');
    function closeDropdowns() {
      dropdowns.forEach(function (dd) {
        dd.classList.remove('is-open');
        var btn = dd.querySelector('.nav-dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    dropdowns.forEach(function (dd) {
      var btn = dd.querySelector('.nav-dropdown-trigger');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = !dd.classList.contains('is-open');
        closeDropdowns();
        if (willOpen) {
          dd.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeDropdowns();
        if (nav.classList.contains('is-open')) {
          closeNav();
          toggle.focus();
        }
      }
    });

    // Reset nav state when resizing to desktop
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 800) {
          closeNav();
          closeDropdowns();
        }
      }, 100);
    });

    // Close when clicking outside the header
    document.addEventListener('click', function (e) {
      var header = document.getElementById('site-header');
      if (header && !header.contains(e.target)) {
        closeDropdowns();
        if (nav.classList.contains('is-open')) {
          closeNav();
        }
      }
    });
  }

  // ---------------------------------------------------------
  // Smooth anchor focus (accessibility enhancement)
  // ---------------------------------------------------------
  function initAnchorFocus() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        var target = document.querySelector(targetId);
        if (!target) return;

        if (lenisInstance) {
          e.preventDefault();
          lenisInstance.scrollTo(target, { offset: -80 });
        }

        // Move focus for keyboard/screen reader users
        window.setTimeout(function () {
          if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1');
          }
          try {
            target.focus({ preventScroll: true });
          } catch (err) {
            target.focus();
          }
        }, 250);
      });
    });
  }

  // ---------------------------------------------------------
  // Enquiry form
  // ---------------------------------------------------------
  function initForm() {
    var form = document.getElementById('enquiry-form');
    if (!form) return;

    var successBox = document.getElementById('form-success');

    function getField(id) {
      return form.querySelector('#' + id);
    }

    function getError(id) {
      return form.querySelector('#err-' + id);
    }

    function showError(id, message) {
      var field = getField(id);
      var error = getError(id);
      if (field) field.classList.add('has-error');
      if (error) error.textContent = message;
    }

    function clearError(id) {
      var field = getField(id);
      var error = getError(id);
      if (field) field.classList.remove('has-error');
      if (error) error.textContent = '';
    }

    function clearAllErrors() {
      ['fullName', 'email', 'service', 'message'].forEach(clearError);
    }

    function hideSuccess() {
      if (successBox) {
        successBox.classList.remove('show');
        successBox.setAttribute('aria-hidden', 'true');
      }
    }

    function showSuccess() {
      if (successBox) {
        successBox.classList.add('show');
        successBox.setAttribute('aria-hidden', 'false');
      }
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validate() {
      var valid = true;
      var firstInvalid = null;

      var fullName = (getField('fullName').value || '').trim();
      var email = (getField('email').value || '').trim();
      var service = (getField('service').value || '').trim();
      var message = (getField('message').value || '').trim();

      clearAllErrors();

      if (!fullName) {
        showError('fullName', 'Please enter your full name.');
        valid = false;
        firstInvalid = firstInvalid || getField('fullName');
      } else if (fullName.length < 2) {
        showError('fullName', 'Please enter a valid name.');
        valid = false;
        firstInvalid = firstInvalid || getField('fullName');
      }

      if (!email) {
        showError('email', 'Please enter your work email address.');
        valid = false;
        firstInvalid = firstInvalid || getField('email');
      } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email address (for example: you@company.com).');
        valid = false;
        firstInvalid = firstInvalid || getField('email');
      }

      if (!service) {
        showError('service', 'Please select a service.');
        valid = false;
        firstInvalid = firstInvalid || getField('service');
      }

      if (!message) {
        showError('message', 'Please tell us a bit about how we can help.');
        valid = false;
        firstInvalid = firstInvalid || getField('message');
      } else if (message.length < 10) {
        showError('message', 'Please add a few more details so we can assist you better.');
        valid = false;
        firstInvalid = firstInvalid || getField('message');
      }

      return { valid: valid, firstInvalid: firstInvalid };
    }

    // Clear field error on input/change
    ['fullName', 'email', 'service', 'message'].forEach(function (id) {
      var field = getField(id);
      if (!field) return;
      var eventName = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, function () {
        clearError(id);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      hideSuccess();

      var result = validate();
      if (!result.valid) {
        if (result.firstInvalid) {
          result.firstInvalid.focus();
        }
        return;
      }

      var fullName = getField('fullName').value.trim();
      var company = (getField('company').value || '').trim();
      var email = getField('email').value.trim();
      var phone = (getField('phone').value || '').trim();
      var service = getField('service').value.trim();
      var contactMethod = (getField('contactMethod').value || '').trim();
      var message = getField('message').value.trim();

      var subject = 'New Enquiry - ' + service + ' - ' + fullName;
      var bodyLines = [
        'New enquiry from the V5 Tech Innovations website',
        '--------------------------------------------------',
        '',
        'Full name: ' + fullName,
        'Company: ' + (company || 'Not provided'),
        'Email: ' + email,
        'Phone: ' + (phone || 'Not provided'),
        'Service interested in: ' + service,
        'Preferred contact method: ' + (contactMethod || 'Not specified'),
        '',
        'Message:',
        message,
        '',
        '--------------------------------------------------',
        'Sent via the website enquiry form'
      ];

      var mailto = 'mailto:' + encodeURIComponent(CONFIG.enquiryEmail)
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyLines.join('\n'));

      // Show confirmation and open the user's email client
      showSuccess();

      // Use a small delay so the success message renders before the mail client opens
      window.setTimeout(function () {
        window.location.href = mailto;
      }, 150);

      // Reset the form but keep the success message visible
      form.reset();
      clearAllErrors();
    });
  }

  // ---------------------------------------------------------
  // Footer year
  // ---------------------------------------------------------
  function initFooterYear() {
    var el = document.getElementById('footer-year');
    if (el) {
      el.textContent = '2027';
    }
  }

  // ---------------------------------------------------------
  // Capability tabs (AI Services & Cybersecurity pages)
  // ---------------------------------------------------------
  function initCapabilityTabs() {
    var groups = document.querySelectorAll('[data-cap-tabs]');
    groups.forEach(function (group) {
      var buttons = group.querySelectorAll('.cap-tab-btn');
      var panels = group.querySelectorAll('.cap-panel');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-tab-target');
          buttons.forEach(function (b) {
            b.classList.remove('is-active');
            b.setAttribute('aria-selected', 'false');
          });
          panels.forEach(function (p) {
            p.classList.remove('is-active');
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-selected', 'true');
          var targetPanel = document.getElementById(targetId);
          if (targetPanel) {
            targetPanel.classList.add('is-active');
          }
        });
      });
    });
  }

  // ---------------------------------------------------------
  // Init
  // ---------------------------------------------------------
  function init() {
    initLenis();
    initWhatsAppLinks();
    initHeader();
    initNav();
    initAnchorFocus();
    initCapabilityTabs();
    initForm();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
