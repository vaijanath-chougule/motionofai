import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CARD_MEDIA, CARD_SHELL } from './cardStyles';

export default function ServiceCardAutomation() {
  return (
    <article className={CARD_SHELL + ' !bg-surface border-surface-border md:col-span-2 lg:col-span-3'}>
      <Link
        to="/ai-automation"
        aria-label="Explore AI Automation"
        data-button-motion=""
        className="reveal grid gap-4 rounded-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none md:grid-cols-[0.95fr_1.05fr] md:items-center md:gap-6"
      >
        <div className="flex flex-col items-start justify-center px-3 pb-3 pt-1 sm:px-5 md:px-3 md:py-7 lg:px-10">
          <p className="eyebrow mb-3">04 — AI Automation</p>
          <h3 className="text-[clamp(1.5rem,7.4vw,1.875rem)] font-semibold leading-[1.12] lg:text-[2.375rem] xl:text-[2.5rem]">
            We automate your{' '}
            <span className="block bg-[linear-gradient(135deg,#2563eb_0%,#8b5cf6_100%)] bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
              repetitive tasks.
            </span>
          </h3>
          <p className="mt-3 max-w-[29ch] text-[1.0625rem] leading-relaxed text-muted sm:text-xl">
            Capture enquiries and send the right details to the right person.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-[1.0625rem] font-semibold text-accent sm:text-lg">
            Explore AI Automation <ArrowRight aria-hidden="true" size={17} />
          </span>
        </div>

        <div className={CARD_MEDIA + ' order-first aspect-[1.48] w-[94%] justify-self-center bg-[#1a1a1a] md:order-last md:aspect-[1.9] md:w-full'}>
          <img
            src="/media/automation/ai-workflow.png"
            alt="Example AI automation workflow with a trigger, an AI agent and branching actions."
            width={1200}
            height={1200}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 mx-auto h-full w-full object-cover md:w-4/5"
          />
        </div>
      </Link>
    </article>
  );
}
