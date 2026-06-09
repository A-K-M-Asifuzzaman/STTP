import { Link } from 'react-router-dom';

const footerLinks = {
  Services: [
    { label: 'AI Agents', to: '/services' },
    { label: 'RAG Systems', to: '/services' },
    { label: 'LLM Solutions', to: '/services' },
    { label: 'Web Development', to: '/services' },
    { label: 'Mobile Apps', to: '/services' },
    { label: 'MLOps', to: '/services' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Work', to: '/work' },
    { label: 'Blog', to: '/blog' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' },
  ],
  Resources: [
    { label: 'Documentation', to: '#' },
    { label: 'Case Studies', to: '#' },
    { label: 'Research Papers', to: '#' },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(0,245,255,0.07)' }}>
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)' }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M11 2L4 6V15L11 19L18 15V6L11 2Z" stroke="#00f5ff" strokeWidth="1.4" fill="rgba(0,245,255,0.08)" />
                  <circle cx="11" cy="10.5" r="2.8" fill="#00f5ff" opacity="0.9" />
                  <path d="M11 7.5V5.5M11 15.5V13.5M8 10.5H6M16 10.5H14" stroke="#00f5ff" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
                </svg>
              </div>
              <span className="font-brand text-white text-lg tracking-wider">
                Neural<span style={{ color: '#00f5ff' }}>Forge</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'var(--text-muted)' }}>
              Architecting intelligence and engineering the future through cutting-edge AI solutions, LLMs, RAG systems, and scalable software.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {[
                { label: 'GitHub', icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> },
                { label: 'LinkedIn', icon: <><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><rect x="2" y="9" width="4" height="12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="4" cy="4" r="2" strokeWidth="1.5" /></> },
                { label: 'Twitter', icon: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> },
                { label: 'Mail', icon: <><rect x="2" y="4" width="20" height="16" rx="2" strokeWidth="1.5" /><path d="M22 7L12 13 2 7" strokeWidth="1.5" strokeLinecap="round" /></> },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#94a3b8',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(0,245,255,0.4)';
                    e.currentTarget.style.color = '#00f5ff';
                    e.currentTarget.style.boxShadow = '0 0 15px rgba(0,245,255,0.2)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white text-sm mb-5 tracking-wider uppercase" style={{ letterSpacing: '0.08em' }}>
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm transition-colors duration-200"
                      style={{ color: 'var(--text-muted)' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#00f5ff'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © 2025 NeuralForge. All rights reserved. Built with precision.
          </p>
          <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Made with</span>
            <span style={{ color: '#ff006e' }}>♥</span>
            <span>using React + Vite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
