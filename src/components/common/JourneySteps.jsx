import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';

export default function JourneySteps({ steps, label }) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const last = active === steps.length - 1;
  const Icon = step.icon;

  return (
    <div>
      <ol
        aria-label={label}
        className={'grid gap-2 ' + (steps.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4')}
      >
        {steps.map((item, index) => (
          <li key={item.label} className="flex min-w-0">
            <button
              type="button"
              aria-current={active === index ? 'step' : undefined}
              onClick={() => setActive(index)}
              className={'flex min-h-11 w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-sm font-medium leading-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
                (active === index
                  ? 'border-accent bg-accent-soft text-ink'
                  : 'border-hairline bg-white text-muted hover:border-accent/45 hover:text-ink')}
            >
              <span
                aria-hidden="true"
                className={'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs ' +
                  (active === index ? 'bg-accent text-white' : 'bg-accent-soft text-accent')}
              >
                {index < active ? <Check size={12} /> : index + 1}
              </span>
              {item.label}
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite" aria-atomic="true">
        <div
          key={step.label}
          className="journey-step mt-3 min-h-[12rem] rounded-2xl border border-blue-100 bg-white p-4 sm:min-h-[10.5rem] sm:p-5"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Icon aria-hidden="true" size={18} />
            </span>
            <h3 className="text-lg font-semibold leading-tight">{step.title}</h3>
          </div>

          {step.quote && (
            <blockquote className="mt-3 rounded-xl bg-blue-50 px-3 py-2.5 text-[15px] leading-snug text-ink">
              {step.quote}
            </blockquote>
          )}
          {step.fields && (
            <dl className="mt-3 grid gap-x-5 gap-y-2 rounded-xl bg-blue-50 px-3 py-2.5 sm:grid-cols-2">
              {step.fields.map(([name, value]) => (
                <div key={name}>
                  <dt className="text-xs font-semibold text-muted">{name}</dt>
                  <dd className="text-sm font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-2.5 text-sm leading-snug text-muted">{step.caption}</p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <p aria-hidden="true" className="text-sm text-muted">Step {active + 1} of {steps.length}</p>
        <button
          type="button"
          onClick={() => setActive(last ? 0 : active + 1)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-accent hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          {last ? 'Start again' : 'Next step'}
          {!last && <ChevronRight aria-hidden="true" size={16} />}
        </button>
      </div>
    </div>
  );
}
