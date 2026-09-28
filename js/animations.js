/* ==========================================
   SCROLL ANIMATIONS & COUNTERS
   IntersectionObserver, Stat Counters, Terminal Typing
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 2. Animated Statistics Counters
  const counterElements = document.querySelectorAll('.stat-counter');
  let countersStarted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero-stats-row') || document.querySelector('.section-padding');
  if (statsSection) counterObserver.observe(statsSection);

  function animateCounters() {
    counterElements.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000;
      const stepTime = 30;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target + (counter.getAttribute('data-prefix') || '+');
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current) + (counter.getAttribute('data-prefix') || '+');
        }
      }, stepTime);
    });
  }

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // 4. Interactive Hero Code Terminal Simulator
  const terminalOutput = document.getElementById('terminal-response');
  if (terminalOutput) {
    const prompts = [
      "Initializing Wah AI Agent Pipeline v4.2...",
      "Connecting to DeepSeek / OpenAI LLM Clusters...",
      "Analyzing RAG Knowledge Embeddings...",
      "System Status: 100% Operational (99.9% Accuracy)"
    ];

    let pIndex = 0;
    setInterval(() => {
      pIndex = (pIndex + 1) % prompts.length;
      terminalOutput.style.opacity = 0;
      setTimeout(() => {
        terminalOutput.textContent = prompts[pIndex];
        terminalOutput.style.opacity = 1;
      }, 300);
    }, 3500);
  }
});
