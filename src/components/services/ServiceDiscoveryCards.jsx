import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Search, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { explainerPoster } from '../media/explainerPoster';
import { CARD_SHELL } from './cardStyles';

const exampleSequence = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const exampleStep = {
  rest: { opacity: 0.75, y: 5 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function OutreachPreview() {
  return (
    <div className="flex flex-1 items-center justify-center gap-5 border-t border-blue-100 bg-gradient-to-br from-blue-50 to-[#e3edff] px-5 py-3 sm:px-6 xl:py-4">
      <img
        {...explainerPoster}
        sizes="(min-width: 768px) 300px, (min-width: 360px) 288px, calc(100vw - 90px)"
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-video w-full max-w-72 rounded-xl object-cover shadow-md ring-1 ring-blue-950/10"
      />
      <div className="hidden max-w-[10rem] rounded-xl bg-white/85 px-3.5 py-3 text-blue-900 shadow-sm ring-1 ring-blue-950/5 xl:block">
        <p className="flex items-center gap-1.5 text-xs font-semibold">
          <Mail aria-hidden="true" className="shrink-0" size={14} /> Sample reply
        </p>
        <p className="mt-2 text-sm font-medium">“Yes, send it over.”</p>
      </div>
    </div>
  );
}

function AnswerPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : 'rest'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.35 }}
      variants={exampleSequence}
      className="relative isolate flex flex-1 items-center justify-center border-t border-indigo-100 bg-gradient-to-br from-[#f6f2ff] to-[#e9e7ff] px-4 py-3 sm:px-6 xl:py-4"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle,#7666c425_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="w-full max-w-[25rem] overflow-hidden rounded-xl border border-indigo-200 bg-white shadow-md">
        <motion.div variants={exampleStep} className="flex items-center gap-2 border-b border-indigo-100 bg-indigo-50/60 px-3 py-2.5 text-xs font-semibold text-heading sm:px-4 sm:text-[0.8125rem]">
          <Search aria-hidden="true" size={15} className="shrink-0 text-indigo-700" />
          Best AEO service provider?
        </motion.div>
        <motion.div variants={exampleStep} className="px-3 py-2.5 sm:px-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-800">
            <Sparkles aria-hidden="true" className="shrink-0" size={14} /> Illustrative ChatGPT answer
          </p>
          <ol className="mt-2" role="list">
            <li className="flex items-center gap-2 text-sm font-semibold text-heading">
              <span className="text-xs tabular-nums text-indigo-800">1.</span>
              <img src="/favicon.svg" alt="" width={23} height={23} className="rounded-md ring-1 ring-indigo-100" />
              Wenilo
            </li>
          </ol>
          <p className="mt-1.5 text-xs leading-relaxed text-heading sm:text-[0.8125rem]">
            Helps businesses make their services easier to find in AI answers.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function DiscoveryCard({ id, label, title, summary, action, to, icon: Icon, iconStyle, children }) {
  return (
    <article
      aria-labelledby={id}
      className={CARD_SHELL + ' min-w-0 border-surface-border !bg-surface !p-0 motion-reduce:transition-none motion-reduce:hover:transform-none'}
    >
      <Link
        to={to}
        aria-label={action}
        className="reveal flex min-w-0 flex-1 flex-col rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent motion-reduce:transform-none"
      >
        <div className="px-5 pb-4 pt-5 sm:px-6 sm:pt-6 xl:px-7">
          <p className="eyebrow mb-3" aria-hidden="true">{label}</p>
          <div className="flex items-start justify-between gap-3">
            <h3 id={id} className="text-[clamp(1.375rem,2.4vw,2.125rem)] font-semibold leading-tight tracking-tight">{title}</h3>
            <span className={'grid h-9 w-9 shrink-0 place-items-center rounded-xl ' + iconStyle}>
              <Icon aria-hidden="true" size={19} />
            </span>
          </div>
          <p className="mt-1.5 max-w-[46ch] text-sm leading-relaxed text-muted xl:text-base">{summary}</p>
          <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-800 group-hover:border-blue-300 group-hover:bg-blue-100">
            {action} <ArrowUpRight aria-hidden="true" size={15} />
          </span>
        </div>

        {children}
      </Link>
    </article>
  );
}

export default function ServiceDiscoveryCards() {
  return (
    <>
      <DiscoveryCard
        id="home-cold-email-title"
        label="05 — Cold Email"
        title="Cold Email"
        summary="Start sales conversations with researched, personalized emails and timely follow-ups."
        action="Explore Cold Email"
        to="/cold-email"
        icon={Mail}
        iconStyle="bg-blue-100 text-blue-800"
      >
        <OutreachPreview />
      </DiscoveryCard>

      <DiscoveryCard
        id="home-aeo-title"
        label="06 — AEO"
        title="Answer (AI) Engine Optimization"
        summary="Help customers find your business in AI answers from tools like ChatGPT."
        action="Ask about AEO"
        to="/contact"
        icon={Search}
        iconStyle="bg-indigo-100 text-indigo-800"
      >
        <AnswerPreview />
      </DiscoveryCard>
    </>
  );
}
