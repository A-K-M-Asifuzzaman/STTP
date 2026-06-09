import { useState } from 'react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import { useInView } from '../hooks/useInView';

const PROJECT_TYPES = [
  'AI Agents / Automation', 'RAG System', 'LLM Fine-tuning',
  'Web Development', 'Mobile App', 'ML / DL Model',
  'NLP Pipeline', 'MLOps Infrastructure', 'Other',
];

const CONTACT_INFO = [
  { icon: '✉️', label: 'Email', value: 'hello@neuraforge.ai', href: 'mailto:hello@neuraforge.ai' },
  { icon: '📞', label: 'Phone', value: '+880 1234-567890', href: 'tel:+8801234567890' },
  { icon: '📍', label: 'Location', value: 'Dhaka, Bangladesh (Remote Worldwide)', href: '#' },
];

const FAQ = [
  { q: 'How long does a typical AI project take?', a: 'Most projects take 4–12 weeks depending on complexity. We\'ll give you a detailed timeline estimate after our discovery call.' },
  { q: 'Do you sign NDAs before starting?', a: 'Absolutely. We treat your IP and data with the strictest confidentiality and are happy to sign NDAs before any discussions.' },
  { q: 'What is your pricing model?', a: 'We offer fixed-price project quotes and retainer-based engagements. Transparent pricing with no hidden costs.' },
  { q: 'Can you work with our existing codebase?', a: 'Yes. We integrate seamlessly with existing systems, APIs, and workflows — no need to start from scratch.' },
];

function FAQItem({ item, i }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300"
      style={{ background: 'var(--bg-card)', border: `1px solid ${open ? 'rgba(0,245,255,0.2)' : 'var(--border)'}` }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
        style={{ cursor: 'none' }}>
        <span className="font-semibold text-sm text-white">{item.q}</span>
        <div className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300"
          style={{ background: 'rgba(0,245,255,0.08)', transform: open ? 'rotate(180deg)' : 'none' }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 3.5l3 3 3-3" stroke="#00f5ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>
      {open && (
        <div className="px-6 pb-4" style={{ borderTop: '1px solid rgba(0,245,255,0.06)' }}>
          <p className="text-sm leading-relaxed mt-3" style={{ color: '#94a3b8' }}>{item.a}</p>
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', type: '', message: '' });
  const [sent, setSent] = useState(false);
  const [headRef, headIn] = useInView();
  const [faqRef, faqIn] = useInView();

  const handle = (field, val) => setForm(p => ({ ...p, [field]: val }));
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <NeuralBackground opacity={0.3} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,0,110,0.04) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs mb-10" style={{ color: '#475569' }}>
            <Link to="/" className="hover:text-[#00f5ff] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: '#00f5ff' }}>Contact</span>
          </nav>
          <div ref={headRef} className={`reveal ${headIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">Get In Touch</div>
            <h1 className="font-display font-black mb-4" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
              Let's Build<br />
              <span className="gradient-text-cyan">Something Great</span>
            </h1>
            <p className="text-base max-w-lg" style={{ color: '#64748b' }}>
              Tell us about your project and we'll get back to you within 24 hours with a tailored proposal.
            </p>
          </div>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-16" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 rounded-2xl grad-border">
                  <div className="text-5xl mb-5">🚀</div>
                  <h2 className="font-display font-black text-2xl text-white mb-3">Message Sent!</h2>
                  <p className="text-sm mb-8" style={{ color: '#64748b' }}>We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="btn-primary px-6 py-2.5">Send Another</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { label: 'Full Name', field: 'name', type: 'text', placeholder: 'John Doe' },
                      { label: 'Email Address', field: 'email', type: 'email', placeholder: 'john@company.com' },
                    ].map(({ label, field, type, placeholder }) => (
                      <div key={field}>
                        <label className="block text-xs font-mono mb-2" style={{ color: '#64748b' }}>{label} *</label>
                        <input
                          type={type}
                          value={form[field]}
                          onChange={e => handle(field, e.target.value)}
                          placeholder={placeholder}
                          required
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            color: '#e2e8f0',
                          }}
                          onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                          onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-mono mb-2" style={{ color: '#64748b' }}>Company (Optional)</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => handle('company', e.target.value)}
                      placeholder="Your company name"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: '#e2e8f0' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono mb-2" style={{ color: '#64748b' }}>Project Type *</label>
                    <select
                      value={form.type}
                      onChange={e => handle('type', e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: form.type ? '#e2e8f0' : '#475569' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    >
                      <option value="" disabled>Select project type</option>
                      {PROJECT_TYPES.map(t => <option key={t} value={t} style={{ background: 'var(--bg-card)' }}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono mb-2" style={{ color: '#64748b' }}>Tell Us About Your Project *</label>
                    <textarea
                      value={form.message}
                      onChange={e => handle('message', e.target.value)}
                      placeholder="Describe your project, goals, timeline, and any technical requirements..."
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: '#e2e8f0' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  </div>
                  <button type="submit" className="btn-filled w-full py-4 justify-center text-base">
                    Send Message →
                  </button>
                  <p className="text-xs text-center" style={{ color: '#475569' }}>We respond within 24 hours. No spam.</p>
                </form>
              )}
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact cards */}
              {CONTACT_INFO.map((c) => (
                <a key={c.label} href={c.href}
                  className="flex items-start gap-4 p-5 rounded-xl transition-all duration-300 hover:-translate-y-1 block"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <p className="text-xs font-mono mb-1" style={{ color: '#475569' }}>{c.label}</p>
                    <p className="text-sm font-medium text-white">{c.value}</p>
                  </div>
                </a>
              ))}

              {/* What to expect */}
              <div className="p-5 rounded-xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <h3 className="font-display font-bold text-sm text-white mb-4">What Happens Next?</h3>
                <div className="space-y-4">
                  {[
                    { n: '01', t: 'Discovery Call', d: 'We schedule a free 30-min call to understand your goals.' },
                    { n: '02', t: 'Technical Proposal', d: 'We send a detailed architecture plan and transparent quote.' },
                    { n: '03', t: 'Project Kickoff', d: 'Signed, sealed, delivered — we start building immediately.' },
                  ].map(s => (
                    <div key={s.n} className="flex gap-4">
                      <span className="font-mono text-xs font-bold shrink-0 mt-0.5" style={{ color: '#00f5ff' }}>{s.n}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{s.t}</p>
                        <p className="text-xs leading-relaxed mt-0.5" style={{ color: '#64748b' }}>{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <div ref={faqRef} className={`text-center mb-10 reveal ${faqIn ? 'in-view' : ''}`}>
            <h2 className="font-display font-black text-2xl text-white mb-2">Frequently Asked Questions</h2>
            <p className="text-sm" style={{ color: '#64748b' }}>Everything you need to know before getting started.</p>
          </div>
          <div className="space-y-3">
            {FAQ.map((item, i) => <FAQItem key={i} item={item} i={i} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
