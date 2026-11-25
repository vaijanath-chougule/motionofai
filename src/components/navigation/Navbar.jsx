import { useEffect, useState, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import MagneticButton from '../common/MagneticButton';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import { NAV_LINKS, CTA } from '../../utils/constants';
import { useSmoothScroll } from '../../contexts/SmoothScrollContext';
import { useCursor } from '../../contexts/CursorContext';
import { useCalendly } from '../../contexts/CalendlyContext';

/**
 * Floating glass navigation. Transparent + blurred, centered pill on
 * desktop, condenses slightly once the user scrolls past the hero.
 * Hash links (e.g. /#3d-websites) resolve to smooth Lenis scrolls,
 * navigating home first if the user is on another route.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inPageSection, setInPageSection] = useState(null);
  const { lenis, scrollTo } = useSmoothScroll();
  const { setCursor, resetCursor } = useCursor();
  const { openCalendly } = useCalendly();
  const location = useLocation();
  const navigate = useNavigate();

  // Route-based section: dedicated pages are always active regardless of scroll.
  const routeSection =
    location.pathname === '/3d-websites' ? '3d-websites' :
    location.pathname === '/voice-agents' ? 'voice-agents' :
    location.pathname === '/ai-automation' ? 'ai-automation' :
    location.pathname === '/ai-video-production' ? 'ai-video' :
    null;

  // The single active section: route wins; otherwise scroll-detected in-page section.
  const activeSection = routeSection ?? inPageSection;

  // Condense-on-scroll — bridged through Lenis, falls back to window.
  useEffect(() => {
    const handle = ({ scroll }) => setScrolled((scroll ?? window.scrollY) > 40);
    if (lenis) {
      lenis.on('scroll', handle);
      return () => lenis.off('scroll', handle);
    }
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lenis]);

  // Scroll-based active section for in-page hash sections (home page only).
  // Uses getBoundingClientRect so it works correctly with Lenis smooth scroll.
  useEffect(() => {
    if (location.pathname !== '/') {
      setInPageSection(null);
      return undefined;
    }

    const TRACKED = ['3d-websites', 'contact'];
    const compute = () => {
      const mid = window.innerHeight * 0.45;
      for (const id of TRACKED) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= mid && bottom > 0) {
          setInPageSection(id);
          return;
        }
      }
      setInPageSection(null);
    };

    if (lenis) {
      lenis.on('scroll', compute);
      compute();
      return () => lenis.off('scroll', compute);
    }
    window.addEventListener('scroll', compute, { passive: true });
    compute();
    return () => window.removeEventListener('scroll', compute);
  }, [location.pathname, lenis]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (menuOpen) lenis?.stop();
    else lenis?.start();
  }, [menuOpen, lenis]);

  // Logo → hero (top of the home page). If already home, smooth-scroll
  // to the top; otherwise route home (ScrollToTop lands us at the hero).
  const handleLogoClick = useCallback(
    (e) => {
      setMenuOpen(false);
      if (location.pathname === '/') {
        e.preventDefault();
        scrollTo(0, { offset: 0 });
      }
    },
    [location.pathname, scrollTo],
  );

  const handleHashNav = useCallback(
    (e, link) => {
      if (!link.to.startsWith('/#')) return; // real route → let Router handle it
      e.preventDefault();
      setMenuOpen(false);
      const id = link.section;
      const doScroll = () => {
        const el = document.getElementById(id);
        if (el) scrollTo(el, { offset: -40 });
      };
      // If the mobile menu just paused Lenis, `scrollTo` would no-op because
      // Lenis short-circuits while stopped. Resume synchronously before
      // scrolling on the same page so the click handler's scroll survives.
      if (location.pathname === '/') lenis?.start();
      if (location.pathname !== '/') {
        navigate('/');
        // Wait for the home route to paint before scrolling.
        setTimeout(doScroll, 260);
      } else {
        doScroll();
      }
    },
    [location.pathname, lenis, navigate, scrollTo],
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[900] flex justify-center">
        <nav
          className={`glass pointer-events-auto mt-4 flex items-center gap-3 rounded-full transition-all duration-500 ease-premium xl:gap-6 ${
            scrolled ? 'scale-[0.97] px-4 py-2' : 'px-4 py-2.5 xl:px-5'
          }`}
          style={{ width: 'min(1180px, calc(100vw - 2rem))' }}
        >
          <Link
            to="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2 pr-1 xl:gap-2 xl:pr-2"
            onMouseEnter={() => setCursor('hover')}
            onMouseLeave={resetCursor}
            aria-label="wenilo home"
          >
            <Logo />
          </Link>

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = link.section === activeSection;
              return (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={(e) => handleHashNav(e, link)}
                    onMouseEnter={() => setCursor('hover')}
                    onMouseLeave={resetCursor}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-sm transition-colors duration-300 xl:px-4 ${
                      isActive
                        ? 'bg-accent-soft text-accent'
                        : 'text-muted hover:bg-accent-soft hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-3">
            {/* Desktop YouTube button — circular, unchanged */}
            <a
              href="https://youtube.com/@vaibhav_chougule?si=i31r90Z_H2esbUk_"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursor('hover')}
              onMouseLeave={resetCursor}
              className="hidden lg:flex h-10 w-10 items-center justify-center rounded-full bg-[#FF0000] transition-all duration-300 hover:scale-105 hover:shadow-[0_4px_16px_-4px_rgba(255,0,0,0.4)]"
              aria-label="YouTube"
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.582 2.186A2.5 2.5 0 0017.826.418C16.254 0 10 0 10 0S3.746 0 2.174.418A2.5 2.5 0 00.418 2.186C0 3.758 0 7 0 7s0 3.242.418 4.814a2.5 2.5 0 001.756 1.768C3.746 14 10 14 10 14s6.254 0 7.826-.418a2.5 2.5 0 001.756-1.768C20 10.242 20 7 20 7s0-3.242-.418-4.814z" fill="white"/>
                <path d="M8 10V4l5.196 3L8 10z" fill="#FF0000"/>
              </svg>
            </a>
            {/* Mobile YouTube button — standard YouTube logo (rounded rectangle + white play triangle) */}
            <a
              href="https://youtube.com/@vaibhav_chougule?si=i31r90Z_H2esbUk_"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursor('hover')}
              onMouseLeave={resetCursor}
              className="lg:hidden flex items-center justify-center transition-all duration-300 active:scale-95"
              style={{ width: '34px', height: '24px' }}
              aria-label="YouTube"
            >
              {/* Standard YouTube logo: red squircle + white play triangle */}
              <svg viewBox="0 0 44 31" fill="none" xmlns="http://www.w3.org/2000/svg" width="34" height="24">
                <rect width="44" height="31" rx="8" fill="#FF0000"/>
                <path d="M18.5 10.5L28.5 15.5L18.5 20.5V10.5Z" fill="white"/>
              </svg>
            </a>
            <div className="hidden lg:block">
              <MagneticButton
                onClick={openCalendly}
                variant="primary"
                className="px-4 py-3 text-sm xl:px-6"
                strength={0.5}
              >
                {CTA.primary}
              </MagneticButton>
            </div>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span
              className={`h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onNavigate={handleHashNav} onClose={() => setMenuOpen(false)} activeSection={activeSection} />
    </>
  );
}
