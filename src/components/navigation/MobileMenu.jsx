import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, EASE } from '../../animations/gsap';
import { NAV_LINKS, CTA } from '../../utils/constants';
import MagneticButton from '../common/MagneticButton';
import { useCalendly } from '../../contexts/CalendlyContext';

/**
 * Full-screen glass menu for tablet/mobile. Links stagger in with the
 * same premium easing as the rest of the site so small screens still
 * feel cinematic.
 */
export default function MobileMenu({ open, onNavigate, onClose, activeSection }) {
  const root = useRef(null);
  const itemsRef = useRef([]);
  const { openCalendly } = useCalendly();

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const fade = gsap.to(el, { autoAlpha: open ? 1 : 0, duration: open ? 0.5 : 0.4, ease: EASE.premium });
    if (!open) return () => fade.kill();

    const enter = gsap.fromTo(
      itemsRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: EASE.premium, delay: 0.12 },
    );
    return () => {
      fade.kill();
      enter.kill();
    };
  }, [open]);

  return (
    <div
      ref={root}
      inert={!open}
      data-lenis-prevent=""
      className="glass fixed inset-0 z-[850] flex flex-col justify-start overflow-y-auto overscroll-contain px-8 py-20 opacity-0 lg:hidden"
      style={{ backdropFilter: 'blur(28px) saturate(180%)' }}
    >
      {/* Auto margins center the links when there is room. On short screens
          the menu scrolls, with padding to clear the floating navigation. */}
      <div className="my-auto">
        <ul className="flex flex-col gap-2">
          {NAV_LINKS.map((link, i) => (
            <li key={link.label} ref={(n) => (itemsRef.current[i] = n)}>
              <Link
                to={link.to}
                data-button-motion=""
                onClick={(e) => {
                  onNavigate(e, link);
                  onClose();
                }}
                aria-current={link.section === activeSection ? 'page' : undefined}
                className={`block py-2 text-4xl font-medium tracking-tight transition-colors duration-300 ${
                  link.section === activeSection ? 'text-accent' : 'text-ink'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div
          className="mt-12"
          ref={(n) => (itemsRef.current[NAV_LINKS.length] = n)}
        >
          <MagneticButton
            onClick={() => {
              onClose();
              openCalendly();
            }}
            variant="primary"
          >
            {CTA.primary}
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
