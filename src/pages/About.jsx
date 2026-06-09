import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import AnimatedCounter from '../components/AnimatedCounter';
import { useInView } from '../hooks/useInView';

const TEAM = [
  { name: 'Alex Morgan', role: 'CEO & Founder', bio: 'PhD AI researcher with 10+ years building ML systems at scale. Former Google Brain.', initials: 'AM', color: '#00f5ff', socials: ['github', 'linkedin'] },
  { name: 'Priya Sharma', role: 'CTO', bio: 'Expert in LLM infrastructure and distributed systems. Built ML platforms serving millions.', initials: 'PS', color: '#8b5cf6', socials: ['github', 'linkedin'] },
  { name: 'James Liu', role: 'Lead AI Engineer', bio: 'Specializes in RAG architectures and multi-agent systems. Published 12 NLP papers.', initials: 'JL', color: '#ff006e', socials: ['github', 'linkedin'] },
  { name: 'Keiko Tanaka', role: 'Lead Designer', bio: 'Creates intuitive AI product experiences. Background in cognitive science and HCI.', initials: 'KT', color: '#f59e0b', socials: ['dribbble', 'linkedin'] },
];

const VALUES = [
  { title: 'Technical Excellence', desc: 'We hold ourselves to the highest engineering standards, shipping code we\'re proud of.', icon: '⚡', color: '#00f5ff' },
  { title: 'Client-First Mindset', desc: 'Your success is our success. We\'re not just vendors — we\'re long-term partners.', icon: '🤝', color: '#8b5cf6' },
  { title: 'Transparent Collaboration', desc: 'No surprises. Open communication, clear roadmaps, and weekly check-ins.', icon: '🔍', color: '#ff006e' },
  { title: 'Research-Driven', desc: 'We stay at the bleeding edge of AI research, translating papers into production.', icon: '🧠', color: '#39ff14' },
  { title: 'Data Privacy First', desc: 'We treat your data with the utmost care and comply with global privacy standards.', icon: '🔒', color: '#f59e0b' },
  { title: 'Continuous Learning', desc: 'The AI field evolves daily. We invest in learning so our solutions stay ahead.', icon: '📚', color: '#06b6d4' },
];

export default function About() {
  const [storyRef, storyIn] = useInView();
  const [valRef, valIn] = useInView();
  const [teamRef, teamIn] = useInView();
  const [statsRef, statsIn] = useInView();

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <NeuralBackground opacity={0.3} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,245,255,0.05) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs mb-10" style={{ color: '#475569' }}>
            <Link to="/" className="hover:text-[#00f5ff] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: '#00f5ff' }}>About</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-label mb-5">About Us</div>
              <h1 className="font-display font-black mb-5" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
                A Team of Passionate
                <br /><span className="gradient-text-cyan">AI Engineers</span>
              </h1>
              <p className="text-base leading-relaxed mb-8" style={{ color: '#64748b' }}>
                We're a specialized team of AI researchers, ML engineers, and full-stack developers united by one mission: to build intelligent systems that genuinely transform how businesses operate.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/contact" className="btn-primary px-7 py-3">Work With Us</Link>
                <Link to="/work" className="btn-secondary px-7 py-3">See Our Work</Link>
              </div>
            </div>
            {/* Stats visual */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {[
                { end: 150, suffix: '+', label: 'Projects Delivered', color: '#00f5ff' },
                { end: 90, suffix: '+', label: 'Happy Clients', color: '#8b5cf6' },
                { end: 4.9, suffix: '★', label: 'Average Rating', color: '#f59e0b' },
                { end: 5, suffix: '+', label: 'Years Experience', color: '#ff006e' },
              ].map((s, i) => (
                <div key={s.label}
                  className={`p-6 rounded-2xl text-center grad-border reveal ${statsIn ? 'in-view' : ''}`}
                  style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="font-brand text-3xl font-black mb-1" style={{ color: s.color }}>
                    {statsIn && <AnimatedCounter end={s.end} suffix={s.suffix} />}
                  </div>
                  <p className="text-xs" style={{ color: '#64748b' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={storyRef} className={`grid lg:grid-cols-2 gap-14 items-center reveal ${storyIn ? 'in-view' : ''}`}>
            {/* Timeline visual */}
            <div className="space-y-1">
              {[
                { year: '2019', label: 'Founded', desc: 'Started as a two-person ML consulting firm in a small office.', color: '#00f5ff' },
                { year: '2021', label: 'First 50 Clients', desc: 'Expanded to a full-stack AI development agency.', color: '#8b5cf6' },
                { year: '2023', label: 'LLM Era', desc: 'Pivoted focus to RAG, fine-tuning, and AI agent development.', color: '#ff006e' },
                { year: '2025', label: 'Global Scale', desc: '150+ projects delivered across 20+ countries.', color: '#39ff14' },
              ].map((e, i) => (
                <div key={e.year} className="flex gap-5 p-4 rounded-xl transition-all duration-300 hover:bg-white/[0.02]">
                  <div className="text-right min-w-[56px]">
                    <span className="font-brand text-sm font-bold" style={{ color: e.color }}>{e.year}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full mt-1.5" style={{ background: e.color, boxShadow: `0 0 10px ${e.color}` }} />
                    {i < 3 && <div className="w-px flex-1" style={{ background: `linear-gradient(to bottom, ${e.color}50, transparent)` }} />}
                  </div>
                  <div className="pb-4">
                    <p className="font-semibold text-white text-sm mb-1">{e.label}</p>
                    <p className="text-sm" style={{ color: '#64748b' }}>{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="section-label mb-4">Our Story</div>
              <h2 className="font-display font-black text-3xl text-white mb-5">Built by Engineers,<br />Driven by Curiosity</h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: '#64748b' }}>
                NeuralForge was founded with a simple belief: the most powerful AI systems are built by teams that understand both the research and the real-world constraints of production engineering.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#64748b' }}>
                Today, our team of ML engineers, NLP researchers, and full-stack developers works at the intersection of research and industry, delivering solutions that are not just technically impressive — but genuinely transformative.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={valRef} className={`text-center mb-14 reveal ${valIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">What We Stand For</div>
            <h2 className="font-display font-black text-3xl text-white mb-3">Our Core <span className="gradient-text-cyan">Values</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((v, i) => {
              const [ref, inView] = useInView();
              return (
                <div key={v.title} ref={ref}
                  className={`service-card reveal ${inView ? 'in-view' : ''}`}
                  style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
                  <div className="text-3xl mb-4">{v.icon}</div>
                  <h3 className="font-display font-bold text-base text-white mb-2">{v.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={teamRef} className={`text-center mb-14 reveal ${teamIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">Our Team</div>
            <h2 className="font-display font-black text-3xl text-white mb-3">Meet the <span className="gradient-text-magenta">Experts</span></h2>
            <p style={{ color: '#64748b' }}>The talented individuals behind our success.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((t, i) => {
              const [ref, inView] = useInView();
              return (
                <div key={t.name} ref={ref}
                  className={`text-center p-6 rounded-2xl grad-border transition-all duration-300 hover:-translate-y-2 reveal ${inView ? 'in-view' : ''}`}
                  style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-xl font-black"
                    style={{ background: `${t.color}16`, border: `2px solid ${t.color}40`, color: t.color }}>
                    {t.initials}
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-1">{t.name}</h3>
                  <p className="text-xs font-mono mb-3" style={{ color: t.color }}>{t.role}</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{t.bio}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-display font-black text-3xl text-white mb-4">Want to join our team?</h2>
          <p className="mb-8" style={{ color: '#64748b' }}>We're always looking for exceptional AI engineers.</p>
          <Link to="/careers" className="btn-filled px-10 py-4">View Open Positions →</Link>
        </div>
      </section>
    </main>
  );
}
