(() => {
  'use strict';

  const CERTS = [
    {
      key: 'expo',
      kicker: 'CERT 01 // PROJECT EXPO',
      title: 'Smart Crop Fertility Sensor Using Alkaline Battery Waste',
      src: 'assets/cert_project_expo.png',
      alt: 'Project Expo Certificate issued by KPRIET for Abhishek Raaj (ECE C)',
      pdf: 'documents/Project_Expo_Certificate_ANTK4E-CE000612.pdf',
      meta: [
        ['CERTIFICATE NO.', 'ANTK4E-CE000612'],
        ['DATE & CLASS', '08-09-2026 · ECE C'],
        ['ORGANIZER', 'Dept. of Science & Humanities, KPRIET']
      ]
    },
    {
      key: 'fusion',
      kicker: 'CERT 02 // FUSION 2026 HACKATHON',
      title: 'Theme 6 – Safety, Security and Disaster Management',
      src: 'assets/cert_fusion_2026.png',
      alt: 'FUSION 2026 Hardware Hackathon Certificate issued by KPRIET and IIC for Abhishek Raaj B R (I EC-C)',
      pdf: 'documents/Fusion_2026_Hackathon_Certificate_T40.pdf',
      meta: [
        ['TEAM ID', 'Team T40 (IIC Initiative)'],
        ['DATE & CLASS', '04–05 Dec 2026 · I EC-C'],
        ['ORGANIZER', 'Dept. of First Year Engg, KPRIET']
      ]
    }
  ];

  // Theme toggle (Dark default, switches to Light cream/espresso palette)
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');
  const themeLabel = document.getElementById('theme-label');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    sunIcon.hidden = !isDark;
    moonIcon.hidden = isDark;
    themeLabel.textContent = isDark ? 'Light' : 'Dark';
    localStorage.setItem('ar-theme', theme);
  };

  applyTheme(localStorage.getItem('ar-theme') || 'dark');
  toggleBtn?.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Active nav highlighting
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const updateNav = () => {
    const y = window.scrollY + 140;
    let activeId = 'home';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop) activeId = sec.id;
    });
    if (activeId === 'directory') activeId = 'home';
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Skill filter pills
  const pills = document.querySelectorAll('.filter-pill');
  const skillCards = document.querySelectorAll('.skill-card');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const f = pill.dataset.filter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('active', active);
        p.setAttribute('aria-selected', String(active));
      });
      skillCards.forEach((card) => {
        card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  // Certificate modal (loads image on demand)
  const certModal = document.getElementById('cert-modal');
  const certImg = document.getElementById('cert-modal-img');
  let activeIdx = 0;

  const renderCert = (i) => {
    activeIdx = (i + CERTS.length) % CERTS.length;
    const c = CERTS[activeIdx];
    document.getElementById('cert-modal-kicker').textContent = c.kicker;
    document.getElementById('cert-modal-title').textContent = c.title;
    certImg.src = c.src;
    certImg.alt = c.alt;
    document.getElementById('cert-download-link').href = c.pdf;
    document.getElementById('cert-modal-meta').innerHTML = c.meta
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
  };

  const openCert = (key) => {
    renderCert(CERTS.findIndex((c) => c.key === key));
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeCert = () => {
    certModal.hidden = true;
    certImg.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-cert]').forEach((b) => {
    b.addEventListener('click', () => openCert(b.dataset.openCert));
  });
  document.getElementById('cert-modal-close')?.addEventListener('click', closeCert);
  document.getElementById('cert-prev-btn')?.addEventListener('click', () => renderCert(activeIdx - 1));
  document.getElementById('cert-next-btn')?.addEventListener('click', () => renderCert(activeIdx + 1));
  certModal?.addEventListener('click', (e) => { if (e.target === certModal) closeCert(); });

  // Resume modal
  const resumeModal = document.getElementById('resume-modal');
  const openResume = () => { resumeModal.hidden = false; document.body.style.overflow = 'hidden'; };
  const closeResume = () => { resumeModal.hidden = true; document.body.style.overflow = ''; };
  document.getElementById('open-resume-btn')?.addEventListener('click', openResume);
  document.getElementById('resume-modal-close')?.addEventListener('click', closeResume);
  resumeModal?.addEventListener('click', (e) => { if (e.target === resumeModal) closeResume(); });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCert(); closeResume(); }
    if (!certModal.hidden && e.key === 'ArrowRight') renderCert(activeIdx + 1);
    if (!certModal.hidden && e.key === 'ArrowLeft') renderCert(activeIdx - 1);
  });

  // Clipboard copy toast
  const toast = document.getElementById('toast');
  let timer;
  const notify = (msg) => {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 2200);
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try { await navigator.clipboard.writeText(val); } catch {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      notify(`Copied ${val}`);
    });
  });
})();
