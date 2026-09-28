/* ==========================================
   INTERACTIVE TECH CLOUD & MATRIX
   Category tabs & technology cards
   ========================================== */

const techData = {
  frontend: [
    { name: 'React', desc: 'UI Library', level: 'Expert', color: '#61DAFB' },
    { name: 'Next.js 14', desc: 'Full Stack Framework', level: 'Expert', color: '#FFFFFF' },
    { name: 'TypeScript', desc: 'Type-Safe Code', level: 'Expert', color: '#3178C6' },
    { name: 'Vue.js / Nuxt', desc: 'Progressive Framework', level: 'Advanced', color: '#4FC08D' },
    { name: 'Tailwind / CSS3', desc: 'Design Systems', level: 'Expert', color: '#38BDF8' },
    { name: 'Three.js / WebGL', desc: '3D Graphics', level: 'Advanced', color: '#000000' }
  ],
  backend: [
    { name: 'Node.js', desc: 'Event-driven Runtime', level: 'Expert', color: '#5FA04E' },
    { name: 'Python', desc: 'AI & Backend', level: 'Expert', color: '#3776AB' },
    { name: 'Go (Golang)', desc: 'High-Concurrency Services', level: 'Expert', color: '#00ADD8' },
    { name: 'FastAPI', desc: 'Async Microservices', level: 'Expert', color: '#059669' },
    { name: 'GraphQL', desc: 'Flexible Query API', level: 'Advanced', color: '#E535AB' },
    { name: 'gRPC / Protobuf', desc: 'RPC Architecture', level: 'Advanced', color: '#244C5A' }
  ],
  ai: [
    { name: 'PyTorch', desc: 'Deep Learning', level: 'Expert', color: '#EE4C2C' },
    { name: 'TensorFlow', desc: 'Machine Learning', level: 'Expert', color: '#FF6F00' },
    { name: 'LangChain / LlamaIndex', desc: 'LLM Orchestration', level: 'Expert', color: '#1C3C3C' },
    { name: 'OpenAI API / DeepSeek', desc: 'Frontier Models', level: 'Expert', color: '#10A37F' },
    { name: 'Hugging Face', desc: 'Open Source Models', level: 'Expert', color: '#FFD21E' },
    { name: 'MediaPipe / OpenCV', desc: 'Computer Vision', level: 'Advanced', color: '#5C3EE8' }
  ],
  databases: [
    { name: 'PostgreSQL', desc: 'Relational DB', level: 'Expert', color: '#4169E1' },
    { name: 'Pinecone / Qdrant', desc: 'Vector Database', level: 'Expert', color: '#0B0F19' },
    { name: 'Redis', desc: 'In-Memory Cache & PubSub', level: 'Expert', color: '#DC2626' },
    { name: 'MongoDB', desc: 'NoSQL Document DB', level: 'Expert', color: '#47A248' },
    { name: 'Supabase / Firebase', desc: 'BaaS & Realtime', level: 'Expert', color: '#3ECF8E' },
    { name: 'ClickHouse', desc: 'Analytical DB', level: 'Advanced', color: '#FFCC00' }
  ],
  cloud: [
    { name: 'AWS', desc: 'Cloud Infrastructure', level: 'Certified Expert', color: '#FF9900' },
    { name: 'Docker', desc: 'Containerization', level: 'Expert', color: '#2496ED' },
    { name: 'Kubernetes', desc: 'Container Orchestration', level: 'Expert', color: '#326CE5' },
    { name: 'Vercel / Cloudflare', desc: 'Edge Networks', level: 'Expert', color: '#000000' },
    { name: 'Terraform', desc: 'Infrastructure as Code', level: 'Advanced', color: '#7B42BC' },
    { name: 'CI/CD Pipelines', desc: 'GitHub Actions / GitLab', level: 'Expert', color: '#2088FF' }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const techGrid = document.getElementById('tech-grid');
  const techTabs = document.getElementById('tech-tabs');

  if (!techGrid) return;

  function renderTech(category = 'frontend') {
    techGrid.innerHTML = '';
    const items = techData[category] || techData.frontend;

    items.forEach(t => {
      const card = document.createElement('div');
      card.className = 'glass-card tech-card glow-on-hover reveal-on-scroll is-visible';
      card.innerHTML = `
        <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(56, 189, 248, 0.1); display: flex; align-items: center; justify-content: center; font-weight: bold; color: var(--primary-accent); margin-bottom: 0.5rem;">
          ${t.name.substring(0, 2).toUpperCase()}
        </div>
        <h4 style="font-size: 1.1rem; margin-bottom: 0.2rem;">${t.name}</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">${t.desc}</p>
        <span class="pill-badge" style="font-size: 0.7rem;">${t.level}</span>
      `;
      techGrid.appendChild(card);
    });
  }

  if (techTabs) {
    techTabs.addEventListener('click', (e) => {
      if (e.target.classList.contains('tab-btn')) {
        document.querySelectorAll('#tech-tabs .tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const cat = e.target.getAttribute('data-tech');
        renderTech(cat);
      }
    });
  }

  renderTech('frontend');
});
