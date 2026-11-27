import { SERVICE_AREAS } from '../../data/automation';

export default function ServiceOverview() {
  return (
    <section id="services" aria-labelledby="automation-services-title" className="shell scroll-mt-24">
      <div className="mx-auto max-w-[54rem]">
        <h2 id="automation-services-title" className="text-center text-display-sm font-bold">
          What can we <em className="text-accent">connect?</em>
        </h2>
        <dl className="mt-8 divide-y divide-surface-border border-y border-surface-border md:mt-12">
          {SERVICE_AREAS.map(({ title, copy }) => (
            <div key={title} className="grid gap-2 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-baseline md:gap-8 md:py-7">
              <dt className="font-display text-xl font-semibold leading-tight text-heading md:text-2xl">{title}</dt>
              <dd className="text-base leading-relaxed text-muted sm:text-lg">{copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
