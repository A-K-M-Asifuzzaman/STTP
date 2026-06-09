import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Careers', to: '/careers' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* Main Nav */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 backdrop-blur-2xl border-b'
            : 'py-5'
        }`}
        style={{
          background: scrolled ? 'rgba(3,3,20,0.88)' : 'transparent',
          borderBottomColor: scrolled ? 'rgba(0,245,255,0.08)' : 'transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(0,245,255,0.35)]"
              style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.25)' }}
            >
              {/* Hex logo mark */}
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 2L4 6V15L11 19L18 15V6L11 2Z" stroke="#00f5ff" strokeWidth="1.4" fill="rgba(0,245,255,0.08)" />
                <circle cx="11" cy="10.5" r="2.8" fill="#00f5ff" opacity="0.9" />
                <path d="M11 7.5V5.5M11 15.5V13.5M8 10.5H6M16 10.5H14" stroke="#00f5ff" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>
            <span className="font-brand text-white text-lg tracking-wider">
              Neural<span className="text-[#00f5ff]" style={{ textShadow: '0 0 12px rgba(0,245,255,0.5)' }}>Forge</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map(({ label, to }) => {
              const active = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className="relative text-sm font-medium tracking-wide transition-colors duration-300 py-1"
                  style={{ color: active ? '#00f5ff' : '#94a3b8' }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.color = '#e2e8f0'; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.color = '#94a3b8'; }}
                >
                  {label}
                  {active && (
                    <span
                      className="absolute -bottom-0.5 left-0 right-0 h-px"
                      style={{ background: '#00f5ff', boxShadow: '0 0 8px rgba(0,245,255,0.9)' }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact" className="btn-primary text-sm px-5 py-2.5">
              Let's Talk
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 items-center"
            aria-label="Toggle menu"
          >
            <span
              className="h-[1.5px] w-6 bg-white transition-all duration-300 origin-center"
              style={{ transform: open ? 'rotate(45deg) translateY(6.5px)' : 'none' }}
            />
            <span
              className="h-[1.5px] w-6 bg-white transition-all duration-300"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="h-[1.5px] w-6 bg-white transition-all duration-300 origin-center"
              style={{ transform: open ? 'rotate(-45deg) translateY(-6.5px)' : 'none' }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col backdrop-blur-2xl transition-all duration-500"
        style={{
          background: 'rgba(3,3,20,0.97)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        {/* Decorative lines */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(0,245,255,0.03) 60px), repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(0,245,255,0.03) 60px)' }} />

        <div className="flex-1 flex flex-col items-center justify-center gap-7 px-8">
          {NAV_LINKS.map(({ label, to }, i) => (
            <Link
              key={to}
              to={to}
              className="font-display font-bold text-4xl transition-all duration-300"
              style={{
                color: pathname === to ? '#00f5ff' : '#e2e8f0',
                transitionDelay: open ? `${i * 70}ms` : '0ms',
                transform: open ? 'none' : 'translateY(20px)',
                opacity: open ? 1 : 0,
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="btn-filled mt-2 px-10 py-3 text-base"
            style={{ transitionDelay: open ? '420ms' : '0ms' }}
          >
            Let's Talk ↗
          </Link>
        </div>

        <div className="pb-8 text-center">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            hello@neuraforge.ai
          </p>
        </div>
      </div>
    </>
  );
}
