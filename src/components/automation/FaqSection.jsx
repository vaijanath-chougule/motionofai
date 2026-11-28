import { Plus } from 'lucide-react';

export default function FaqSection({ title, questions, className = '' }) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className={'relative scroll-mt-24 bg-canvas py-14 md:py-20 ' + className}
    >
      <div className="shell">
        <h2 id="faq-title" className="text-center text-display-sm font-bold">{title}</h2>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 md:mt-10 md:gap-4">
          {questions.map(({ q, a }) => (
            <li key={q}>
              <details className="faq-disclosure group overflow-hidden rounded-2xl border border-surface-border bg-surface transition-colors open:border-accent/35">
                <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-3.5 text-left text-base font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">{q}</span>
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition-transform group-open:rotate-45">
                    <Plus size={15} strokeWidth={2.2} />
                  </span>
                </summary>
                <p className="px-4 pb-5 text-base leading-relaxed text-muted sm:px-5 sm:pr-12">{a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
