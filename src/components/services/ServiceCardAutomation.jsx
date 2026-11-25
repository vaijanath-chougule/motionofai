import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AUTOMATION_REFERENCES } from '../../data/automationArtwork';
import { CARD_SHELL } from './cardStyles';

export default function ServiceCardAutomation() {
  return (
    <article className={CARD_SHELL + ' !bg-surface border-surface-border md:col-span-2 lg:col-span-3'}>
      <Link
        to="/ai-automation"
        aria-label="Explore AI Automation"
        data-button-motion=""
        className="reveal grid gap-4 rounded-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid-cols-[0.8fr_1.2fr] md:items-stretch md:gap-6"
      >
        <div className="flex flex-col items-start justify-center px-3 pb-3 pt-1 sm:px-5 md:py-7 lg:px-10">
          <h3 className="text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl">AI <span className="text-accent">Automation</span></h3>
          <p className="mt-3 max-w-[29ch] text-base leading-relaxed text-muted sm:text-lg">
            Capture enquiries and send the right details to the right person.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-accent">
            Explore AI Automation <ArrowRight aria-hidden="true" size={17} />
          </span>
        </div>

        <div className="order-first grid aspect-[1.48] grid-cols-[1.72fr_1fr] gap-1.5 overflow-hidden rounded-[24px] bg-[#111217] p-1.5 md:order-last md:aspect-[1.9] md:gap-2 md:p-2">
          {AUTOMATION_REFERENCES.map(({ src, width, height }, index) => (
            <div key={src} className="relative min-h-0 min-w-0 overflow-hidden rounded-xl border border-white/10">
              <img
                src={src}
                alt=""
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className={'absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none ' +
                  (index === 0 ? 'object-contain' : 'object-cover object-center')}
              />
            </div>
          ))}
        </div>
      </Link>
    </article>
  );
}
