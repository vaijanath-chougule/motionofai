import { Link } from 'react-router-dom';
import { SERVICE_LINKS } from '../../utils/constants';

/**
 * Service links row — the footer-level service discovery.
 *
 * Sits at the bottom of the closing band on every page, so a visitor can
 * reach any Wenilo service from the foot of the page as well as the top.
 * On the contact page the same row doubles as the enquiry service
 * selection, so a visitor says which service they need before they write.
 *
 * The links point at routes that already exist — there is no destination
 * invented for a service that has not been built.
 */
export default function ServiceLinkRow({ label = 'Explore our services' }) {
  return (
    <nav aria-label={label} className="mt-14 flex flex-col items-center gap-5">
      <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
        {label}
      </span>

      <ul className="flex flex-wrap items-center justify-center gap-2.5">
        {SERVICE_LINKS.map((service) => (
          <li key={service.section}>
            <Link
              to={service.to}
              className="inline-flex min-h-[40px] items-center rounded-full border border-hairline bg-white/70 px-4 py-2 text-sm font-medium text-ink transition-all duration-300 ease-premium hover:border-accent/35 hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2"
            >
              {service.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
