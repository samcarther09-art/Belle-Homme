
document.addEventListener('DOMContentLoaded', function () {
  const burgerBtn = document.getElementById('burgerBtn');
  const navLinks  = document.getElementById('navLinks');

  burgerBtn.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    burgerBtn.classList.toggle('open', isOpen);
    burgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      burgerBtn.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const navbarHeight = document.getElementById('navbar').offsetHeight;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - (navbarHeight - 1);
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    });
  });

  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 8px 24px rgba(0,0,0,0.35)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(function (header) {
    const item  = header.parentElement;
    const panel = item.querySelector('.accordion-panel');

    header.addEventListener('click', function () {
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item.active').forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove('active');
          openItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
          openItem.querySelector('.accordion-panel').style.maxHeight = null;
        }
      });

      if (isActive) {
        item.classList.remove('active');
        header.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  const contactForm       = document.getElementById('contactForm');
  const formConfirmation  = document.getElementById('formConfirmation');

  function validateField(fieldId, errorId, validatorFn, errorMessage) {
    const field   = document.getElementById(fieldId);
    const errorEl = document.getElementById(errorId);
    const isValid = validatorFn(field.value.trim());

    field.closest('.form-group').classList.toggle('has-error', !isValid);
    errorEl.textContent = isValid ? '' : errorMessage;

    return isValid;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    const digitsOnly = value.replace(/[^0-9]/g, '');
    return digitsOnly.length >= 8;
  }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    formConfirmation.classList.remove('show');
    formConfirmation.textContent = '';

    const isNameValid = validateField(
      'name', 'nameError',
      function (v) { return v.length >= 2; },
      'Veuillez indiquer votre nom (2 caractères minimum).'
    );

    const isEmailValid = validateField(
      'email', 'emailError',
      isValidEmail,
      'Veuillez saisir une adresse email valide.'
    );

    const isPhoneValid = validateField(
      'phone', 'phoneError',
      isValidPhone,
      'Veuillez saisir un numéro de téléphone valide.'
    );

    const isSubjectValid = validateField(
      'subject', 'subjectError',
      function (v) { return v !== ''; },
      'Veuillez choisir un sujet.'
    );

    const isMessageValid = validateField(
      'message', 'messageError',
      function (v) { return v.length >= 10; },
      'Votre message doit contenir au moins 10 caractères.'
    );

    const allValid = isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid;

    if (allValid) {
      const nameValue = document.getElementById('name').value.trim();

      formConfirmation.style.borderColor = '';
      formConfirmation.style.color = '';
      formConfirmation.textContent =
        'Merci ' + nameValue + ' ! Votre message a bien été envoyé. Notre équipe vous répondra sous 24h ouvrées.';
      formConfirmation.classList.add('show');

      contactForm.reset();

      document.querySelectorAll('.form-group').forEach(function (group) {
        group.classList.remove('has-error');
      });
      document.querySelectorAll('.error-msg').forEach(function (span) {
        span.textContent = '';
      });
    } else {
      formConfirmation.textContent = 'Merci de corriger les champs indiqués en rouge.';
      formConfirmation.style.borderColor = '#d97757';
      formConfirmation.style.color = '#e08a6b';
      formConfirmation.classList.add('show');
    }
  });

  ['name', 'email', 'phone', 'subject', 'message'].forEach(function (id) {
    const field = document.getElementById(id);
    field.addEventListener('input', function () {
      if (field.closest('.form-group').classList.contains('has-error')) {
        field.closest('.form-group').classList.remove('has-error');
        document.getElementById(id + 'Error').textContent = '';
      }
    });
  });

});
