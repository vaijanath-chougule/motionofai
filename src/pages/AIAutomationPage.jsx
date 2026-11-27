import MagneticButton from '../components/common/MagneticButton';
import BrandWordmark from '../components/brand/BrandWordmark';
import AutomationFlow from '../components/automation/AutomationFlow';
import AutomationUseCases from '../components/automation/AutomationUseCases';
import ServiceOverview from '../components/automation/ServiceOverview';
import FaqSection from '../components/automation/FaqSection';
import { FAQS } from '../data/automation';
import { CTA, CALENDLY_URL, AUTOMATION_WHATSAPP_URL } from '../utils/constants';

const title = 'AI Automation — wenilo';
const description = 'Reply to enquiries sooner, keep the details in one place, and make sure the right person follows up. Explore how a request becomes a lead or a staff follow-up.';

export default function AIAutomationPage() {
  return (
    <main className="relative">
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href="https://wenilo.com/ai-automation" />
      <meta property="og:url" content="https://wenilo.com/ai-automation" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <section className="relative isolate overflow-hidden bg-canvas pb-8 pt-28 sm:pt-32 md:pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08), transparent 72%)' }}
        />
        <div className="shell">
          <header className="mx-auto max-w-4xl text-center">
            <h1 className="text-[clamp(2.35rem,6.6vw,4.8rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              <span className="block text-accent">
                AI Automation{' '}
              </span>
              for the work you <em className="text-accent">repeat</em>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Reply to enquiries sooner, keep the details in one place, and make sure the right person follows up.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <MagneticButton href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" variant="accent" size="compact">
                {CTA.primary}
              </MagneticButton>
              <MagneticButton href="#workflow" variant="secondary" size="compact">
                See it in action
              </MagneticButton>
            </div>
          </header>
        </div>
      </section>

      <div className="shell max-w-5xl pb-10 md:pb-14">
        <section aria-labelledby="automation-problem-title" className="rounded-[24px] border border-surface-border bg-surface px-5 py-6 sm:px-8 sm:py-8">
          <p className="text-center text-sm font-medium text-muted">The problem</p>
          <h2 id="automation-problem-title" className="mt-2 text-center text-display-sm font-bold">
            One enquiry becomes three manual jobs.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Someone has to reply, copy the details into another tool, and remember to follow up.
          </p>
        </section>

        <section aria-labelledby="automation-solution-title" className="mt-3 rounded-[24px] border border-blue-100 bg-blue-50 px-5 py-6 sm:mt-4 sm:px-8 sm:py-8">
          <p className="text-center text-sm font-medium text-muted">The solution</p>
          <h2 id="automation-solution-title" className="mt-2 text-center text-display-sm font-bold">
            Connect the form, the reply, and the handoff.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Wenilo sets up a workflow to acknowledge the enquiry, save the details, and assign the next step. Your team handles decisions that need a person.
          </p>
        </section>
      </div>

      <section id="workflow" aria-labelledby="workflow-title" className="shell max-w-5xl scroll-mt-28 md:scroll-mt-32">
        <h2 id="workflow-title" className="text-center text-display-sm font-bold">
          How we handle <em className="text-accent">one enquiry</em>
        </h2>
        <AutomationFlow />
      </section>

      <section aria-labelledby="automation-impact-title" className="shell max-w-5xl pb-9 pt-8 md:pb-12 md:pt-10">
        <div className="rounded-[24px] bg-heading px-5 py-7 text-center text-white sm:rounded-[32px] sm:px-8 sm:py-9">
          <h2 id="automation-impact-title" className="text-display-sm font-bold text-white">What your team gets back</h2>
          <p className="mt-2 text-sm font-medium text-blue-100 sm:text-base">Illustrative monthly impact</p>
          <div className="mx-auto mt-5 grid max-w-2xl divide-y divide-white/20 min-[360px]:grid-cols-2 min-[360px]:divide-x min-[360px]:divide-y-0">
            <div className="px-1 pb-4 min-[360px]:pb-0 sm:px-3">
              <p className="whitespace-nowrap font-display text-display-md font-semibold tabular-nums">
                80 <span className="text-lg sm:text-2xl">hours</span>
              </p>
              <p className="mt-2 text-sm leading-snug text-blue-100 sm:text-base">Freed up for your team</p>
            </div>
            <div className="px-1 pt-4 min-[360px]:pt-0 sm:px-3">
              <p className="whitespace-nowrap font-display text-display-md font-semibold tabular-nums">$2,000</p>
              <p className="mt-2 text-sm leading-snug text-blue-100 sm:text-base">Value of that staff time</p>
            </div>
          </div>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-blue-100">
            Example estimate before automation costs. Actual results depend on your workload.
          </p>
        </div>
      </section>

      <AutomationUseCases />
      <ServiceOverview />

      <FaqSection title="AI Automation FAQs" questions={FAQS} className="!py-9 md:!py-12 [&_summary]:text-heading" />

      <section id="automation-cta" aria-labelledby="automation-cta-title" className="relative isolate flex flex-col overflow-hidden bg-canvas pt-10 md:pt-14">
        <div className="shell mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 id="automation-cta-title" className="text-display-sm font-bold">
            Show us what you want to <em className="text-accent">automate</em>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Bring one task your team keeps doing by hand. We’ll talk through the steps and check what your tools can support.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <MagneticButton href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA.primary}
            </MagneticButton>
            <MagneticButton href={AUTOMATION_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="secondary">
              Message on WhatsApp
            </MagneticButton>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[50vh] bg-gradient-to-t from-accent/15 to-transparent"
        />
        <BrandWordmark className="mt-6 md:mt-10" />
      </section>
    </main>
  );
}
