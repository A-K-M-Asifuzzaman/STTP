import { useState } from 'react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import { useInView } from '../hooks/useInView';

const ALL_PROJECTS = [
  { id: 1, name: 'AI Research Assistant', cat: 'ai', tags: ['RAG', 'LangChain', 'GPT-4', 'FastAPI', 'React'], desc: 'An intelligent research tool that ingests academic papers, synthesizes knowledge graphs, and answers complex domain queries with source citations.', gradient: 'linear-gradient(135deg, #0a0a2e 0%, #1a0a3e 100%)', accent: '#8b5cf6', label: 'AI / LLM' },
  { id: 2, name: 'AI Customer Support Agent', cat: 'ai', tags: ['AutoGen', 'OpenAI', 'Pinecone', 'Node.js'], desc: 'Autonomous multi-agent support system that resolves 80% of tickets without human intervention, learns from feedback.', gradient: 'linear-gradient(135deg, #0a1e0a 0%, #0a2e1e 100%)', accent: '#39ff14', label: 'AI / LLM' },
  { id: 3, name: 'FinTech Analytics Dashboard', cat: 'web', tags: ['Python', 'TensorFlow', 'React', 'PostgreSQL'], desc: 'Real-time financial analytics with ML-powered anomaly detection, sentiment analysis, and predictive market signals.', gradient: 'linear-gradient(135deg, #1e0a0a 0%, #2e0a1e 100%)', accent: '#ff006e', label: 'Web Dev' },
  { id: 4, name: 'E-Commerce Intelligence', cat: 'ml', tags: ['PyTorch', 'RecSys', 'FastAPI', 'Next.js'], desc: 'Smart product recommendation engine with visual search, dynamic pricing, and customer lifetime value prediction.', gradient: 'linear-gradient(135deg, #0a1e1e 0%, #0a2e2e 100%)', accent: '#00f5ff', label: 'ML / DL' },
  { id: 5, name: 'Medical Report Analyzer', cat: 'nlp', tags: ['BERT', 'spaCy', 'Flask', 'PostgreSQL'], desc: 'Clinical NLP pipeline extracting diagnoses, medications, and procedures from unstructured medical reports.', gradient: 'linear-gradient(135deg, #1e1a0a 0%, #2e2a0a 100%)', accent: '#f59e0b', label: 'NLP' },
  { id: 6, name: 'Bengali NLP Toolkit', cat: 'nlp', tags: ['HuggingFace', 'mBERT', 'PyTorch', 'Docker'], desc: 'Comprehensive NLP toolkit for Bengali language — tokenization, NER, POS tagging, sentiment analysis, and text generation.', gradient: 'linear-gradient(135deg, #1a0a1e 0%, #2a0a2e 100%)', accent: '#ec4899', label: 'NLP' },
  { id: 7, name: 'Smart Content Generator', cat: 'ai', tags: ['GPT-4', 'Stable Diffusion', 'React', 'FastAPI'], desc: 'Multi-modal content creation platform for marketing copy, social posts, and image generation with brand voice control.', gradient: 'linear-gradient(135deg, #0a0a1e 0%, #1a0a2e 100%)', accent: '#06b6d4', label: 'AI / LLM' },
  { id: 8, name: 'ML Training Pipeline', cat: 'mlops', tags: ['MLflow', 'Airflow', 'Docker', 'Kubernetes', 'AWS'], desc: 'Automated ML training and evaluation pipeline with experiment tracking, model versioning, and production-ready deployment.', gradient: 'linear-gradient(135deg, #1e0a0a 0%, #1e1e0a 100%)', accent: '#f97316', label: 'MLOps' },
  { id: 9, name: 'Mobile Banking App', cat: 'mobile', tags: ['Flutter', 'Firebase', 'Stripe', 'Node.js'], desc: 'Secure, intuitive cross-platform mobile banking app with biometric auth, transaction analytics, and AI fraud detection.', gradient: 'linear-gradient(135deg, #0a1e0a 0%, #0a1a1e 100%)', accent: '#8b5cf6', label: 'Mobile' },
];

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'ai', label: 'AI / LLM' },
  { key: 'ml', label: 'ML / DL' },
  { key: 'nlp', label: 'NLP' },
  { key: 'web', label: 'Web Dev' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'mlops', label: 'MLOps' },
];

function ProjectCard({ p, i }) {
  const [ref, inView] = useInView();
  return (
    <article ref={ref}
      className={`project-card group reveal ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
      <div className="h-48 relative overflow-hidden" style={{ background: p.gradient }}>
        <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 19px, ${p.accent}08 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, ${p.accent}08 20px)` }} />
        {/* Floating shapes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-2xl flex items-center justify-center"
          style={{ background: `${p.accent}14`, border: `1px solid ${p.accent}30`, transform: 'translate(-50%,-50%) rotate(12deg)', transition: 'transform 0.4s ease' }}>
          <div className="w-10 h-10 rounded-lg" style={{ background: `radial-gradient(circle, ${p.accent}80, ${p.accent}20)` }} />
        </div>
        <div className="overlay" />
        <div className="absolute top-3 right-3">
          <span className="text-xs px-2.5 py-1 rounded-full font-mono" style={{ background: `${p.accent}20`, color: p.accent, border: `1px solid ${p.accent}30` }}>{p.label}</span>
        </div>
      </div>
      <div className="p-5" style={{ background: 'var(--bg-card)', borderTop: `1px solid ${p.accent}15` }}>
        <h3 className="font-display font-bold text-base mb-2 text-white group-hover:text-[#00f5ff] transition-colors duration-200">{p.name}</h3>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: '#64748b' }}>{p.desc}</p>
        <div className="flex flex-wrap gap-2">
          {p.tags.slice(0, 3).map(t => (
            <span key={t} className="text-xs px-2 py-0.5 rounded" style={{ background: `${p.accent}10`, color: p.accent, border: `1px solid ${p.accent}20` }}>{t}</span>
          ))}
          {p.tags.length > 3 && <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: '#64748b' }}>+{p.tags.length - 3}</span>}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? ALL_PROJECTS : ALL_PROJECTS.filter(p => p.cat === filter);
  const [headRef, headIn] = useInView();

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <NeuralBackground opacity={0.25} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 70% at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <nav className="flex justify-center items-center gap-2 text-xs mb-8" style={{ color: '#475569' }}>
            <Link to="/" className="hover:text-[#00f5ff] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: '#00f5ff' }}>Work</span>
          </nav>
          <div className="section-label mb-5 mx-auto w-fit">Our Portfolio</div>
          <h1 className="font-display font-black mb-5" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
            Featured <span className="gradient-text-magenta">Projects</span>
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#64748b' }}>Real solutions built for real clients. Each project reflects our commitment to technical excellence and measurable impact.</p>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-16" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            {FILTERS.map(f => (
              <button key={f.key} onClick={() => setFilter(f.key)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
                style={{
                  background: filter === f.key ? 'rgba(0,245,255,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${filter === f.key ? 'rgba(0,245,255,0.5)' : 'rgba(255,255,255,0.08)'}`,
                  color: filter === f.key ? '#00f5ff' : '#64748b',
                  boxShadow: filter === f.key ? '0 0 15px rgba(0,245,255,0.12)' : 'none',
                }}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-display font-black text-3xl text-white mb-4">Have a project?</h2>
          <p className="mb-8" style={{ color: '#64748b' }}>Let's build something amazing together.</p>
          <Link to="/contact" className="btn-filled px-10 py-4">Start a Project →</Link>
        </div>
      </section>
    </main>
  );
}
