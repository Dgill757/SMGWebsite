import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { COMPANY, BOOKING_LINKS } from '@/data/company';

const NAV_LINKS = [
  { label: 'Features', id: 'features' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Industries', id: 'use-cases' },
  { label: 'Results', id: 'results' },
  { label: 'Services', id: 'what-we-build' },
  { label: 'FAQ', id: 'faq' },
];

const REVENUE_RECOVERY_URL = 'https://revenuerecovery.summitvoiceai.com';

const linkClass =
  'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const solid = scrolled || menuOpen || location.pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id: string, e?: React.MouseEvent) => {
    e?.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-summit-midnight/95 backdrop-blur border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-5">
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="flex items-center gap-3 shrink-0"
          aria-label="Summit Voice AI, a division of Summit Systems. Home"
        >
          <img
            src="/assets/summitvoiceai-logo.png"
            alt="Summit Voice AI"
            width={174}
            height={40}
            className="h-[32px] w-auto sm:h-[38px]"
          />
          <span className="hidden 2xl:block h-6 w-px bg-white/25" aria-hidden="true" />
          <span className="hidden 2xl:block text-[11px] font-medium leading-tight text-white/70">
            a division of
            <br />
            <span className="font-display font-semibold uppercase tracking-[0.12em] text-white/90">Summit Systems</span>
          </span>
        </Link>

        <div className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map(({ label, id }) => (
            <a key={id} href={`/#${id}`} onClick={(e) => goTo(id, e)} className={linkClass}>
              {label}
            </a>
          ))}
          <a href={REVENUE_RECOVERY_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Revenue Recovery
          </a>
          <Link to="/industries" className={linkClass}>
            Who we serve
          </Link>
          <Link to="/articles" className={linkClass}>
            Articles
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={COMPANY.phoneHref}
            className="hidden 2xl:inline-flex whitespace-nowrap items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            aria-label={`Call ${COMPANY.phone}`}
          >
            <Phone size={16} className="text-summit-cyan" aria-hidden="true" />
            {COMPANY.phone}
          </a>
          <a
            href={BOOKING_LINKS.book}
            className="hidden sm:inline-flex whitespace-nowrap items-center rounded-lg bg-summit-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0058dd] transition-colors"
          >
            Book a 30 minute call
          </a>
          <a
            href={COMPANY.phoneHref}
            className="sm:hidden inline-flex h-11 items-center gap-2 rounded-lg bg-summit-cyan px-4 text-sm font-bold text-summit-midnight"
            aria-label={`Call ${COMPANY.phone}`}
          >
            <Phone size={16} aria-hidden="true" /> Call
          </a>
          <button
            type="button"
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="xl:hidden border-t border-white/10 bg-summit-midnight">
          <div className="mx-auto flex max-w-[1200px] flex-col px-5 py-3">
            {NAV_LINKS.map(({ label, id }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={(e) => goTo(id, e)}
                className="rounded-md px-2 py-3.5 text-base font-medium text-white/90 hover:bg-white/10"
              >
                {label}
              </a>
            ))}
            <a href={REVENUE_RECOVERY_URL} target="_blank" rel="noopener noreferrer" className="rounded-md px-2 py-3.5 text-base font-medium text-white/90 hover:bg-white/10">
              Revenue Recovery
            </a>
            <Link to="/industries" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-3.5 text-base font-medium text-white/90 hover:bg-white/10">
              Who we serve
            </Link>
            <Link to="/articles" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-3.5 text-base font-medium text-white/90 hover:bg-white/10">
              Articles
            </Link>
            <a
              href={BOOKING_LINKS.book}
              onClick={() => setMenuOpen(false)}
              className="mt-3 mb-2 inline-flex justify-center rounded-lg bg-summit-blue px-4 py-3.5 text-base font-semibold text-white"
            >
              Book a 30 minute call
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
