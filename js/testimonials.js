/* ==========================================
   TESTIMONIALS SLIDER
   Smooth transition slider with arrow navigation & auto-play
   ========================================== */

const testimonials = [
  {
    quote: "Wah IT Services transformed our legacy healthcare workflow into an automated AI platform. Their machine learning model accuracy exceeded our internal benchmarks within 6 weeks.",
    author: "Dr. Marcus Vance",
    role: "Chief Technology Officer",
    company: "HealthVision Enterprise",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Their team built our high-frequency algorithmic trading web application from scratch. The WebSocket architecture handles over 100k messages/sec with zero latency. World-class engineers!",
    author: "Elena Rostova",
    role: "Head of Product",
    company: "Apex Capital Tech",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "The LLM agents developed by Wah IT Services automated 80% of our enterprise customer support inquiries while eliminating hallucination risks completely. Outstanding ROI.",
    author: "David Chen",
    role: "VP of Digital Innovation",
    company: "Global Logistics Group",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');

  if (!track) return;

  let currentIndex = 0;

  function renderSlides() {
    track.innerHTML = '';
    testimonials.forEach(item => {
      const slide = document.createElement('div');
      slide.className = 'testimonial-slide';
      slide.innerHTML = `
        <div class="glass-card testimonial-card">
          <div style="color: #F59E0B; font-size: 1.2rem; margin-bottom: 1.25rem;">★★★★★</div>
          <p style="font-size: 1.25rem; font-style: italic; margin-bottom: 2rem; color: var(--text-primary);">"${item.quote}"</p>
          <img src="${item.avatar}" alt="${item.author}" class="client-avatar">
          <h4 style="font-size: 1.15rem; margin-bottom: 0.25rem;">${item.author}</h4>
          <p style="font-size: 0.9rem; color: var(--primary-accent); font-weight: 500;">${item.role} • ${item.company}</p>
        </div>
      `;
      track.appendChild(slide);
    });
  }

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex === 0) ? testimonials.length - 1 : currentIndex - 1;
      updateSlider();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex === testimonials.length - 1) ? 0 : currentIndex + 1;
      updateSlider();
    });
  }

  // Auto-play timer
  setInterval(() => {
    currentIndex = (currentIndex === testimonials.length - 1) ? 0 : currentIndex + 1;
    updateSlider();
  }, 7000);

  renderSlides();
});
