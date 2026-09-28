import './css/variables.css';
import './css/base.css';
import './css/glass-components.css';
import './css/animations.css';
import './css/sections.css';

import { NeuralCore3D } from './js/three/neural-core.js';
import { FloatingTechCubes3D } from './js/three/tech-cubes.js';
import { ScrollAnimationEngine } from './js/animations/scroll-engine.js';
import { InteractiveWidgets } from './js/components/interactive-widgets.js';
import { initContactForm } from './js/contact.js';
import './js/theme.js';

// Global error listener for monitoring & graceful diagnostics
window.addEventListener('error', (event) => {
  console.warn('[Wah IT Services Telemetry] Client Runtime Event:', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    time: new Date().toISOString()
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // Initialize 3D WebGL Neural Core in Hero
  new NeuralCore3D('hero-3d-canvas');

  // Initialize Background 3D Floating Shapes
  new FloatingTechCubes3D('bg-3d-canvas');

  // Initialize GSAP & Lenis Smooth Scroll Engine
  new ScrollAnimationEngine();

  // Initialize Interactive Widgets (ROI Calculator, Terminal, 3D Tilts, App Simulator)
  new InteractiveWidgets();

  // Initialize Contact Form with Validation, Loading States & Toasts
  initContactForm();

  // Mobile navigation menu toggle and auto-close on link click
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Auto-close menu when clicking any nav anchor on mobile
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Navbar dynamic floating animation on scroll
  const navbar = document.getElementById('navbar');
  const updateNavbarState = () => {
    if (!navbar) return;
    if (window.scrollY > 120) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateNavbarState, { passive: true });
  updateNavbarState();

  // Active Navigation Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  const updateActiveNav = () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        if (href === `#${currentId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
});
