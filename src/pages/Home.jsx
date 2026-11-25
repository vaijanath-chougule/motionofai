import { useEffect, useRef } from 'react';
import Hero from '../components/hero/Hero';
import ServiceShowcase from '../components/services/ServiceShowcase';
import Work from '../components/sections/Work';
import FinalCTA from '../components/sections/FinalCTA';

/**
 * The story, top to bottom. Hero is eager (it's the LCP). The three
 * service sections are now composed into one ServiceShowcase of premium
 * cards; each media surface lazy-mounts its own device-appropriate video
 * via IntersectionObserver. The genuinely heavy route (/voice-agents +
 * future Three.js) is what we code-split at the router.
 */
export default function Home() {
  const main = useRef(null);

  // Per-page metadata — React 19 hoists these into <head> on mount, so
  // crawlers that execute JS see the right title/description/canonical and
  // shared-link previews (Slack, WhatsApp, etc.) render correctly. Default
  // values in index.html cover crawlers that arrive before hydration.
  const head = (
    <>
      <title>wenilo — Get More Customers</title>
      <meta
        name="description"
        content="wenilo builds premium 3D websites, AI voice agents and AI video production, engineered to get you more customers. Three ways to grow: immersive 3D, 24/7 voice, cinematic AI video."
      />
      <link rel="canonical" href="https://wenilo.com/" />
      <meta property="og:url" content="https://wenilo.com/" />
      <meta property="og:title" content="wenilo — Get More Customers" />
      <meta
        property="og:description"
        content="Three ways to get more customers: premium 3D websites, AI voice agents, AI video production."
      />
      <meta name="twitter:title" content="wenilo — Get More Customers" />
      <meta
        name="twitter:description"
        content="Three ways to get more customers: premium 3D websites, AI voice agents, AI video production."
      />
    </>
  );

  // Warm the code-split /voice-agents chunk while the browser is idle, so
  // opening the Voice card navigates instantly instead of waiting on a
  // cold fetch. Purely a prefetch — no behaviour or UI change.
  useEffect(() => {
    const prefetch = () => {
      import('./VoiceAgentPage');
      import('./AIAutomationPage');
    };
    const ric = window.requestIdleCallback;
    const id = ric ? ric(prefetch, { timeout: 2500 }) : setTimeout(prefetch, 1500);
    return () => (ric ? window.cancelIdleCallback?.(id) : clearTimeout(id));
  }, []);

  return (
    <main ref={main} className="relative">
      {head}
      <Hero />
      <ServiceShowcase />
      <Work />
      <FinalCTA />
    </main>
  );
}
