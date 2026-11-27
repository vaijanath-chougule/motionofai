import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_AREAS } from '../../data/automation';

const linkClass = 'mt-4 inline-flex min-h-11 items-center rounded text-sm font-semibold text-accent underline underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

export default function ServiceOverview() {
  const [selected, setSelected] = useState(0);
  const area = SERVICE_AREAS[selected];
  const Icon = area.icon;

  return (
    <section id="services" aria-labelledby="automation-services-title" className="relative scroll-mt-24 bg-canvas pb-6 pt-1 sm:pb-8">
      <div className="shell">
        <h2 id="automation-services-title" className="text-center text-display-sm font-bold">
          What can we <em className="text-accent">connect?</em>
        </h2>
        <div role="group" aria-label="Automation services" className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {SERVICE_AREAS.map(({ id, label }, index) => (
            <button
              key={id}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className={'min-h-11 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
                (selected === index ? 'border-accent bg-accent text-white' : 'border-surface-border bg-surface text-ink hover:border-accent/45')}
            >
              {label}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mx-auto mt-4 max-w-3xl">
          <article key={area.id} className="journey-step rounded-[24px] border border-surface-border bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon aria-hidden="true" size={19} />
              </span>
              <h3 className="text-xl font-semibold leading-tight">{area.title}</h3>
            </div>
            <p className="mt-3 text-base leading-relaxed text-muted">{area.copy}</p>
            <p className="mt-4 rounded-xl border border-surface-border bg-canvas px-4 py-3 text-base leading-relaxed text-ink">{area.example}</p>
            {area.to.startsWith('#')
              ? <a href={area.to} className={linkClass}>{area.linkLabel}</a>
              : <Link to={area.to} className={linkClass}>{area.linkLabel}</Link>}
          </article>
        </div>
      </div>
    </section>
  );
}
