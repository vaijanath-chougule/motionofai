import { ArrowDown, ArrowRight, ChevronDown, CircleCheck, Mail } from 'lucide-react';
import FaqSection from '../components/automation/FaqSection';
import ColdEmailScene from '../components/cold-email/ColdEmailScene';
import MagneticButton from '../components/common/MagneticButton';
import BrandWordmark from '../components/brand/BrandWordmark';
import YouTubeExplainer from '../components/media/YouTubeExplainer';
import { useCalendly } from '../contexts/CalendlyContext';
import { CTA } from '../utils/constants';

const title = 'Managed Cold Email — wenilo';
const description = 'Wenilo researches B2B prospects, writes and runs approved cold email campaigns, and follows up with interested replies so your team can take the sales calls.';
const canonical = 'https://wenilo.com/cold-email';

const campaignSteps = [
  { title: 'Find a reason to reach out.', summary: 'We research prospects and write a short introduction tailored to their business.' },
  { title: 'Approve the campaign.', summary: 'Wenilo handles sending and follow-ups once you approve the outreach.' },
  { title: 'Follow up on interest.', summary: 'A positive reply can lead to a free demo and a call with your team.' },
];

const campaignResults = [
  ['1,000', 'People reached'],
  ['60', 'Replies'],
  ['50', 'Interested replies'],
  ['5', 'Calls booked'],
  ['1', 'Deal won'],
];

const questions = [
  { q: 'Who is this for?', a: 'B2B businesses with a clear offer and a defined audience.' },
  { q: 'What does Wenilo handle?', a: 'We handle research, writing, sending, follow-ups, and reply monitoring. You take the sales calls and share deal outcomes.' },
  { q: 'Do I approve the emails before they go out?', a: 'Yes. We agree on the audience, offer, and copy before launch.' },
  { q: 'Does the prospect pay to try the demo?', a: 'The demo is free for interested prospects. They can book a call if they want to go further.' },
  { q: 'What happens when someone asks us to stop?', a: 'We record the opt-out and stop outreach to that contact.' },
  { q: 'How do we know if the campaign is working?', a: 'We track interested replies and booked calls, and report deals and revenue when you share the outcomes.' },
];

const accent = 'text-accent';
const gradient = 'bg-gradient-to-r from-accent to-violet-700 bg-clip-text text-transparent';
const heading = 'text-display-sm font-bold';
const sectionGap = 'mt-16 sm:mt-20 md:mt-24';
const exampleRevenue = '$4,000';
const disclosure = 'flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl font-semibold text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent [&::-webkit-details-marker]:hidden';

export default function ColdEmailPage() {
  const { openCalendly } = useCalendly();

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <main className="bg-canvas">
        <div className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,58,237,0.11),transparent_66%)]" />
          <header className="shell max-w-5xl pb-12 pt-32 text-center sm:pb-16 sm:pt-36 lg:pt-40">
            <h1 className="text-[clamp(2.25rem,6.25vw,5rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              <span className={'block font-sans text-[clamp(2.55rem,min(13vw,max(3.264rem,8.448vw)),6.912rem)] font-extrabold ' + gradient}>Cold email{' '}</span>
              <span className="block">that starts sales{' '}</span>
              <em className={'block ' + accent}>conversations.</em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Wenilo finds businesses that fit your offer, writes the emails, and runs your campaign. When someone shows interest, we help turn that reply into a call with your team.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-3">
              <MagneticButton href="#campaign-call" variant="accent" size="compact">
                Talk through your campaign <ArrowRight aria-hidden="true" size={16} />
              </MagneticButton>
              <MagneticButton href="#campaign-example" variant="secondary" size="compact">
                See an example <ArrowDown aria-hidden="true" size={16} />
              </MagneticButton>
            </div>
          </header>

          <section id="explainer" aria-labelledby="cold-email-explainer" className="shell scroll-mt-28">
            <div className="mx-auto max-w-[54rem]">
              <h2 id="cold-email-explainer" className={heading + ' text-center'}>
                How Cold Email <em className={accent}>works</em>
              </h2>
              <div className="mt-6 sm:mt-8">
                <YouTubeExplainer
                  title="How Wenilo got a 6% reply rate with cold email"
                  sizes="(min-width: 944px) 864px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)"
                />
              </div>

              <article aria-label="Cold email and the campaign process" className="mt-5 grid overflow-hidden rounded-[24px] border border-indigo-100 bg-gradient-to-br from-indigo-100 via-blue-50 to-indigo-50 shadow-[0_18px_55px_-40px_rgba(37,99,235,0.4)] sm:mt-7 sm:rounded-[28px] md:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col items-start justify-center p-5 sm:p-7 md:p-8">
                  <span aria-hidden="true" className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-white/80 text-blue-700 shadow-sm">
                    <Mail size={21} />
                  </span>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight lg:text-3xl">What is cold email?</h3>
                  <p className="mt-3 max-w-[33ch] text-sm leading-relaxed text-slate-700 sm:text-base">
                    It’s a short introduction to a business you haven’t spoken with yet, with a clear reason your offer might help.
                  </p>
                </div>

                <div className="border-t border-indigo-200/70 bg-white/45 p-5 sm:p-7 md:border-l md:border-t-0 md:p-8">
                  <h3 className="text-2xl font-bold leading-tight tracking-tight">How the campaign works</h3>
                  <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-700" role="list">
                    {campaignSteps.map((step, index) => (
                      <li key={step.title} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                          {index + 1}
                        </span>
                        <p><strong className="font-semibold text-heading">{step.title}</strong>{' '}{step.summary}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </div>
          </section>
        </div>

        <section id="campaign-example" aria-labelledby="cold-email-workflow" className={'shell max-w-6xl scroll-mt-28 md:scroll-mt-32 ' + sectionGap}>
          <header className="text-center">
            <h2 id="cold-email-workflow" className={heading}>From first email to <em className={accent}>sales call.</em></h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">See how one detail about a dental practice can start a conversation.</p>
          </header>

          <div className="mt-8 grid gap-6 md:mt-10 md:gap-8">
            <article id="campaign-preparation" aria-labelledby="cold-email-prep" className="grid items-center gap-7 rounded-[24px] border border-surface-border bg-surface p-6 md:grid-cols-[0.87fr_1.13fr] md:gap-10 md:rounded-[28px] lg:p-10">
              <div>
                <p className="eyebrow !tracking-[0.14em] !text-blue-800">Before the first email</p>
                <h3 id="cold-email-prep" className={heading + ' mt-4'}>Give them a reason <em className={accent}>to reply.</em></h3>
                <p className="mt-4 text-base leading-relaxed text-muted">We start with prospects from LinkedIn. The workflow automatically finds and verifies their work emails, researches each business, and writes a personal introduction.</p>
                <p className="mt-4 flex items-start gap-2.5 text-sm font-medium leading-relaxed text-heading">
                  <CircleCheck className="mt-0.5 shrink-0 text-blue-700" aria-hidden="true" size={17} />
                  You approve the campaign. Sending and follow-ups run automatically.
                </p>
              </div>
              <ColdEmailScene />
            </article>

            <article id="campaign-follow-up" aria-labelledby="cold-email-follow-up" className="grid items-center gap-7 rounded-[24px] border border-blue-100 bg-blue-50 p-6 md:grid-cols-[1.13fr_0.87fr] md:gap-10 md:rounded-[28px] lg:p-10">
              <div className="md:col-start-2 md:row-start-1">
                <p className="eyebrow !tracking-[0.14em] !text-blue-800">After they reply</p>
                <h3 id="cold-email-follow-up" className={heading + ' mt-4'}>
                  They say yes. We send a <em className={accent}>free demo</em>{' '}
                  <strong className={'block font-bold ' + accent}>automatically.</strong>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-700">When someone says yes, the workflow can automatically build a free demo and send it in the same email thread. If review is needed, it goes out after approval. They can try the demo and book a call with your team.</p>
                <details className="faq-disclosure group mt-3">
                  <summary className={disclosure + ' w-fit pr-2 text-sm !text-blue-800'}>
                    What about other replies?
                    <ChevronDown aria-hidden="true" size={16} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-1 text-sm leading-relaxed text-slate-700">A decline stops campaign follow-ups. An opt-out stops further outreach to that contact. Unclear replies go to review.</p>
                </details>
              </div>
              <ColdEmailScene followUp />
            </article>
          </div>
          <p className="mt-5 text-center text-sm text-muted">Illustrative email and demo. Business names are fictional.</p>
        </section>

        <section aria-labelledby="cold-email-results" className={'shell max-w-6xl ' + sectionGap}>
          <div className="rounded-[24px] bg-gradient-to-br from-heading via-[#172d50] to-[#243f69] p-6 text-white sm:rounded-[28px] sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
              <h2 id="cold-email-results" className={heading + ' text-white'}>What could a campaign bring in?</h2>
              <p className="rounded-full border border-blue-200/35 px-3 py-1 text-sm font-medium text-blue-100">Illustrative campaign</p>
            </div>
            <ol className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0">
              {campaignResults.map(([number, label], index) => (
                <li key={label} className={'min-w-0 pr-2 ' + (index ? 'lg:border-l lg:border-white/20 lg:pl-5' : '')}>
                  <p className="font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">{number}</p>
                  <p className="mt-1 text-sm leading-snug text-blue-100">{label}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-6">
              <p className="font-display text-display-md font-bold tabular-nums text-blue-200">{exampleRevenue}</p>
              <div>
                <p className="font-semibold">Example revenue</p>
                <p className="mt-1 text-sm leading-relaxed text-blue-100">One {exampleRevenue} deal, before campaign and delivery costs.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="cold-email-tracking" className={'shell grid max-w-6xl items-center gap-7 md:grid-cols-2 md:gap-12 ' + sectionGap}>
          <div>
            <h2 id="cold-email-tracking" className={heading}>What do we <em className={accent}>track?</em></h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">We report how many people we reached, who showed interest, and how many calls were booked. When you share which deals closed, we can connect the campaign to revenue.</p>
          </div>
          <div id="campaign-reply-rate" className="rounded-[24px] border border-indigo-100 bg-gradient-to-br from-indigo-100 via-blue-50 to-indigo-50 px-5 py-8 text-center sm:rounded-[28px] sm:py-10">
            <h3 className="text-lg font-semibold">Reply rate</h3>
            <p className={'mt-1 inline-block font-display text-[clamp(3.5rem,8vw,6rem)] font-bold leading-none tracking-[-0.05em] ' + gradient}>6%</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">60 replies from 1,000 people reached.<br />Illustrative campaign example.</p>
          </div>
        </section>

        <section id="campaign-call" aria-labelledby="cold-email-booking" className={'shell relative isolate max-w-4xl scroll-mt-28 pb-3 text-center md:scroll-mt-32 ' + sectionGap}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_72%)]" />
          <h2 id="cold-email-booking" className={heading + ' mx-auto max-w-[21ch]'}>Let’s talk about who you want to <em className={accent}>reach.</em></h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">Bring one offer and the kind of business you want to sell to. We’ll talk through who to contact, what to say, and what a good first campaign would look like.</p>
          <div className="mt-7">
            <MagneticButton onClick={openCalendly} size="compact">
              {CTA.primary} <ArrowRight aria-hidden="true" size={16} />
            </MagneticButton>
          </div>
        </section>

        <FaqSection title="Cold Email FAQs" questions={questions} className="!pb-10 !pt-16 sm:!pt-20 md:!pb-14 md:!pt-24 [&_summary]:text-heading" />
      </main>

      <footer className="relative isolate overflow-hidden bg-canvas">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-accent/20 via-accent/5 to-transparent" />
        <BrandWordmark className="mt-6 md:mt-10" />
      </footer>
    </>
  );
}
