/* ============================================================
   PAUL DAVID OKOU — PORTFOLIO
   JavaScript — Animations & Interactions
   ============================================================ */

(function () {
  'use strict';

  // --- Header scroll effect ---
  const header = document.getElementById('header');
  let lastScroll = 0;

  function onScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    lastScroll = scrollY;
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // --- Active nav link on scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header__nav-link');

  function updateActiveNav() {
    const scrollY = window.scrollY + 200;
    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // --- Mobile burger menu ---
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      burger.classList.toggle('active');
      burger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    nav.querySelectorAll('.header__nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = header ? header.offsetHeight : 0;
        var targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // --- Reveal on scroll (IntersectionObserver) ---
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // --- Skill bars animation ---
  var skillBars = document.querySelectorAll('.skill-bar__fill');

  if ('IntersectionObserver' in window) {
    var skillObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillBars.forEach(function (bar) {
      skillObserver.observe(bar);
    });
  } else {
    skillBars.forEach(function (bar) {
      bar.classList.add('animated');
    });
  }

  // --- Contact form validation ---
  var form = document.getElementById('contactForm');
  var formSuccess = document.getElementById('formSuccess');

  if (form) {
    var fields = {
      name: {
        el: document.getElementById('name'),
        error: document.getElementById('nameError'),
        validate: function (val) {
          if (!val.trim()) return 'Veuillez entrer votre nom.';
          if (val.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
          return '';
        }
      },
      email: {
        el: document.getElementById('email'),
        error: document.getElementById('emailError'),
        validate: function (val) {
          if (!val.trim()) return 'Veuillez entrer votre email.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) return 'Veuillez entrer un email valide.';
          return '';
        }
      },
      subject: {
        el: document.getElementById('subject'),
        error: document.getElementById('subjectError'),
        validate: function (val) {
          if (!val.trim()) return 'Veuillez entrer un sujet.';
          return '';
        }
      },
      message: {
        el: document.getElementById('message'),
        error: document.getElementById('messageError'),
        validate: function (val) {
          if (!val.trim()) return 'Veuillez entrer votre message.';
          if (val.trim().length < 10) return 'Le message doit contenir au moins 10 caractères.';
          return '';
        }
      }
    };

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      field.el.addEventListener('blur', function () {
        var msg = field.validate(field.el.value);
        field.error.textContent = msg;
        if (msg) {
          field.el.classList.add('error');
        } else {
          field.el.classList.remove('error');
        }
      });

      field.el.addEventListener('input', function () {
        if (field.el.classList.contains('error')) {
          var msg = field.validate(field.el.value);
          field.error.textContent = msg;
          if (!msg) field.el.classList.remove('error');
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hasError = false;

      Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        var msg = field.validate(field.el.value);
        field.error.textContent = msg;
        if (msg) {
          field.el.classList.add('error');
          hasError = true;
        } else {
          field.el.classList.remove('error');
        }
      });

      if (!hasError) {
        formSuccess.classList.add('show');
        form.reset();
        setTimeout(function () {
          formSuccess.classList.remove('show');
        }, 4000);
      }
    });
  }

  // --- Staggered reveal for service cards and skill categories ---
  function staggerReveal(selector, delay) {
    var items = document.querySelectorAll(selector);
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry, index) {
            if (entry.isIntersecting) {
              setTimeout(function () {
                entry.target.classList.add('visible');
              }, index * delay);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      items.forEach(function (el) { observer.observe(el); });
    }
  }

  staggerReveal('.service-card', 100);
  staggerReveal('.skill-category', 100);
  staggerReveal('.timeline__item', 150);

})();
