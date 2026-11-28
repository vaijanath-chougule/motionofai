import MagneticButton from '../components/common/MagneticButton';
import BrandWordmark from '../components/brand/BrandWordmark';
import AutomationExplainer from '../components/automation/AutomationExplainer';
import ServiceOverview from '../components/automation/ServiceOverview';
import FaqSection from '../components/automation/FaqSection';
import { FAQS } from '../data/automation';
import { CTA, CALENDLY_URL, AUTOMATION_WHATSAPP_URL } from '../utils/constants';

const title = 'AI Automation — wenilo';
const description = 'Wenilo sets up repeat tasks like answering routine questions, saving enquiry details and sending reminders. See an example of the time and staff cost those tasks represent.';

const exampleWeeks = 4;
const exampleWeeklyHours = 20;
const exampleHourlyRate = 50;
const exampleTotalHours = exampleWeeks * exampleWeeklyHours;
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function AIAutomationPage() {
  return (
    <>
      <main className="relative [&_h2]:text-[clamp(2rem,4.1vw,3.75rem)] [&_h2]:leading-[1.06] [&_h2]:tracking-[-0.035em]">
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://wenilo.com/ai-automation" />
        <meta property="og:url" content="https://wenilo.com/ai-automation" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />

        <section className="relative isolate overflow-hidden bg-canvas pb-14 pt-32 sm:pb-16 md:pt-40 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08), transparent 72%)' }}
          />
          <div className="shell">
            <header className="mx-auto max-w-5xl text-center">
              <h1 className="text-[clamp(2.55rem,6.6vw,5.4rem)] font-bold leading-[1.04] tracking-[-0.04em]">
                <span className="mx-auto block w-fit max-w-full bg-[linear-gradient(135deg,#2563eb_0%,#8b5cf6_55%,#22d3ee_100%)] bg-clip-text text-[clamp(1em,13vw,1.28em)] text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
                  AI Automation{' '}
                </span>
                for the work you <em className="text-accent">repeat</em>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg md:mt-8">
                We set up the tasks your team does over and over, so you have more time for customers and growing your business.
              </p>
            </header>
          </div>
        </section>

        <AutomationExplainer />

        <section aria-labelledby="automation-explanation-title" className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="automation-explanation-title" className="text-display-sm font-bold">
              Take repeat work off <em className="text-accent">your team’s list</em>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg md:mt-8">
              Every week, your team answers the same questions, copies details between tools and sends the same reminders.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              AI automation lets your software handle those steps as work comes in. Wenilo connects
              the tools you use, so your team can spend more time helping customers and following up
              on good leads.
            </p>
          </div>
        </section>

        <section aria-labelledby="automation-impact-title" className="shell py-16 md:py-24 lg:py-28">
          <div className="mx-auto max-w-[54rem] rounded-[24px] bg-heading px-5 py-9 text-center text-white sm:rounded-[32px] sm:px-10 md:py-14">
            <h2 id="automation-impact-title" className="text-display-sm font-bold text-white">How much could you save?</h2>
            <p className="mt-2 text-sm font-medium text-blue-100 sm:text-base">Example over four weeks</p>
            <div className="mx-auto mt-7 grid max-w-2xl divide-y divide-white/20 min-[360px]:grid-cols-2 min-[360px]:divide-x min-[360px]:divide-y-0 md:mt-9">
              <div className="px-1 pb-4 min-[360px]:pb-0 sm:px-3">
                <p className="whitespace-nowrap font-display text-display-md font-semibold tabular-nums">
                  {exampleTotalHours} <span className="text-lg sm:text-2xl">hours</span>
                </p>
                <p className="mt-2 text-sm leading-snug text-blue-100 sm:text-base">Work your team gets back</p>
              </div>
              <div className="px-1 pt-4 min-[360px]:pt-0 sm:px-3">
                <p className="whitespace-nowrap font-display text-display-md font-semibold tabular-nums">{dollars.format(exampleTotalHours * exampleHourlyRate)}</p>
                <p className="mt-2 text-sm leading-snug text-blue-100 sm:text-base">Value of that time at {dollars.format(exampleHourlyRate)} an hour</p>
              </div>
            </div>
            <p className="mx-auto mt-7 max-w-lg text-sm leading-relaxed text-blue-100 sm:text-base md:mt-9">
              If automation takes {exampleWeeklyHours} hours of repeat work off your team’s list each week, that adds up to {exampleTotalHours} hours over four weeks.
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-blue-100">
              Actual savings depend on your workload, staffing and setup costs.
            </p>
          </div>
        </section>

        <ServiceOverview />

        <section id="automation-cta" aria-labelledby="automation-cta-title" className="scroll-mt-24 bg-canvas pb-8 pt-16 md:pt-24 lg:pt-28">
          <div className="shell mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2 id="automation-cta-title" className="text-display-sm font-bold">
              Show us what you want to <em className="text-accent">automate</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg md:mt-8">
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
        </section>

        <FaqSection title="AI Automation FAQs" questions={FAQS} className="!pb-0 !pt-8 md:!pt-16 lg:!pt-20 [&_summary]:text-heading" />
      </main>

      <footer aria-label="Wenilo" className="overflow-hidden bg-gradient-to-t from-accent/15 to-canvas">
        <BrandWordmark className="mt-10 md:mt-3 lg:mt-0 xl:-mt-5" />
      </footer>
    </>
  );
}
