import MagneticButton from '../components/common/MagneticButton';
import BrandWordmark from '../components/brand/BrandWordmark';
import AutomationFlow from '../components/automation/AutomationFlow';
import AutomationUseCases from '../components/automation/AutomationUseCases';
import ServiceOverview from '../components/automation/ServiceOverview';
import FaqSection from '../components/automation/FaqSection';
import { FAQS } from '../data/automation';
import { CTA, CALENDLY_URL, AUTOMATION_WHATSAPP_URL } from '../utils/constants';

const title = 'AI Automation — wenilo';
const description = 'Wenilo connects website enquiries, chat and inbound calls to the people or tools that handle the next step. Explore how a request becomes a lead or a staff follow-up.';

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

      <section className="relative isolate overflow-hidden bg-canvas pb-9 pt-28 sm:pt-32 md:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08), transparent 72%)' }}
        />
        <div className="shell">
          <header className="mx-auto max-w-4xl text-center">
            <h1 className="text-[clamp(2.35rem,6.6vw,4.8rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              <span className="block text-accent">
                AI Automation
              </span>
              for the work you <em className="text-accent">repeat</em>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Wenilo connects website enquiries, chat and inbound calls to the people or tools that handle the next step.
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

          <section id="workflow" aria-labelledby="workflow-title" className="mx-auto mt-8 max-w-6xl scroll-mt-24 md:mt-10">
            <h2 id="workflow-title" className="text-center text-display-sm font-bold">Example <em className="text-accent">workflow</em></h2>
            <AutomationFlow />
          </section>
        </div>
      </section>

      <AutomationUseCases />
      <ServiceOverview />

      <FaqSection title="AI Automation FAQs" questions={FAQS} className="!py-9 md:!py-12" />

      <section id="automation-cta" aria-labelledby="automation-cta-title" className="relative isolate flex flex-col overflow-hidden bg-canvas pb-8 pt-10 md:pt-14">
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
        <BrandWordmark className="mt-10 md:mt-14" />
      </section>
    </main>
  );
}
