import { useState } from 'react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import { useInView } from '../hooks/useInView';

const JOBS = [
  { id: 1, title: 'Senior ML Engineer', type: 'Full-time', location: 'Remote / Dhaka', dept: 'Engineering', color: '#00f5ff', skills: ['PyTorch', 'LLMs', 'MLOps', 'Python'], desc: 'Lead development of production ML systems, mentor junior engineers, and drive technical architecture decisions.' },
  { id: 2, title: 'LLM Research Engineer', type: 'Full-time', location: 'Remote', dept: 'AI Research', color: '#8b5cf6', skills: ['Transformers', 'Fine-tuning', 'RLHF', 'vLLM'], desc: 'Research and implement state-of-the-art LLM fine-tuning and inference optimization techniques.' },
  { id: 3, title: 'Full-Stack Developer', type: 'Full-time', location: 'Remote / Dhaka', dept: 'Engineering', color: '#39ff14', skills: ['React', 'Node.js', 'FastAPI', 'PostgreSQL'], desc: 'Build and maintain high-performance web applications and AI product interfaces.' },
  { id: 4, title: 'NLP Engineer', type: 'Full-time', location: 'Remote', dept: 'AI Research', color: '#ec4899', skills: ['HuggingFace', 'spaCy', 'BERT', 'Bengali NLP'], desc: 'Develop and optimize NLP pipelines for multilingual text processing and understanding tasks.' },
  { id: 5, title: 'DevOps / MLOps Engineer', type: 'Full-time', location: 'Remote', dept: 'Infrastructure', color: '#f97316', skills: ['Kubernetes', 'Docker', 'MLflow', 'AWS'], desc: 'Build and maintain the infrastructure powering our ML training and deployment pipelines.' },
  { id: 6, title: 'AI Product Intern', type: 'Part-time / Internship', location: 'Remote', dept: 'Product', color: '#f59e0b', skills: ['Python', 'LangChain', 'React', 'APIs'], desc: 'Work alongside senior engineers on real AI products. Great opportunity for ML students.' },
];

const PERKS = [
  { icon: '🌍', title: 'Fully Remote', desc: 'Work from anywhere in the world, async-first culture.' },
  { icon: '📈', title: 'Equity Package', desc: 'Share in the company\'s growth from day one.' },
  { icon: '🎓', title: 'Learning Budget', desc: '$3,000/year for courses, conferences, and books.' },
  { icon: '🏖️', title: 'Unlimited PTO', desc: 'Take the time you need to recharge and stay sharp.' },
  { icon: '💻', title: 'Top-tier Gear', desc: 'Latest MacBook Pro + any peripherals you need.' },
  { icon: '🤝', title: 'Team Retreats', desc: 'Annual team meetups in exciting global locations.' },
];

function JobCard({ job, i }) {
  const [open, setOpen] = useState(false);
  const [ref, inView] = useInView();
  return (
    <div ref={ref}
      className={`rounded-2xl overflow-hidden transition-all duration-300 reveal ${inView ? 'in-view' : ''}`}
      style={{ background: 'var(--bg-card)', border: `1px solid ${open ? job.color + '30' : 'var(--border)'}`, transitionDelay: `${(i % 2) * 100}ms` }}>
      <div
        className="p-6 flex items-start justify-between gap-4"
        style={{ cursor: 'none' }}
        onClick={() => setOpen(!open)}
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full"
              style={{ background: `${job.color}14`, color: job.color, border: `1px solid ${job.color}25` }}>{job.dept}</span>
            <span className="text-xs" style={{ color: '#475569' }}>•</span>
            <span className="text-xs" style={{ color: '#475569' }}>{job.type}</span>
            <span className="text-xs" style={{ color: '#475569' }}>•</span>
            <span className="text-xs" style={{ color: '#475569' }}>{job.location}</span>
          </div>
          <h3 className="font-display font-bold text-lg text-white">{job.title}</h3>
          <div className="flex flex-wrap gap-2 mt-3">
            {job.skills.map(s => (
              <span key={s} className="text-xs px-2 py-0.5 rounded"
                style={{ background: 'rgba(255,255,255,0.05)', color: '#64748b', border: '1px solid rgba(255,255,255,0.08)' }}>{s}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/contact" className="text-xs px-4 py-2 rounded-lg transition-all duration-200"
            style={{ background: `${job.color}14`, color: job.color, border: `1px solid ${job.color}30` }}
            onClick={e => e.stopPropagation()}>
            Apply →
          </Link>
          <div className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
            style={{ background: 'rgba(255,255,255,0.05)', transform: open ? 'rotate(180deg)' : 'none' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 4l4 4 4-4" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
      {open && (
        <div className="px-6 pb-6" style={{ borderTop: `1px solid ${job.color}15` }}>
          <p className="text-sm leading-relaxed mt-4" style={{ color: '#94a3b8' }}>{job.desc}</p>
        </div>
      )}
    </div>
  );
}

export default function Careers() {
  const [headRef, headIn] = useInView();
  const [perksRef, perksIn] = useInView();
  const [jobsRef, jobsIn] = useInView();

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <NeuralBackground opacity={0.3} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(57,255,20,0.04) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <nav className="flex justify-center items-center gap-2 text-xs mb-10" style={{ color: '#475569' }}>
            <Link to="/" className="hover:text-[#00f5ff] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: '#00f5ff' }}>Careers</span>
          </nav>
          <div ref={headRef} className={`reveal ${headIn ? 'in-view' : ''}`}>
            <div className="section-label mb-5 mx-auto w-fit">We're Hiring</div>
            <h1 className="font-display font-black mb-5" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
              Build the Future of <span className="gradient-text-cyan">AI</span>
              <br />With Us
            </h1>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#64748b' }}>
              Join a team of elite AI engineers solving real-world problems with cutting-edge technology. Remote-first. Ambitious. Collaborative.
            </p>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={perksRef} className={`text-center mb-12 reveal ${perksIn ? 'in-view' : ''}`}>
            <h2 className="font-display font-black text-2xl text-white mb-2">Why NeuralForge?</h2>
            <p style={{ color: '#64748b' }}>We invest in the people who build the future.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PERKS.map((p, i) => {
              const [ref, inView] = useInView();
              return (
                <div key={p.title} ref={ref}
                  className={`service-card text-center reveal ${inView ? 'in-view' : ''}`}
                  style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
                  <div className="text-4xl mb-4">{p.icon}</div>
                  <h3 className="font-display font-bold text-base text-white mb-2">{p.title}</h3>
                  <p className="text-sm" style={{ color: '#64748b' }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section className="py-24" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto px-6">
          <div ref={jobsRef} className={`mb-12 reveal ${jobsIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">Open Positions</div>
            <h2 className="font-display font-black text-3xl text-white">Current Openings</h2>
          </div>
          <div className="space-y-4">
            {JOBS.map((j, i) => <JobCard key={j.id} job={j} i={i} />)}
          </div>
          <p className="mt-10 text-center text-sm" style={{ color: '#64748b' }}>
            Don't see a role that fits?{' '}
            <Link to="/contact" className="underline" style={{ color: '#00f5ff' }}>
              Send us your resume anyway.
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
