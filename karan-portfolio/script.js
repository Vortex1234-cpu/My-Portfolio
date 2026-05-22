document.addEventListener('DOMContentLoaded', () => {

  // Nav scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => nav?.classList.toggle('scrolled', window.scrollY > 30));

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger?.addEventListener('click', () => {
    const open = navLinks?.classList.toggle('open');
    const [s1, , s3] = hamburger.querySelectorAll('span');
    const s2 = hamburger.querySelectorAll('span')[1];
    if (open) {
      s1.style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
      s2.style.opacity = '0';
      s3.style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
    } else {
      hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
    }
  });
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger?.querySelectorAll('span').forEach(s => s.style.cssText = '');
  }));

  // Active nav
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });

  // Intersection observer for .observe
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.observe').forEach(el => io.observe(el));

  // Skill bars
  const barIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach(b => {
          setTimeout(() => b.style.width = b.dataset.width, 250);
        });
        barIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-bar-item').forEach(el => barIO.observe(el));

  // Typing effect
  const typingEl = document.querySelector('.typing-text');
  if (typingEl) {
    const words = ['Full Stack Developer', 'AI / ML Engineer', 'Software Engineer', 'Problem Solver'];
    let wi = 0, ci = 0, del = false;
    (function type() {
      const w = words[wi];
      typingEl.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
      if (!del && ci === w.length) { del = true; setTimeout(type, 1800); return; }
      if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
      setTimeout(type, del ? 50 : 90);
    })();
  }

  // Project filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      document.querySelectorAll('.project-card[data-cat]').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    });
  });

});