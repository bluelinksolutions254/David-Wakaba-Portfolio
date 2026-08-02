document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- SCROLL PROGRESS ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = h > 0 ? `${(y / h) * 100}%` : '0%';
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- MOBILE SIDEBAR TOGGLE ---------- */
  const mobileToggle = document.getElementById('mobileToggle');
  const sidebar = document.getElementById('sidebar');
  mobileToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
  });
  document.querySelectorAll('#sideNav a').forEach(a => a.addEventListener('click', () => {
    sidebar.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', false);
    document.body.classList.remove('menu-open');
  }));

  /* ---------- ACTIVE NAV (sidebar + rail) ---------- */
  const sections = document.querySelectorAll('.slide[id]');
  const navLinks = document.querySelectorAll('[data-nav]');
  const railLinks = document.querySelectorAll('[data-rail]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        railLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- BACK TO TOP ---------- */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- TYPED ROLE ---------- */
  const roles = [
    'Digital Marketing Strategist',
    'Software Developer',
    'Web Developer',
    'UI/UX Designer',
    'Graphics Designer',
    'Content Creator',
    'Social Media Manager'
  ];
  const typedEl = document.getElementById('typedRole');
  let roleIndex = 0, charIndex = 0, deleting = false;
  function typeLoop() {
    const word = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) { deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      charIndex--;
      typedEl.textContent = word.slice(0, charIndex);
      if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  if (typedEl) { typedEl.textContent = ''; typeLoop(); }

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), (i % 6) * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- PORTFOLIO FILTER ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const projectCards = document.querySelectorAll('.portfolio-card');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---------- CONTACT FORM ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.style.color = '#C0392B';
      status.textContent = 'Please fill in all required fields.';
      return;
    }
    status.style.color = 'var(--yellow-deep)';
    status.textContent = "Thanks — your message has been noted. I'll get back to you shortly.";
    form.reset();
  });
});
