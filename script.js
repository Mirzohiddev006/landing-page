// ============================================
// EDUPOSTER LANDING PAGE — SCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Scroll reveal ----
  const reveals = document.querySelectorAll(
    '.problem-card, .feature-card, .audience-card, .tcard, .team-card, .price-card, .growth-step, .mstat, .survey-bar'
  );

  reveals.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));

  // ---- Navbar scroll style ----
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(11,20,55,0.97)';
    } else {
      nav.style.background = 'rgba(11,20,55,0.85)';
    }
  });

  // ---- Animated bar widths (trigger on scroll) ----
  const bars = document.querySelectorAll('.bar-fill');
  bars.forEach(bar => {
    const finalWidth = bar.style.width;
    bar.style.width = '0%';
    
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.width = finalWidth;
          }, 200);
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    barObserver.observe(bar);
  });

  // ---- Counter animation ----
  function animateCounter(el, end, suffix = '') {
    const duration = 1800;
    const start = 0;
    const startTime = performance.now();
    const isDecimal = String(end).includes('.');

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ---- Active nav link highlight ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` 
        ? 'var(--white)' 
        : 'var(--muted)';
    });
  });

  // ---- Smooth scroll for nav links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Parallax on hero circles ----
  const circles = document.querySelectorAll('.hero-bg-circles .circle');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    circles.forEach((circle, i) => {
      const speed = 0.1 + i * 0.05;
      circle.style.transform = `translateY(${y * speed}px)`;
    });
  });

});
