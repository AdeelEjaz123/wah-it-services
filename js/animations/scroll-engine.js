import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

gsap.registerPlugin(ScrollTrigger);

export class ScrollAnimationEngine {
  constructor() {
    this.initLenis();
    this.initGSAPAnimations();
    this.initStatsCounters();
  }

  initLenis() {
    this.lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      smoothTouch: false
    });

    const navbar = document.getElementById('navbar');
    this.lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      if (navbar) {
        if (e.scroll > 360) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    });

    const raf = (time) => {
      this.lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    gsap.ticker.lagSmoothing(0);
  }

  initGSAPAnimations() {
    // Reveal headers & cards on scroll
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    revealElements.forEach((el) => {
      gsap.fromTo(
        el,
        {
          y: 45,
          opacity: 0,
          scale: 0.96
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Stagger service cards
    gsap.utils.toArray('.services-grid').forEach((grid) => {
      const cards = grid.querySelectorAll('.glass-card');
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 82%'
          }
        }
      );
    });

    // Timeline steps animation
    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: index % 2 === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%'
          }
        }
      );
    });
  }

  initStatsCounters() {
    const statCounters = document.querySelectorAll('.stat-counter');

    statCounters.forEach((counter) => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';

      ScrollTrigger.create({
        trigger: counter,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(
            { val: 0 },
            {
              val: target,
              duration: 2.2,
              ease: 'power2.out',
              onUpdate: function () {
                const current = Math.floor(this.targets()[0].val);
                counter.innerText = `${prefix}${current}${suffix}`;
              }
            }
          );
        }
      });
    });
  }
}
