import { ChevronDown, ExternalLink } from 'lucide-react';
import JourneySteps from '../common/JourneySteps';
import { ENQUIRY_STEPS } from '../../data/enquiryJourneys';
import { AUTOMATION_REFERENCES } from '../../data/automationArtwork';

const diagramLabels = ['Open workflow reference', 'Open detailed routing reference'];

export default function AutomationFlow() {
  return (
    <div className="mt-5 overflow-hidden rounded-[26px] border border-surface-border bg-surface sm:rounded-[32px]">
      <div className="p-4 sm:p-6">
        <p className="mb-4 text-sm leading-relaxed text-muted sm:text-base">
          Morgan asks about a site visit for an office refit. Choose a step to follow this fictional example.
        </p>
        <JourneySteps steps={ENQUIRY_STEPS} label="Example workflow steps" />
      </div>

      <details className="faq-disclosure group border-t border-surface-border">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-base font-semibold text-heading hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-6 [&::-webkit-details-marker]:hidden">
          See the workflow diagrams
          <ChevronDown aria-hidden="true" size={20} className="shrink-0 text-accent transition-transform group-open:rotate-180" />
        </summary>
        <figure className="bg-[#111217] p-3 sm:p-4 md:p-5">
          <div className="grid gap-3 md:grid-cols-[1.64fr_1fr]">
            {AUTOMATION_REFERENCES.map(({ src, alt, width, height }, index) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noreferrer"
                aria-label={diagramLabels[index]}
                data-button-motion=""
                className={'group relative isolate block overflow-hidden rounded-2xl border border-white/15 bg-[#111217] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ' +
                  (index === 0 ? 'aspect-[3/2]' : 'aspect-[4/3] md:aspect-auto')}
              >
                <img
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  decoding="async"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"
                />
                <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-[#111217]/90 text-white transition-colors group-hover:bg-accent">
                  <ExternalLink size={16} />
                </span>
              </a>
            ))}
          </div>
          <figcaption className="px-1 pb-0.5 pt-3 text-sm leading-relaxed text-slate-300">
            A form starts the workflow. The assistant checks the details, then your rules decide what happens next. Open either diagram for a closer look.
          </figcaption>
        </figure>
      </details>
    </div>
  );
}
