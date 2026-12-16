/* ==========================================================================
   Gayathri Portfolio — Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAnimatedRole();
  initNavigation();
  initScrollEffects();
  initSpotlightCards();
  initSkillFilters();
  initProjectFiltersAndModal();
  initContactInteractions();
});

/* --------------------------------------------------------------------------
   1. Animated Role Text ("Aspiring Full Stack Developer")
   -------------------------------------------------------------------------- */
function initAnimatedRole() {
  const roleEl = document.getElementById('animatedRole');
  if (!roleEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    roleEl.textContent = 'Aspiring Full Stack Developer';
    return;
  }

  const phrases = [
    'Aspiring Full Stack Developer',
    'MERN Stack Web Builder',
    'CSE Problem Solver'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  // Hold the primary phrase first so visitors immediately see "Aspiring Full Stack Developer"
  setTimeout(tick, 2800);

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    roleEl.textContent = currentPhrase.slice(0, Math.max(1, charIndex));

    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && charIndex >= currentPhrase.length) {
      isDeleting = true;
      // Hold "Aspiring Full Stack Developer" longer than secondary phrases
      delay = phraseIndex === 0 ? 3400 : 2100;
    } else if (isDeleting && charIndex <= 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  }
}

/* --------------------------------------------------------------------------
   2. Responsive Navigation & Mobile Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  if (!hamburgerBtn || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove('open');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  };

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 24) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   3. Scroll Progress, Active Section Spy & Reveal Observer
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const progressBar = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const revealEls = document.querySelectorAll('.reveal');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
}

/* --------------------------------------------------------------------------
   4. Interactive Spotlight Hover Glow
   -------------------------------------------------------------------------- */
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Skill Category Filters
   -------------------------------------------------------------------------- */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-skill-filter');

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const cardCat = card.getAttribute('data-skill-cat');
        const show = category === 'all' || cardCat === category;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('visible');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Project Filters & Details Modal
   -------------------------------------------------------------------------- */
function initProjectFiltersAndModal() {
  const filterBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('.project-card');
  const emptyNotice = document.getElementById('projectsEmpty');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-project-filter');

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const cardCat = card.getAttribute('data-project-cat');
        const show = category === 'all' || cardCat === category;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.add('visible');
          visibleCount += 1;
        }
      });

      if (emptyNotice) {
        emptyNotice.hidden = visibleCount > 0;
      }
    });
  });

  const projectData = {
    'personal-portfolio': {
      badge: 'Personal Project',
      title: 'Personal Portfolio Website',
      desc: 'A modern and responsive personal portfolio website designed to showcase my educational background, technical skills, internship experience, and projects.',
      highlights: [
        'Responsive user interface',
        'Modern dark theme',
        'Smooth animations',
        'Interactive navigation',
        'Skills and projects showcase'
      ],
      stack: ['HTML', 'CSS', 'JavaScript']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const closeTriggers = [document.getElementById('modalClose'), document.getElementById('modalCloseBtn')];

  if (!modal) return;

  const openModal = (id) => {
    const item = projectData[id];
    if (!item) return;

    modalBadge.textContent = item.badge;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalHighlights.innerHTML = item.highlights.map((point) => `<li>${point}</li>`).join('');
    modalStack.innerHTML = item.stack.map((tech) => `<span>${tech}</span>`).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.details-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-project')));
  });

  closeTriggers.forEach((btn) => {
    if (btn) btn.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* --------------------------------------------------------------------------
   7. Contact Copy, Form Handling & Resume Toast
   -------------------------------------------------------------------------- */
function initContactInteractions() {
  const copyBtn = document.querySelector('[data-copy]');
  const contactForm = document.getElementById('contactForm');
  const downloadBtn = document.getElementById('downloadResumeBtn');

  if (copyBtn) {
    copyBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const value = copyBtn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = 'Copied!';
        showToast(`Email copied: ${value}`);
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        showToast(`Email: ${value}`);
      }
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      showToast('Downloading Gayathri_Resume.pdf...');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out your name, email, and message.');
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        showToast('Please enter a valid email address.');
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:gayathri20080120@gmail.com?subject=${subject}&body=${body}`;
      showToast(`Thanks ${name}! Opening your email app for gayathri20080120@gmail.com.`);
      contactForm.reset();
    });
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3400);
}
