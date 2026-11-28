import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, CalendarDays, ClipboardList, Mail, RotateCcw } from 'lucide-react';

const tile = 'flex items-center gap-2.5 rounded-xl border border-white bg-white/90 px-3 py-2.5 text-sm text-heading shadow-sm';

function Connector({ green = false }) {
  return (
    <ArrowDown
      aria-hidden="true"
      data-scene-beat="connector"
      size={18}
      className={'mb-1 ml-4 mt-1.5 origin-top ' + (green ? 'text-emerald-700' : 'text-blue-700')}
    />
  );
}

function Preparation() {
  return (
    <>
      <div data-scene-beat className={tile + ' w-fit'}>
        <ClipboardList aria-hidden="true" size={18} className="shrink-0 text-blue-700" />
        <div>
          <p className="font-semibold">Juniper Dental</p>
          <p className="text-slate-700">Offers evening appointments.</p>
        </div>
      </div>
      <Connector />
      <div data-scene-beat className="rounded-xl border border-blue-100 bg-white p-3 text-sm shadow-sm sm:p-4">
        <p className="flex items-center gap-2 font-semibold text-heading">
          <Mail aria-hidden="true" size={16} className="shrink-0 text-blue-700" />
          Email drafted automatically
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          Hi Sam, I saw you offer{' '}
          <span className="relative isolate inline-block px-0.5 font-semibold text-blue-900">
            <span aria-hidden="true" data-scene-beat="highlight" className="absolute inset-0 -z-10 origin-left rounded bg-blue-200" />
            evening appointments
          </span>. Can I show you an easier way for patients to request one?
        </p>
      </div>
    </>
  );
}

function FollowUp() {
  return (
    <>
      <div data-scene-beat className={tile + ' w-fit'}>
        <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">S</span>
        <div>
          <p className="font-semibold">Sam · Juniper Dental</p>
          <p className="text-slate-700">“Yes, send it over.”</p>
        </div>
      </div>
      <Connector green />
      <p data-scene-beat className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-900">
        <Mail aria-hidden="true" size={16} /> Here’s your free preview.
      </p>
      <div data-scene-beat className="rounded-xl border border-emerald-100 bg-white px-3 py-3 text-emerald-950 shadow-sm sm:px-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">Juniper Dental</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="max-w-[19ch] font-display text-xl font-semibold leading-tight">Evening visits, made easier.</p>
          <p className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2 py-1.5 text-sm font-medium">
            <CalendarDays aria-hidden="true" size={15} /> After 5 pm
          </p>
        </div>
      </div>
      <p data-scene-beat className="ml-auto mt-2.5 flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-900">
        Book a call <ArrowRight aria-hidden="true" size={13} />
      </p>
    </>
  );
}

function playScene(scene) {
  if (!scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  scene.querySelectorAll('[data-scene-beat]').forEach((element, index) => {
    if (typeof element.animate !== 'function') return;

    element.getAnimations().forEach((animation) => animation.cancel());
    const kind = element.dataset.sceneBeat;
    const from = kind === 'connector'
      ? { opacity: 0, transform: 'scaleY(0)' }
      : kind === 'highlight'
        ? { transform: 'scaleX(0)' }
        : { opacity: 0, transform: 'translateY(6px)' };

    element.animate([from, { opacity: 1, transform: 'none' }], {
      duration: kind === 'highlight' ? 330 : 260,
      delay: index * 165,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards',
    });
  });
}

export default function ColdEmailScene({ followUp = false }) {
  const sceneRef = useRef(null);
  const hasPlayed = useRef(false);
  const title = followUp ? 'Automated demo follow-up' : 'Automated email preparation';

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!hasPlayed.current) {
        hasPlayed.current = true;
        playScene(scene);
      }
    }, { threshold: 0.25 });

    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sceneRef}
      className={'min-w-0 self-stretch rounded-2xl border p-3.5 sm:p-5 ' +
        (followUp
          ? 'border-emerald-100 bg-emerald-50 bg-[radial-gradient(circle,rgba(4,120,87,0.10)_1px,transparent_1px)] md:col-start-1 md:row-start-1'
          : 'border-blue-100 bg-indigo-50 bg-[radial-gradient(circle,rgba(37,99,235,0.10)_1px,transparent_1px)]')}
      style={{ backgroundSize: '12px 12px' }}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2">
        <p className="text-sm font-semibold text-heading">{title}</p>
        <button
          type="button"
          aria-label={'Replay ' + title.toLowerCase()}
          onClick={() => {
            hasPlayed.current = true;
            playScene(sceneRef.current);
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-blue-800 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:hidden"
        >
          <RotateCcw aria-hidden="true" size={15} /> Replay
        </button>
      </div>
      {followUp ? <FollowUp /> : <Preparation />}
    </div>
  );
}
