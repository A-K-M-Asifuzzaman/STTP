import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import AnimatedCounter from '../components/AnimatedCounter';
import { useInView } from '../hooks/useInView';

/* ─── Data ─────────────────────────────────────────────────── */
const SERVICES = [
  { id: 1, name: 'AI Agents & Automation', desc: 'Intelligent autonomous agents that streamline workflows and automate complex business processes end-to-end.', color: '#00f5ff', icon: 'M12 2L4 6V13L12 17L20 13V6L12 2Z M12 2V17 M4 6L20 6', cat: 'AI' },
  { id: 2, name: 'RAG Systems', desc: 'Retrieval-Augmented Generation systems for accurate, context-aware responses grounded in your proprietary data.', color: '#8b5cf6', icon: 'M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V8l-5-5H9z M13 3v5h5 M9 13h6 M9 17h4', cat: 'AI' },
  { id: 3, name: 'LLM Fine-tuning', desc: 'Custom large language model training on domain-specific data for superior, specialized performance.', color: '#ff006e', icon: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z', cat: 'LLM' },
  { id: 4, name: 'Web Development', desc: 'High-performance, scalable web applications crafted with modern frameworks and best engineering practices.', color: '#39ff14', icon: 'M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3 M9 9l3 3-3 3 M13 15h3', cat: 'Dev' },
  { id: 5, name: 'Mobile Apps', desc: 'Native and cross-platform mobile applications for iOS and Android that deliver flawless user experiences.', color: '#f59e0b', icon: 'M12 18h.01 M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z', cat: 'Dev' },
  { id: 6, name: 'ML / DL Models', desc: 'Custom machine learning and deep learning models for classification, prediction, generation, and detection.', color: '#06b6d4', icon: 'M22 12h-4l-3 9L9 3l-3 9H2', cat: 'ML' },
  { id: 7, name: 'NLP Solutions', desc: 'Advanced natural language processing pipelines — from sentiment analysis to multilingual translation systems.', color: '#ec4899', icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z', cat: 'NLP' },
  { id: 8, name: 'MLOps & Infrastructure', desc: 'End-to-end ML pipelines, containerized deployment, monitoring dashboards, and scalable cloud infrastructure.', color: '#f97316', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4', cat: 'MLOps' },
];

const PROJECTS = [
  { id: 1, name: 'AI Research Assistant', cat: 'RAG · LangChain · GPT-4', tags: ['Python', 'FastAPI', 'React'], desc: 'Intelligent research tool that ingests papers, synthesizes knowledge, and answers complex queries.', gradient: 'linear-gradient(135deg, #0a0a2e 0%, #1a0a3e 50%, #0d1a3e 100%)', accent: '#8b5cf6' },
  { id: 2, name: 'AI Customer Support', cat: 'LLM · RAG · Automation', tags: ['Node.js', 'OpenAI', 'Pinecone'], desc: 'Autonomous support agent that handles 80% of tickets without human intervention.', gradient: 'linear-gradient(135deg, #0a1a0a 0%, #0a2e1a 50%, #0a1a2e 100%)', accent: '#39ff14' },
  { id: 3, name: 'FinTech Analytics', cat: 'ML · Time-Series · NLP', tags: ['Python', 'TensorFlow', 'React'], desc: 'Predictive financial dashboard with anomaly detection and real-time market sentiment.', gradient: 'linear-gradient(135deg, #1a0a0a 0%, #2e0a1a 50%, #1a0a2e 100%)', accent: '#ff006e' },
  { id: 4, name: 'E-Commerce Intelligence', cat: 'RecSys · CV · NLP', tags: ['PyTorch', 'FastAPI', 'Next.js'], desc: 'Smart recommendation engine with visual search and dynamic pricing algorithms.', gradient: 'linear-gradient(135deg, #0a1a1a 0%, #0a2e2e 50%, #091a2e 100%)', accent: '#00f5ff' },
  { id: 5, name: 'Medical NLP Pipeline', cat: 'NLP · BERT · Clinical AI', tags: ['HuggingFace', 'Flask', 'PostgreSQL'], desc: 'Clinical report analyzer that extracts entities, diagnoses, and generates structured summaries.', gradient: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a0a 50%, #0a1a1a 100%)', accent: '#f59e0b' },
  { id: 6, name: 'Bengali NLP Toolkit', cat: 'NLP · Transformers · OCR', tags: ['PyTorch', 'FastAPI', 'Docker'], desc: 'Comprehensive NLP toolkit for Bengali language — tokenization, NER, POS, and sentiment.', gradient: 'linear-gradient(135deg, #1a0a1a 0%, #2e0a2e 50%, #1a0a0a 100%)', accent: '#ec4899' },
];

const TESTIMONIALS = [
  { name: 'Sarah Johnson', role: 'CTO, TechCorp', text: 'NeuralForge delivered an exceptional RAG system that exceeded our expectations. Their expertise in LLMs and deep understanding of our domain resulted in an AI product we\'re truly proud of.', initials: 'SJ', color: '#00f5ff' },
  { name: 'Mike Chen', role: 'CEO, StartupAI', text: 'The team is incredibly talented and communicates brilliantly. They built us an ML pipeline that processes millions of records daily with near-perfect accuracy. Highly recommend.', initials: 'MC', color: '#8b5cf6' },
  { name: 'Emily Davis', role: 'Product Manager, NeuralLabs', text: 'Outstanding service and technical depth. Their work on our NLP pipeline for Bengali text analysis opened up an entirely new market for us. True AI partners.', initials: 'ED', color: '#ff006e' },
];

const BLOG_POSTS = [
  { title: 'Building Production-Grade RAG Systems at Scale', date: 'May 28, 2025', read: '8 min', tag: 'RAG', tagColor: '#8b5cf6', gradient: 'linear-gradient(135deg, #0d0d24, #1a0a3e)' },
  { title: 'Fine-tuning LLaMA 3 for Domain-Specific NLP Tasks', date: 'May 15, 2025', read: '6 min', tag: 'LLM', tagColor: '#00f5ff', gradient: 'linear-gradient(135deg, #0d0d24, #0a1a2e)' },
  { title: 'The Future of AI Agents in Enterprise Automation', date: 'May 3, 2025', read: '7 min', tag: 'AI Agents', tagColor: '#ff006e', gradient: 'linear-gradient(135deg, #0d0d24, #2e0a1a)' },
];

const PROCESS = [
  { n: '01', title: 'Discovery', desc: 'Deep-dive into your goals, data, and technical requirements.', icon: 'M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z' },
  { n: '02', title: 'Strategy', desc: 'Architecture planning, tech stack selection, and roadmapping.', icon: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14l3.5 7L10 14H3z' },
  { n: '03', title: 'Build', desc: 'Agile development with continuous integration and testing.', icon: 'M8 3H5a2 2 0 00-2 2v3 M21 8V5a2 2 0 00-2-2h-3 M3 16v3a2 2 0 002 2h3 M16 21h3a2 2 0 002-2v-3' },
  { n: '04', title: 'Deploy', desc: 'Production deployment with monitoring and observability.', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
  { n: '05', title: 'Scale', desc: 'Ongoing optimization, support, and feature evolution.', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
];

const TRUSTED = ['OpenAI', 'Google', 'AWS', 'HuggingFace', 'Azure', 'NVIDIA', 'Anthropic', 'Meta AI', 'DeepMind', 'Cohere'];

/* ─── Hero Section ──────────────────────────────────────────── */
function Hero() {
  const [typed, setTyped] = useState('');
  const words = ['Intelligence.', 'Innovation.', 'Automation.', 'The Future.'];
  const wordIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timeout;
    const type = () => {
      const word = words[wordIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        setTyped(word.slice(0, charIdx.current));
        if (charIdx.current === word.length) {
          deleting.current = true;
          timeout = setTimeout(type, 1800);
          return;
        }
      } else {
        charIdx.current--;
        setTyped(word.slice(0, charIdx.current));
        if (charIdx.current === 0) {
          deleting.current = false;
          wordIdx.current = (wordIdx.current + 1) % words.length;
        }
      }
      timeout = setTimeout(type, deleting.current ? 45 : 90);
    };
    timeout = setTimeout(type, 400);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-grid" style={{ background: 'var(--bg-primary)' }}>
      {/* Neural canvas */}
      <NeuralBackground opacity={0.55} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(0,245,255,0.025) 60px), repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(0,245,255,0.025) 60px)'
        }} />

      {/* Radial vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(3,3,20,0.85) 100%)' }} />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Badge */}
            <div className="section-label animate-fade-in-up">
              <span className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: '#00f5ff' }} />
              AI-Powered Digital Innovation
            </div>

            {/* Headline */}
            <div style={{ animation: 'fadeInUp 0.8s 0.15s ease forwards', opacity: 0 }}>
              <h1 className="font-display leading-tight" style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)', fontWeight: 900, color: '#fff' }}>
                Architecting<br />
                <span
                  className="gradient-text-cyan glitch"
                  data-text={typed}
                  style={{ minHeight: '1.2em', display: 'inline-block' }}
                >
                  {typed}
                  <span className="animate-blink" style={{ borderRight: '2px solid #00f5ff', marginLeft: '2px' }} />
                </span>
                <br />
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '78%', fontWeight: 700 }}>Engineering</span>
                {' '}
                <span className="gradient-text-magenta" style={{ fontWeight: 900 }}>The Future.</span>
              </h1>
            </div>

            <p className="text-base leading-relaxed max-w-xl" style={{ color: '#94a3b8', animation: 'fadeInUp 0.8s 0.3s ease forwards', opacity: 0 }}>
              We build premium AI systems — RAG pipelines, LLM fine-tuning, autonomous agents, and full-stack applications — that transform how businesses operate at scale.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4" style={{ animation: 'fadeInUp 0.8s 0.45s ease forwards', opacity: 0 }}>
              <Link to="/contact" className="btn-primary text-base px-7 py-3.5">
                Start a Project
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link to="/work" className="btn-secondary text-base px-7 py-3.5">
                View Our Work
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4" style={{ animation: 'fadeInUp 0.8s 0.6s ease forwards', opacity: 0 }}>
              <div className="flex -space-x-2">
                {['#00f5ff', '#8b5cf6', '#ff006e', '#f59e0b'].map((c, i) => (
                  <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2"
                    style={{ background: `${c}22`, borderColor: c, color: c, zIndex: 4 - i }}>
                    {['AS', 'MK', 'JR', '+'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b"><path d="M6 0.5l1.55 3.14 3.47.5-2.51 2.45.59 3.45L6 8.27l-3.1 1.77.59-3.45L1 4.14l3.47-.5L6 .5z" /></svg>
                  ))}
                  <span className="text-sm font-semibold ml-1" style={{ color: '#f59e0b' }}>4.9</span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>from 60+ satisfied clients</p>
              </div>
            </div>
          </div>

          {/* Right — AI Orb + Stats */}
          <div className="lg:col-span-5 relative flex items-center justify-center" style={{ minHeight: '480px' }}>
            {/* Central orb */}
            <div className="relative" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <div className="w-56 h-56 rounded-full flex items-center justify-center relative"
                style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.12) 0%, rgba(139,92,246,0.08) 50%, transparent 70%)', border: '1px solid rgba(0,245,255,0.2)', boxShadow: '0 0 80px rgba(0,245,255,0.12), inset 0 0 40px rgba(0,245,255,0.05)' }}>
                {/* Inner core */}
                <div className="w-24 h-24 rounded-full relative"
                  style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.25) 0%, rgba(139,92,246,0.15) 60%, transparent 100%)', animation: 'pulseGlow 2.5s ease-in-out infinite' }}>
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="absolute inset-0 m-auto w-full h-full p-4">
                    <path d="M24 4L6 14V34L24 44L42 34V14L24 4Z" stroke="#00f5ff" strokeWidth="1.5" fill="rgba(0,245,255,0.08)" />
                    <circle cx="24" cy="24" r="6" fill="#00f5ff" opacity="0.9" />
                    <path d="M24 18V12M24 36V30M18 24H12M36 24H30" stroke="#00f5ff" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
                    <circle cx="14" cy="14" r="2" fill="#8b5cf6" opacity="0.7" />
                    <circle cx="34" cy="14" r="2" fill="#8b5cf6" opacity="0.7" />
                    <circle cx="14" cy="34" r="2" fill="#ff006e" opacity="0.7" />
                    <circle cx="34" cy="34" r="2" fill="#ff006e" opacity="0.7" />
                    <path d="M16 16L22 22M32 16L26 22M16 32L22 26M32 32L26 26" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
                  </svg>
                </div>
                {/* Orbit rings */}
                <div className="absolute inset-4 rounded-full" style={{ border: '1px dashed rgba(0,245,255,0.2)', animation: 'spin 20s linear infinite' }} />
                <div className="absolute inset-10 rounded-full" style={{ border: '1px dashed rgba(139,92,246,0.3)', animation: 'spin 12s linear infinite reverse' }} />
              </div>
            </div>

            {/* Stat cards */}
            {[
              { val: '150+', label: 'Projects Delivered', color: '#00f5ff', pos: 'top-0 -right-4', delay: '0s' },
              { val: '90+', label: 'Happy Clients', color: '#8b5cf6', pos: 'top-1/3 -left-8', delay: '1.5s' },
              { val: '4.9★', label: 'Average Rating', color: '#f59e0b', pos: 'bottom-8 right-4', delay: '0.8s' },
              { val: '5+', label: 'Years Experience', color: '#ff006e', pos: 'bottom-0 -left-4', delay: '2s' },
            ].map(({ val, label, color, pos, delay }) => (
              <div key={label}
                className={`absolute ${pos} backdrop-blur-xl rounded-xl px-4 py-3 min-w-[140px]`}
                style={{
                  background: 'rgba(13,13,36,0.85)',
                  border: `1px solid ${color}30`,
                  boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${color}15`,
                  animation: `float 5s ease-in-out ${delay} infinite`,
                }}>
                <p className="font-brand text-xl font-bold" style={{ color }}>{val}</p>
                <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <p className="text-xs font-mono" style={{ color: '#64748b' }}>SCROLL</p>
          <div className="w-px h-10 overflow-hidden" style={{ background: 'rgba(0,245,255,0.2)' }}>
            <div className="w-full bg-[#00f5ff]" style={{ height: '40%', animation: 'scanline 1.8s ease-in-out infinite' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Trusted By ────────────────────────────────────────────── */
function TrustedBy() {
  return (
    <div style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(0,245,255,0.06)', borderBottom: '1px solid rgba(0,245,255,0.06)' }} className="py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-3">
        <p className="text-center text-xs font-mono uppercase tracking-widest" style={{ color: '#475569' }}>Trusted by innovative companies worldwide</p>
      </div>
      <div className="flex overflow-hidden">
        <div className="flex gap-14 items-center whitespace-nowrap animate-marquee" style={{ paddingLeft: '3rem' }}>
          {[...TRUSTED, ...TRUSTED].map((name, i) => (
            <span key={i} className="font-display font-semibold text-sm tracking-widest transition-colors duration-300 hover:text-[#00f5ff]"
              style={{ color: '#334155', letterSpacing: '0.1em' }}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Services Section ──────────────────────────────────────── */
function ServicesSection() {
  const [headRef, headIn] = useInView();
  return (
    <section className="py-28 relative" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className={`text-center mb-16 reveal ${headIn ? 'in-view' : ''}`}>
          <div className="section-label mb-4">Our Services</div>
          <h2 className="font-display font-black mb-4" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff' }}>
            End-to-End <span className="gradient-text-cyan">AI Solutions</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#64748b' }}>
            We combine cutting-edge AI research with elite engineering to build digital products that scale and perform.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => {
            const [ref, inView] = useInView();
            return (
              <div key={s.id} ref={ref}
                className={`service-card group reveal ${inView ? 'in-view' : ''} delay-${(i % 4) + 1}00`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${s.color}14`, border: `1px solid ${s.color}30` }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.icon} />
                  </svg>
                </div>
                <div className="inline-flex px-2 py-0.5 rounded text-xs font-mono mb-3"
                  style={{ background: `${s.color}12`, color: s.color, border: `1px solid ${s.color}25` }}>{s.cat}</div>
                <h3 className="font-display font-bold text-base mb-3 text-white">{s.name}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#64748b' }}>{s.desc}</p>
                <Link to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200"
                  style={{ color: s.color }}
                  onMouseEnter={e => e.currentTarget.style.gap = '8px'}
                  onMouseLeave={e => e.currentTarget.style.gap = '6px'}>
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Link to="/services" className="btn-secondary px-8 py-3">Explore All Services →</Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats Section ─────────────────────────────────────────── */
function StatsSection() {
  const [ref, inView] = useInView();
  const stats = [
    { end: 150, suffix: '+', label: 'Projects Delivered', icon: '🚀', color: '#00f5ff' },
    { end: 90, suffix: '+', label: 'Happy Clients', icon: '🤝', color: '#8b5cf6' },
    { end: 4.9, suffix: '★', label: 'Average Rating', icon: '⭐', color: '#f59e0b' },
    { end: 5, suffix: '+', label: 'Years Experience', icon: '💡', color: '#ff006e' },
  ];
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 100% at 50% 50%, rgba(0,245,255,0.04) 0%, transparent 70%)' }} />
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`text-center p-8 rounded-2xl grad-border reveal ${inView ? 'in-view' : ''} delay-${i + 1}00`}>
              <div className="text-4xl mb-3">{s.icon}</div>
              <div className="font-brand text-4xl font-black mb-2" style={{ color: s.color, textShadow: `0 0 20px ${s.color}60` }}>
                {inView && <AnimatedCounter end={s.end} suffix={s.suffix} />}
              </div>
              <p className="text-sm" style={{ color: '#64748b' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process Section ───────────────────────────────────────── */
function ProcessSection() {
  const [headRef, headIn] = useInView();
  return (
    <section className="py-28" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className={`text-center mb-16 reveal ${headIn ? 'in-view' : ''}`}>
          <div className="section-label mb-4">Our Process</div>
          <h2 className="font-display font-black mb-4" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff' }}>
            How We <span className="gradient-text-cyan">Work</span>
          </h2>
          <p className="text-base max-w-md mx-auto" style={{ color: '#64748b' }}>
            A proven process that consistently delivers exceptional results on time and on budget.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 relative">
          {/* connector line */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.3) 20%, rgba(139,92,246,0.3) 50%, rgba(255,0,110,0.3) 80%, transparent)' }} />
          {PROCESS.map((p, i) => {
            const [ref, inView] = useInView();
            return (
              <div key={p.n} ref={ref} className={`text-center relative reveal ${inView ? 'in-view' : ''} delay-${i + 1}00`}>
                {/* Step number circle */}
                <div className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center relative z-10"
                  style={{
                    background: i % 2 === 0 ? 'rgba(0,245,255,0.08)' : 'rgba(139,92,246,0.08)',
                    border: `1px solid ${i % 2 === 0 ? 'rgba(0,245,255,0.3)' : 'rgba(139,92,246,0.3)'}`,
                    boxShadow: `0 0 30px ${i % 2 === 0 ? 'rgba(0,245,255,0.06)' : 'rgba(139,92,246,0.06)'}`,
                  }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={i % 2 === 0 ? '#00f5ff' : '#8b5cf6'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={p.icon} />
                  </svg>
                </div>
                <div className="font-mono text-xs mb-2" style={{ color: i % 2 === 0 ? '#00f5ff' : '#8b5cf6' }}>{p.n}</div>
                <h3 className="font-display font-bold text-base mb-2 text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Projects Section ──────────────────────────────────────── */
function ProjectsSection() {
  const [headRef, headIn] = useInView();
  return (
    <section className="py-28" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div ref={headRef} className={`reveal ${headIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">Our Work</div>
            <h2 className="font-display font-black" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff' }}>
              Featured <span className="gradient-text-magenta">Projects</span>
            </h2>
            <p className="text-base mt-3" style={{ color: '#64748b' }}>Real solutions. Real results.</p>
          </div>
          <Link to="/work" className="btn-secondary px-6 py-2.5 text-sm">View All Projects →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => {
            const [ref, inView] = useInView();
            return (
              <div key={p.id} ref={ref}
                className={`project-card reveal ${inView ? 'in-view' : ''} delay-${(i % 3) + 1}00`}
                style={{ background: p.gradient }}>
                {/* Visual header */}
                <div className="relative h-44 overflow-hidden">
                  <div className="absolute inset-0" style={{ background: p.gradient }} />
                  {/* Decorative grid */}
                  <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(0deg, ${p.accent}10 0px, transparent 1px, transparent 29px, ${p.accent}10 30px), repeating-linear-gradient(90deg, ${p.accent}10 0px, transparent 1px, transparent 29px, ${p.accent}10 30px)` }} />
                  {/* Central icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{ background: `${p.accent}18`, border: `1px solid ${p.accent}40` }}>
                      <div className="w-8 h-8 rounded-lg" style={{ background: `radial-gradient(circle, ${p.accent}80, ${p.accent}20)` }} />
                    </div>
                  </div>
                  <div className="overlay" />
                </div>
                {/* Content */}
                <div className="p-5" style={{ background: 'var(--bg-card)', borderTop: `1px solid ${p.accent}20` }}>
                  <p className="text-xs font-mono mb-2" style={{ color: p.accent }}>{p.cat}</p>
                  <h3 className="font-display font-bold text-base mb-2 text-white">{p.name}</h3>
                  <p className="text-sm mb-4 leading-relaxed" style={{ color: '#64748b' }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full" style={{ background: `${p.accent}12`, color: p.accent, border: `1px solid ${p.accent}25` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ──────────────────────────────────────────── */
function TestimonialsSection() {
  const [headRef, headIn] = useInView();
  return (
    <section className="py-28" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className={`text-center mb-14 reveal ${headIn ? 'in-view' : ''}`}>
          <div className="section-label mb-4">Testimonials</div>
          <h2 className="font-display font-black mb-3" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff' }}>
            What Our <span className="gradient-text-cyan">Clients Say</span>
          </h2>
          <p className="text-base" style={{ color: '#64748b' }}>Trusted by businesses worldwide.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => {
            const [ref, inView] = useInView();
            return (
              <div key={t.name} ref={ref} className={`testimonial-card reveal ${inView ? 'in-view' : ''} delay-${i + 1}00`}>
                {/* Quote icon */}
                <div className="mb-5">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M8 20C8 16 10 12 14 10V8C8 10 4 14 4 20v4h8v-4H8z M20 20c0-4 2-8 6-10V8c-6 2-10 6-10 12v4h8v-4h-4z" fill={t.color} opacity="0.4" />
                  </svg>
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#94a3b8' }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: `${t.color}20`, border: `1px solid ${t.color}40`, color: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{t.name}</p>
                    <p className="text-xs" style={{ color: '#475569' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Blog Section ──────────────────────────────────────────── */
function BlogSection() {
  const [headRef, headIn] = useInView();
  return (
    <section className="py-28" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div ref={headRef} className={`reveal ${headIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">Our Blog</div>
            <h2 className="font-display font-black" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff' }}>
              Latest <span className="gradient-text-cyan">Insights</span>
            </h2>
          </div>
          <Link to="/blog" className="btn-secondary px-6 py-2.5 text-sm">View All Posts →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, i) => {
            const [ref, inView] = useInView();
            return (
              <article key={post.title} ref={ref}
                className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 reveal ${inView ? 'in-view' : ''} delay-${i + 1}00`}
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                {/* Thumbnail */}
                <div className="h-44 relative overflow-hidden" style={{ background: post.gradient }}>
                  <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 9px, rgba(0,0,0,0.05) 10px)` }} />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full" style={{ background: `${post.tagColor}20`, color: post.tagColor, border: `1px solid ${post.tagColor}30` }}>{post.tag}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3 text-xs" style={{ color: '#475569' }}>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.read} read</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-4 leading-snug group-hover:text-[#00f5ff] transition-colors duration-200">{post.title}</h3>
                  <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: '#00f5ff' }}>
                    Read Article
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ───────────────────────────────────────────── */
function CTASection() {
  const [ref, inView] = useInView();
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,245,255,0.05) 0%, rgba(139,92,246,0.04) 50%, transparent 70%)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(0,245,255,0.02) 60px), repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(0,245,255,0.02) 60px)' }} />
      </div>
      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <div ref={ref} className={`reveal ${inView ? 'in-view' : ''}`}>
          <div className="section-label mb-6 mx-auto w-fit">Let's Work Together</div>
          <h2 className="font-display font-black mb-6" style={{ fontSize: 'clamp(2.2rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
            Ready to Build<br />
            <span className="gradient-text-cyan">Something Extraordinary?</span>
          </h2>
          <p className="text-base mb-10 mx-auto max-w-xl" style={{ color: '#64748b' }}>
            Let's discuss your ideas and bring them to life with cutting-edge AI and software engineering. Free consultation. No obligations.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link to="/contact" className="btn-filled px-10 py-4 text-base">Start a Project →</Link>
            <Link to="/work" className="btn-secondary px-10 py-4 text-base">View Portfolio</Link>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm" style={{ color: '#475569' }}>
            {['✓ Free consultation', '✓ Project timeline estimate', '✓ Transparent pricing', '✓ Ongoing support'].map(item => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page Export ──────────────────────────────────────── */
export default function Home() {
  return (
    <main>
      <Hero />
      <TrustedBy />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <ProjectsSection />
      <TestimonialsSection />
      <BlogSection />
      <CTASection />
    </main>
  );
}
