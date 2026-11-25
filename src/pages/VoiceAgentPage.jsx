import { forwardRef, useRef } from 'react';
import { VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger, Flip, EASE } from '../animations/gsap';
import { useIsomorphicLayoutEffect } from '../hooks/useIsomorphicLayoutEffect';
import { useTransition } from '../contexts/TransitionContext';
import { useSmoothScroll } from '../contexts/SmoothScrollContext';
import { useCursor } from '../contexts/CursorContext';
import SpherePlaceholder from '../components/voice/SpherePlaceholder';
import MagneticButton from '../components/common/MagneticButton';
import { useCalendly } from '../contexts/CalendlyContext';
import { prefersReducedMotion } from '../utils/device';
import { CTA } from '../utils/constants';
import JourneySteps from '../components/common/JourneySteps';
import FaqSection from '../components/automation/FaqSection';
import { CALL_JOURNEY } from '../data/enquiryJourneys';
import { VOICE_FAQS } from '../data/serviceFaqs';

/**
 * /voice-agents — four scenes share a persistent sphere and phone finale.
 *
 * The living sphere is ONE persistent object anchored to the viewport
 * (sticky stage). Its position changes from the hero to the demo, benefits and the
 * phone. Scroll is used purely to ACTIVATE a scene; each move eases with a
 * settle-and-hold at the edge (power3.inOut, then it rests until the next
 * scene triggers) so it "arrives" like an Apple product animation rather
 * than bouncing off a wall. Content does not slide up from below — it
 * fades into its final position when its scene becomes active.
 *
 * Untouched: the sphere itself, its breathing loop, the GSAP Flip entrance
 * from the home page, and the phone-finale mechanism. Only the journey's
 * timing/positions and the content layout are authored here.
 */

// Sphere resting positions per scene (x offset from centre + scale of the
// mover). Two sets: desktop flanks the copy left/right; mobile keeps the
// sphere centred behind the stacked, glass content so nothing overflows.
const DESKTOP_POS = [
  { x: '24vw', y: '6vh', scale: 0.92 }, // 0 hero      — right
  { x: '26vw', y: '0vh', scale: 0.66 }, // 1 live demo — right
  { x: '-28vw', y: '0vh', scale: 0.66 }, // 2 why      — left
  { x: '0vw', y: '0vh', scale: 0.3 }, // 3 book        — centre → phone
];
// Mobile: no room to flank the copy left/right, so the sphere lifts into
// the UPPER area (y offset) as a subtle backdrop while content stacks below
// it — legible, no overlap. It drops back to centre for the phone finale.
const MOBILE_POS = [
  { x: '0vw', y: '-24vh', scale: 0.64 }, // 0 hero
  { x: '0vw', y: '-32vh', scale: 0.34 }, // 1 live demo
  { x: '0vw', y: '-32vh', scale: 0.34 }, // 2 why
  { x: '0vw', y: '0vh', scale: 0.32 }, // 3 book — centre → phone (a touch larger)
];

export default function VoiceAgentPage() {
  const scene = useRef(null);
  const stage = useRef(null);
  const mover = useRef(null);
  const sphere = useRef(null);
  const finale = useRef(null);
  const phone = useRef(null);
  const screenGlow = useRef(null);
  const screenUI = useRef(null);
  const { consumeFlipState } = useTransition();
  const { lenis, start } = useSmoothScroll();
  const { openCalendly } = useCalendly();
  const { setCursor, resetCursor } = useCursor();

  useIsomorphicLayoutEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const reduce = prefersReducedMotion();

      // ---- Entrance (unchanged) ----
      const flipState = consumeFlipState();
      if (flipState && !reduce) {
        Flip.from(flipState, {
          targets: sphere.current,
          duration: 1.15,
          ease: EASE.premiumInOut,
          absolute: true,
          onComplete: () => start(),
        });
      } else {
        start();
        gsap.from(sphere.current, {
          scale: 0.6,
          autoAlpha: 0,
          duration: reduce ? 0 : 1.1,
          ease: EASE.premium,
        });
      }

      // ---- Content materialises in place (fade only, no slide) ----
      // Each scene's [data-reveal] elements fade to opacity 1 when the
      // scene becomes active. No y-translate → nothing scrolls in from an
      // edge. Opacity-only also leaves transforms free for card hovers.
      const panels = gsap.utils.toArray('[data-va-panel]');
      panels.forEach((panel) => {
        const items = panel.querySelectorAll('[data-reveal]');
        if (!items.length) return;
        if (reduce) {
          gsap.set(items, { autoAlpha: 1 });
          return;
        }
        gsap.fromTo(
          items,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.8,
            ease: EASE.soft,
            stagger: 0.06,
            scrollTrigger: { trigger: panel, start: 'top 62%', once: true },
          },
        );
      });

      const faq = scene.current.querySelector('#faq');
      const setStageOpacity = gsap.quickSetter(stage.current, 'opacity');
      const syncStageOpacity = () => {
        const viewport = stage.current.clientHeight;
        const { top, bottom } = faq.getBoundingClientRect();
        const beforeFaq = gsap.utils.clamp(0, 1, (top / viewport - 0.82) / 0.18);
        const afterFaq = gsap.utils.clamp(0, 1, (0.38 - bottom / viewport) / 0.38);
        const opacity = Math.max(beforeFaq, afterFaq);
        setStageOpacity(reduce ? Math.round(opacity) : opacity);
      };
      // Fade the sticky artwork before the FAQ surface crosses it, then reveal the finale.
      ScrollTrigger.create({
        trigger: faq,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: syncStageOpacity,
        onRefresh: syncStageOpacity,
      });

      // Finale surface starts hidden below the fold (set before the reduced-
      // motion guard so it is never left parked in the centre).
      gsap.set(phone.current, { yPercent: 140 });
      gsap.set(screenGlow.current, { opacity: 0 });
      gsap.set(screenUI.current, { opacity: 0, y: 14 });

      if (reduce) {
        gsap.set(mover.current, { x: '0vw', y: '0vh', scale: 0.6 });
        return;
      }

      // Gentle continuous glow shift so it feels alive, not static.
      // Desktop only: animating `filter` forces the browser to re-composite
      // the blurred sphere subtree every frame, which janks scroll on phones
      // — and a saturate 1 → 1.15 pulse is imperceptible on a small screen.
      // Dropping it on mobile keeps the sphere journey smooth.
      if (window.matchMedia('(min-width: 768px)').matches) {
        gsap.to(sphere.current, {
          filter: 'saturate(1.15)',
          repeat: -1,
          yoyo: true,
          duration: 4,
          ease: 'sine.inOut',
        });
      }

      // ---- The sphere's scene-to-scene journey ----
      // Per-scene triggers (not a linear scrub): when a scene activates the
      // sphere eases to that scene's position and then RESTS there until the
      // next scene triggers — the deliberate "arrive and settle" hold.
      // will-change is a promise to the compositor, not a speed switch: every
      // promoted element keeps a live texture for as long as the hint stands.
      // The sphere and the phone are big, soft-shadowed, blurred subtrees, so
      // holding three of those resident for the whole page costs real GPU
      // memory on a phone — and memory pressure is what turns a smooth scrub
      // into a stuttering one. So on mobile we promote only for the moments
      // something is actually moving, then hand the memory back. Desktop keeps
      // the permanent hint it has always had.
      const promote = (el, value = 'transform') => {
        if (el) el.style.willChange = value;
      };
      const release = (el) => {
        if (el) el.style.willChange = 'auto';
      };

      const setupJourney = (POS, mobile) => {
        gsap.set(mover.current, POS[0]);

        // Start from released on mobile; the JSX hint is the desktop default.
        // The phone keeps its existing layer for the whole finale.
        if (mobile) {
          release(mover.current);
          release(sphere.current);
        }

        let sceneTween;
        let finaleTrigger;
        const moveTo = (i) => {
          // A scroll jump can skip the finale’s active range entirely.
          if (finaleTrigger && finaleTrigger.scroll() >= finaleTrigger.start) return;
          sceneTween?.kill();
          sceneTween = gsap.to(mover.current, {
            ...POS[i],
            duration: 1.15,
            ease: 'power3.inOut',
            onStart: mobile ? () => promote(mover.current) : undefined,
            onComplete: mobile ? () => release(mover.current) : undefined,
          });
        };

        const lastIndex = panels.length - 1;
        panels.slice(0, lastIndex).forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => moveTo(i),
            onEnterBack: () => moveTo(i),
          });
        });

        // Phone finale — the WHOLE finale (sphere centring + phone rising +
        // screen waking) is scrubbed by scroll on ONE timeline, so the sphere
        // reaches the centre of the phone at the exact same scroll position the
        // phone finishes rising. Because that endpoint is 'top top' (the last
        // section fills the viewport = end of page), the animation completes
        // precisely as scrolling ends — no leftover scroll, and the sphere is
        // never left centred while the phone is still on its way up.
        const finaleTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: finale.current,
            start: 'top 60%',
            end: 'top top',
            scrub: 1,
            onEnter: () => sceneTween?.kill(),
            onEnterBack: () => sceneTween?.kill(),
            onToggle: ({ isActive }) => {
              if (!mobile) return;
              if (isActive) promote(mover.current);
              else release(mover.current);
            },
          },
        });
        finaleTrigger = finaleTimeline.scrollTrigger;
        finaleTimeline
          .fromTo(mover.current, POS[lastIndex - 1], {
            ...POS[lastIndex], ease: 'none', duration: 1, immediateRender: false,
          }, 0)
          .to(phone.current, { yPercent: 0, ease: 'power2.out', duration: 1 }, 0)
          .to(screenGlow.current, { opacity: 1, duration: 0.4 }, 0.6)
          .to(screenUI.current, { opacity: 1, y: 0, duration: 0.4 }, 0.75);
      };

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => setupJourney(DESKTOP_POS, false));
      mm.add('(max-width: 767px)', () => setupJourney(MOBILE_POS, true));
    }, scene);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  // Per-page metadata — see Home.jsx for rationale.
  const head = (
    <>
      <title>AI Voice Agents — wenilo</title>
      <meta
        name="description"
        content="Wenilo builds AI voice agents for incoming calls. See how an agent can answer approved questions, capture caller details and hand enquiries to your team."
      />
      <link rel="canonical" href="https://wenilo.com/voice-agents" />
      <meta property="og:url" content="https://wenilo.com/voice-agents" />
      <meta property="og:title" content="AI Voice Agents — wenilo" />
      <meta
        property="og:description"
        content="AI voice agents that answer calls, qualify leads and book appointments 24/7. Multilingual, human-like, CRM-integrated."
      />
      <meta name="twitter:title" content="AI Voice Agents — wenilo" />
      <meta
        name="twitter:description"
        content="AI voice agents that answer calls, qualify leads and book appointments 24/7."
      />
    </>
  );

  return (
    <main className="relative">
      {head}
      <section
        ref={scene}
        className="relative"
        onToggleCapture={() => ScrollTrigger.refresh(true)}
        onTransitionEndCapture={(event) => {
          if (event.propertyName === 'block-size') ScrollTrigger.refresh(true);
        }}
      >
        {/* Persistent stage: phone (behind) + sphere (on top), pinned. */}
        <div ref={stage} data-voice-stage className="pointer-events-none sticky top-0 h-[100svh] overflow-hidden">
          {/* Phone — desktop only; mobile gets a static copy inside the finale content */}
          <div className="absolute inset-0 hidden items-center justify-center md:flex">
            <Phone ref={phone} glowRef={screenGlow} uiRef={screenUI} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              ref={mover}
              className="gpu relative z-10"
              style={{ width: 'min(72vw, 600px)', willChange: 'transform' }}
            >
              <SpherePlaceholder ref={sphere} breathe className="w-full" />
            </div>
          </div>
        </div>

        {/* Scenes activate over the pinned stage. */}
        <div className="relative z-10 -mt-[100svh]">
          {/* ===== 1 · HERO — sphere right ===== */}
          <Scene side="left" width="md:max-w-[48%]" vAlign="end">
            {/* AI VOICE AGENTS pill badge — matches AI Video Production badge style */}
            <div data-reveal className="mb-3 opacity-0 sm:mb-6">
              <span
                className="inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
                style={{
                  background: 'linear-gradient(135deg, rgba(239,246,255,1) 0%, rgba(245,243,255,0.9) 100%)',
                  borderColor: 'rgba(147,197,253,0.7)',
                  color: '#4f46e5',
                  boxShadow: '0 2px 12px -4px rgba(79,70,229,0.18)',
                }}
              >
                AI Voice Agents
              </span>
            </div>

            {/* Headline — "Customers" gets a premium blue→violet gradient */}
            <h1 data-reveal className="text-display-md font-semibold opacity-0 md:text-display-lg">
              Get More{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 40%, #7c3aed 80%, #22d3ee 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                Customers
              </span>
            </h1>

            <p
              data-reveal
              className="mt-2 max-w-xl text-base font-medium leading-snug text-ink opacity-0 sm:mt-5 sm:text-2xl md:text-3xl"
            >
              With our AI voice agent that never sleeps.
            </p>
            <p data-reveal className="mt-2 max-w-xl text-sm leading-relaxed text-muted opacity-0 sm:mt-5 sm:text-lg">
              It answers calls, qualifies leads, books appointments and follows up automatically —
              24 hours a day.
            </p>
            <div data-reveal className="mt-4 flex flex-col gap-2.5 opacity-0 sm:mt-9 sm:flex-row sm:gap-4">
              <MagneticButton
                variant="primary"
                strength={0.5}
                className="w-full sm:w-auto"
                onClick={openCalendly}
              >
                {CTA.primary}
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                strength={0.5}
                className="w-full sm:w-auto"
                href="#live-demo"
              >
                Watch Live Demo
              </MagneticButton>
            </div>

            {/* Benefit pills — colourful capsules matching the lower-section badge system */}
            <div data-reveal className="mt-4 flex flex-wrap gap-2 opacity-0 sm:mt-9 sm:gap-2.5">
              {[
                { label: '24/7 Available',           bg: 'rgba(239,246,255,1)',  border: 'rgba(147,197,253,0.8)', color: '#2563eb' },
                { label: 'Human-like Conversations', bg: 'rgba(245,243,255,1)',  border: 'rgba(196,181,253,0.8)', color: '#7c3aed' },
                { label: 'Multilingual',              bg: 'rgba(240,249,255,1)',  border: 'rgba(125,211,252,0.8)', color: '#0284c7' },
                { label: 'CRM Integrated',            bg: 'rgba(243,240,255,1)',  border: 'rgba(167,139,250,0.8)', color: '#6d28d9' },
              ].map(({ label, bg, border, color }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{ background: bg, borderColor: border, color }}
                >
                  <Check className="h-3 w-3 shrink-0" style={{ color }} />
                  {label}
                </span>
              ))}
            </div>
          </Scene>

          {/* ===== 2 · LIVE DEMO — sphere right ===== */}
          <Scene id="live-demo" side="left" width="md:max-w-[54%]">
            <p data-reveal className="eyebrow mb-3 opacity-0">
              Hear It In Action
            </p>
            <h2 data-reveal className="text-display-sm font-semibold opacity-0">
              Real AI{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 55%, #22d3ee 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                Conversations.
              </span>
            </h2>
            <div className="mt-6 rounded-[24px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-3.5 sm:p-5">
              <h3 className="text-xl font-semibold">Follow an inbound call</h3>
              <p className="mb-3 mt-1 text-sm text-muted">Illustrative call journey</p>
              <JourneySteps steps={CALL_JOURNEY} label="Call journey steps" />
            </div>
            <p className="mt-8 text-sm font-semibold text-muted">Example conversation transcripts</p>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              {CONVERSATIONS.map((c, i) => (
                <ConversationCard key={c.name} item={c} colorIndex={i} />
              ))}
            </div>
          </Scene>

          {/* ===== 3 · WHY CHOOSE — sphere left ===== */}
          <Scene side="right" width="md:max-w-[48%]">
            <h2 data-reveal className="text-display-sm font-semibold opacity-0">
              Why Choose{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 60%, #22d3ee 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                wenilo Voice Agent
              </span>
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {BENEFITS.map((b, i) => {
                const themes = [
                  { bg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', border: 'rgba(147,197,253,0.6)', iconBg: 'rgba(219,234,254,1)', iconColor: '#2563eb' },
                  { bg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)', border: 'rgba(196,181,253,0.6)', iconBg: 'rgba(237,233,254,1)', iconColor: '#7c3aed' },
                  { bg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: 'rgba(125,211,252,0.6)', iconBg: 'rgba(224,242,254,1)', iconColor: '#0284c7' },
                  { bg: 'linear-gradient(135deg, #f3f0ff 0%, #e8e3ff 100%)', border: 'rgba(167,139,250,0.6)', iconBg: 'rgba(232,227,255,1)', iconColor: '#6d28d9' },
                ];
                const t = themes[i % 4];
                return (
                  <div
                    key={b.title}
                    data-reveal
                    className="group rounded-[24px] p-6 opacity-0 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02]"
                    style={{
                      background: t.bg,
                      border: `1px solid ${t.border}`,
                      boxShadow: '0 4px 24px -8px rgba(37,99,235,0.10)',
                    }}
                  >
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                      style={{ background: t.iconBg, color: t.iconColor }}
                    >
                      <b.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-medium">{b.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{b.copy}</p>
                  </div>
                );
              })}
            </div>
          </Scene>

          <FaqSection title="AI Voice Agents FAQs" questions={VOICE_FAQS} className="md:!py-14" />

          {/* ===== 4 · BOOK A DISCOVERY CALL — sphere into phone ===== */}
          <section id="book" ref={finale} data-va-panel className="relative min-h-[100svh]">
            {/* Mobile: natural scroll height; desktop: fixed viewport */}
            <div className="flex items-center md:h-[100svh]">
              <div className="shell w-full">
                {/*
                  LAYOUT STRATEGY
                  ─ Mobile  (<md): stacked column — left copy → USP cards → static phone
                  ─ Desktop (≥md): three-column row — left | phone (centre, GSAP) | right
                */}
                <div className="flex flex-col gap-8 py-20 text-center sm:gap-10 sm:py-24 md:min-h-0 md:flex-row md:items-center md:justify-between md:gap-0 md:py-0 md:text-left">

                  {/* ── LEFT COLUMN ── */}
                  <div data-reveal className="relative flex flex-col items-center gap-5 opacity-0 md:max-w-[290px] md:items-start lg:max-w-sm">

                    {/* ambient glow */}
                    <div
                      className="pointer-events-none absolute -left-8 -top-8 h-56 w-56 rounded-full blur-3xl"
                      style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.13) 0%, transparent 70%)' }}
                    />

                    {/* eyebrow chip — larger */}
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-500">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
                      </span>
                      Always On
                    </span>

                    {/* heading — bigger at every breakpoint */}
                    <h2
                      className="relative font-semibold"
                      style={{
                        fontSize: 'clamp(2.35rem, 5.8vw, 3.85rem)',
                        lineHeight: 1.05,
                        letterSpacing: '-0.03em',
                      }}
                    >
                      Grow While{' '}
                      <span
                        style={{
                          backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 55%, #7c3aed 100%)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                        }}
                      >
                        You Sleep
                      </span>
                    </h2>

                    {/* description — bigger text, same accent bar */}
                    <div className="relative pl-4">
                      <span
                        className="absolute left-0 top-0 h-full w-[3px] rounded-full"
                        style={{ background: 'linear-gradient(180deg, #3b82f6 0%, #7c3aed 100%)' }}
                      />
                      <p className="text-lg leading-relaxed text-muted sm:text-xl">
                        An AI that answers calls, books appointments and follows up — automatically. 24/7.
                      </p>
                    </div>

                    {/* feature pills — bigger padding + text */}
                    <div className="flex flex-wrap justify-center gap-2.5 md:justify-start">
                      {[
                        { label: '24/7 Active', color: 'blue' },
                        { label: 'Auto Follow-up', color: 'violet' },
                        { label: 'Books Appointments', color: 'blue' },
                      ].map(({ label, color }) => (
                        <span
                          key={label}
                          className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                            color === 'blue'
                              ? 'bg-blue-50 text-blue-600 border border-blue-100'
                              : 'bg-violet-50 text-violet-600 border border-violet-100'
                          }`}
                        >
                          {label}
                        </span>
                      ))}
                    </div>

                    <MagneticButton
                      onClick={openCalendly}
                      variant="primary"
                      size="compact"
                      strength={0.5}
                      className="mt-1 w-auto"
                    >
                      {CTA.primary}
                    </MagneticButton>

                    {/* Cross-link — the chatbot and workflow side of AI
                        Automation is the natural next question for a
                        visitor considering a voice agent. One quiet line. */}
                    <p className="mt-4 text-sm text-muted">
                      Want the same assistant on your website and in your follow-ups?{' '}
                      <Link
                        to="/ai-automation"
                        onMouseEnter={() => setCursor('hover')}
                        onMouseLeave={resetCursor}
                        className="font-medium text-accent underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2"
                      >
                        See AI Automation
                      </Link>
                    </p>
                  </div>

                  {/* ── CENTRE GAP — phone/sphere finale rises here (desktop only) ── */}
                  <div className="hidden shrink-0 md:block md:w-[34%]" />

                  {/* ── RIGHT COLUMN — voice feature ── */}
                  <div
                    data-reveal
                    className="flex w-full flex-col gap-3 opacity-0 sm:flex-row sm:gap-4 md:w-[30%] md:flex-col md:gap-4"
                  >
                    {/* Human voice feature */}
                    <div className="group relative flex-1 overflow-hidden rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_20px_60px_-20px_rgba(139,92,246,0.25)] sm:p-6 md:flex-none">
                      {/* subtle animated glow blob */}
                      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-violet-200/40 blur-2xl transition-all duration-700 group-hover:scale-150 group-hover:bg-violet-300/50" />
                      <div className="relative">
                        {/* animated waveform icon */}
                        <div className="mb-3 flex items-end gap-[3px]">
                          {[14, 22, 18, 28, 20, 16, 24, 12].map((h, i) => (
                            <span
                              key={i}
                              className="w-[3px] animate-breathe rounded-full bg-violet-400"
                              style={{
                                height: `${h}px`,
                                animationDelay: `${i * 0.15}s`,
                                animationDuration: '2.4s',
                              }}
                            />
                          ))}
                        </div>
                        <p
                          className="font-display font-semibold leading-tight"
                          style={{
                            fontSize: 'clamp(1.25rem, 2.5vw, 1.6rem)',
                            letterSpacing: '-0.025em',
                            backgroundImage: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent',
                          }}
                        >
                          Human-like voice
                        </p>
                        <p className="mt-2 text-sm leading-snug text-muted">
                          Sounds just like your team
                        </p>
                        <div className="mt-3 flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                          <span className="text-xs text-violet-500">Multilingual. Calm. Confident.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile phone animation removed */}

                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Scene shell — full-height, content pinned to one side (sphere takes  */
/* the other). Content fades in place via [data-reveal].                */
/* ------------------------------------------------------------------ */
function Scene({ id, side = 'left', width = 'md:max-w-[48%]', vAlign = 'center', children }) {
  // side === 'left'  → copy left,  sphere right
  // side === 'right' → copy right, sphere left
  const justify = side === 'left' ? 'md:justify-start' : 'md:justify-end';
  // On mobile the sphere sits above; vAlign="end" drops the copy into the
  // lower area so it never fights the sphere. Desktop stays centred.
  const valign = vAlign === 'end' ? 'items-end md:items-center' : 'items-center';
  // End-aligned (hero) sits lower on mobile: trim the bottom padding so the
  // stacked copy drops beneath the sphere instead of riding into it.
  const pad = vAlign === 'end' ? 'pt-32 pb-0 md:pt-36 md:pb-20' : 'py-20 md:py-24';
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      data-va-panel
      className={`relative flex min-h-[100svh] scroll-mt-20 ${valign} ${pad}`}
    >
      <div className="shell w-full">
        <div className={`flex ${justify}`}>
          <div className={`w-full ${width}`}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Conversation cards preserve the supplied example transcripts.       */
/* ------------------------------------------------------------------ */
// Colour themes per card index — blue, violet, sky, indigo
const CARD_THEMES = [
  { bg: 'linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)', border: 'rgba(147,197,253,0.65)', tagBg: 'rgba(219,234,254,1)', tagColor: '#1d4ed8', scoreDot: '#3b82f6' },
  { bg: 'linear-gradient(135deg,#f5f3ff 0%,#ede9fe 100%)', border: 'rgba(196,181,253,0.65)', tagBg: 'rgba(237,233,254,1)', tagColor: '#6d28d9', scoreDot: '#7c3aed' },
  { bg: 'linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%)', border: 'rgba(125,211,252,0.65)', tagBg: 'rgba(224,242,254,1)', tagColor: '#0369a1', scoreDot: '#0284c7' },
  { bg: 'linear-gradient(135deg,#f3f0ff 0%,#e8e3ff 100%)', border: 'rgba(167,139,250,0.65)', tagBg: 'rgba(232,227,255,1)', tagColor: '#5b21b6', scoreDot: '#6d28d9' },
];

function ConversationCard({ item, colorIndex = 0 }) {
  const t = CARD_THEMES[colorIndex % CARD_THEMES.length];

  return (
    <div
      data-reveal
      className="flex flex-col rounded-[24px] p-6 opacity-0 transition-all duration-300 hover:-translate-y-1.5"
      style={{
        background: t.bg,
        border: `1px solid ${t.border}`,
        boxShadow: '0 4px 24px -8px rgba(37,99,235,0.10)',
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide"
          style={{ background: t.tagBg, color: t.tagColor }}
        >
          {item.tag}
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wide text-muted">
          {item.status}
        </span>
      </div>

      <h3 className="mt-4 text-base font-semibold">{item.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.summary}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <VolumeX aria-hidden="true" size={16} /> Audio unavailable
        </span>
        <span className="flex items-center gap-1.5 text-xs">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.scoreDot }} />
          Lead Score {item.score}
        </span>
      </div>

      <details className="group mt-3">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden" style={{ color: t.tagColor }}>
          View Transcript
          <IconChevron className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <p className="mt-1 border-t pt-3 text-base leading-relaxed text-muted" style={{ borderColor: t.border }}>
          {item.transcript}
        </p>
      </details>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Premium phone — finale surface (unchanged mechanism).                */
/* ------------------------------------------------------------------ */
const Phone = forwardRef(function Phone({ glowRef, uiRef }, ref) {
  return (
    <div
      ref={ref}
      className="gpu relative aspect-[9/19] h-[58vh] max-h-[620px] rounded-[2.6rem] bg-ink p-[10px] shadow-[0_50px_130px_-40px_rgba(17,17,17,0.5)] md:h-[68vh]"
      style={{ willChange: 'transform' }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.05rem] bg-white">
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 42%, rgba(37,99,235,0.14), rgba(255,255,255,0) 62%)',
          }}
        />
        <div className="absolute left-1/2 top-3 h-1.5 w-16 -translate-x-1/2 rounded-full bg-ink/70" />

        <div ref={uiRef} className="absolute inset-0">
          <div className="absolute left-1/2 top-10 flex -translate-x-1/2 flex-col items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="flex flex-col items-center text-[11px] font-semibold uppercase leading-tight tracking-eyebrow text-ink">
              <span>Get</span>
              <span>More</span>
              <span>Customers</span>
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-16 flex flex-col items-center gap-5">
            <div className="flex h-8 items-center gap-[3px]">
              {WAVE.map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] animate-breathe rounded-full bg-accent/80"
                  style={{ height: `${h}px`, animationDelay: `${i * 0.12}s`, animationDuration: '2.2s' }}
                />
              ))}
            </div>
            <p className="text-sm font-medium text-muted">wenilo</p>
          </div>
        </div>
      </div>
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Content data                                                        */
/* ------------------------------------------------------------------ */
const CONVERSATIONS = [
  {
    tag: 'Restaurant',
    status: 'Table Booked',
    name: 'Aarav — Table for Four',
    summary: 'Booked a Saturday dinner reservation and captured a birthday note for the kitchen.',
    score: 92,
    transcript:
      'AI: Thanks for calling! How many guests and what evening works for you? Caller: Four, this Saturday around 8. AI: Booked for 8pm Saturday — anything special? Caller: It’s my wife’s birthday. AI: Noted, we’ll have something ready. See you then!',
  },
  {
    tag: 'Real Estate',
    status: 'Qualified Lead',
    name: 'Priya — 3BHK Enquiry',
    summary: 'Qualified budget and preferred location, then scheduled a Sunday site visit.',
    score: 88,
    transcript:
      'Caller: I’m looking for a 3BHK in the north zone. AI: Great — what budget range should I keep in mind? Caller: Around 1.2 crore. AI: Perfect, we have three matches. Shall I book a site visit this Sunday? Caller: Yes, morning works. AI: Done — you’ll get a confirmation on WhatsApp.',
  },
  {
    tag: 'Healthcare',
    status: 'Appointment Set',
    name: 'Rahul — Dental Consult',
    summary: 'Confirmed symptoms, offered open slots and booked a Tuesday appointment.',
    score: 90,
    transcript:
      'Caller: I’ve had tooth pain for two days. AI: I’m sorry to hear that — would tomorrow or Tuesday suit you? Caller: Tuesday afternoon. AI: Booked for 3pm Tuesday with Dr. Mehta. A reminder will be sent an hour before.',
  },
  {
    tag: 'Photography',
    status: 'Hot Lead',
    name: 'Sneha — December Wedding',
    summary: 'Captured date, venue and package interest, then routed instantly to the owner.',
    score: 95,
    transcript:
      'Caller: We’re getting married in December and need a photographer. AI: Congratulations! Do you have a date and venue? Caller: 14th, at Lakeside Gardens. AI: Lovely — I’ll connect you with our lead photographer now to discuss packages.',
  },
];

const BENEFITS = [
  {
    icon: IconTrend,
    title: 'Increase Conversions',
    copy: 'Every call answered in one ring and every lead followed up — no opportunity slips away.',
  },
  {
    icon: IconMoon,
    title: 'Works While You Sleep',
    copy: 'Your AI employee runs 24/7, capturing customers at 2am as easily as 2pm.',
  },
  {
    icon: IconHeadset,
    title: 'Reduce Staff Workload',
    copy: 'Repetitive calls, bookings and FAQs handled automatically, freeing your team for real work.',
  },
  {
    icon: IconScale,
    title: 'Scale Without Hiring',
    copy: 'Handle hundreds of simultaneous conversations without adding a single headcount.',
  },
];

const WAVE = [10, 18, 26, 14, 22, 30, 16, 24, 12, 20, 28, 14];

/* ------------------------------------------------------------------ */
/* Line icons — 1.5 stroke, currentColor.                              */
/* ------------------------------------------------------------------ */
function Svg({ children, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
function Check({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 12.5l4 4 10-10" />
    </Svg>
  );
}
function IconChevron({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  );
}
function IconTrend({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 15l5-5 3 3 6-6M15 4h5v5" />
    </Svg>
  );
}
function IconMoon({ className }) {
  return (
    <Svg className={className}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </Svg>
  );
}
function IconHeadset({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 13v-1a7 7 0 0 1 14 0v1" />
      <rect x="3.5" y="13" width="3.5" height="6" rx="1.5" />
      <rect x="17" y="13" width="3.5" height="6" rx="1.5" />
      <path d="M19 19a4 4 0 0 1-4 4h-2" />
    </Svg>
  );
}
function IconScale({ className }) {
  return (
    <Svg className={className}>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </Svg>
  );
}
