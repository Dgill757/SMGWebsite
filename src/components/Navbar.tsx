import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY, BOOKING_LINKS } from '@/data/company';
import SoundToggle from './SoundToggle';

/** Five links, one phone, one button. Everything else is reachable from the pages and the footer. */
const NAV_LINKS = [
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Results', to: '/results' },
  { label: 'Industries', to: '/industries' },
  { label: 'Articles', to: '/articles' },
  { label: 'Free calculator', to: '/calculator' },
];

const MORE_LINKS = [
  { label: 'What we build', to: '/what-we-build' },
  { label: 'Hear it live', to: '/voice-demos' },
  { label: 'For roofers', to: '/industries/roofing' },
];

const REVENUE_RECOVERY_URL = 'https://revenuerecovery.summitvoiceai.com';

const linkBase = 'whitespace-nowrap rounded-md px-2.5 py-2.5 text-[14px] font-medium transition-colors xl:px-3 xl:text-[15px]';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const solid = scrolled || menuOpen || location.pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Mobile menu behaves like a dialog: scroll lock, Escape closes, Tab stays inside, focus returns to the button.
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const close = (restoreFocus: boolean) => {
      setMenuOpen(false);
      if (restoreFocus) toggleRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== 'Tab') return;
      const nodes = headerRef.current?.querySelectorAll<HTMLElement>(
        '#mobile-menu a[href], #mobile-menu button:not([disabled]), button[aria-controls="mobile-menu"]',
      );
      if (!nodes || !nodes.length) return;
      // Visual order: the toggle button sits above the menu in the page, so put it first.
      const list = Array.from(nodes).sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !headerRef.current?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !headerRef.current?.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) close(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    // move focus to the first menu item so keyboard and screen reader users land inside
    const firstItem = menuRef.current?.querySelector<HTMLElement>('a[href]');
    firstItem?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'border-b border-white/10 bg-summit-midnight/95 md:backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="flex shrink-0 items-center"
          aria-label="Summit Voice AI, a division of Summit Systems. Home"
        >
          <img src="/assets/summitvoiceai-logo.png" alt="Summit Voice AI" width={174} height={40} className="h-[30px] w-auto sm:h-[36px]" />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <SoundToggle className="hidden xl:inline-flex" />
          <a
            href={COMPANY.phoneHref}
            className="hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 md:inline-flex"
            aria-label={`Call ${COMPANY.phone}`}
          >
            <Phone size={16} className="text-summit-cyan" aria-hidden="true" />
            <span className="hidden xl:inline">{COMPANY.phone}</span>
          </a>
          <a
            href={BOOKING_LINKS.book}
            className="hidden min-h-[44px] items-center whitespace-nowrap rounded-lg bg-summit-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0058dd] md:inline-flex"
          >
            Book a<span className="hidden xl:inline">&nbsp;30 minute</span>&nbsp;call
          </a>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-summit-cyan px-4 text-sm font-bold text-summit-midnight md:hidden"
            aria-label={`Call ${COMPANY.phone}`}
          >
            <Phone size={16} aria-hidden="true" /> Call
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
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
        <div id="mobile-menu" ref={menuRef} className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-white/10 bg-summit-midnight lg:hidden">
          <div className="mx-auto flex max-w-[1240px] flex-col px-5 py-3 sm:px-6">
            {[...NAV_LINKS, ...MORE_LINKS].map(({ label, to }) => (
              <Link key={to} to={to} onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-3.5 text-base font-medium text-white/90 hover:bg-white/10">
                {label}
              </Link>
            ))}
            <SoundToggle label className="w-full justify-start px-2 py-3.5 text-base" />
            <a href={REVENUE_RECOVERY_URL} target="_blank" rel="noopener noreferrer" className="rounded-md px-2 py-3.5 text-base font-medium text-white/90 hover:bg-white/10">
              Revenue Recovery
            </a>
            <a
              href={BOOKING_LINKS.book}
              className="mb-2 mt-3 inline-flex justify-center rounded-lg bg-summit-blue px-4 py-3.5 text-base font-semibold text-white"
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
