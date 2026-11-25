import FaqSection from '../components/automation/FaqSection';
import { VIDEO_FAQS } from '../data/serviceFaqs';
import AIVideoProduction from '../components/sections/AIVideoProduction';
import AIVideoCTA from '../components/sections/AIVideoCTA';

/**
 * /ai-video-production — dedicated page for the AI Video Production
 * portfolio. Reached from the ServiceShowcase "AI Video Production"
 * card and the nav link. Navbar is global (App shell); this page just
 * hosts the cinematic two-column section as its own route rather than
 * rendering it inline below the home cards.
 *
 * The portfolio gallery is followed by the final CTA — a cinematic,
 * near-black closing scene with a live Calendly booking widget.
 */
export default function AIVideoProductionPage() {
  // Per-page metadata — see Home.jsx for rationale.
  const head = (
    <>
      <title>AI Video Production — wenilo</title>
      <meta
        name="description"
        content="100% AI-generated cinematic commercials, product ads, wedding invitation films and brand stories. AI Video Production by wenilo: cinema-grade video at the speed of AI, crafted to move audiences and move metrics."
      />
      <link rel="canonical" href="https://wenilo.com/ai-video-production" />
      <meta property="og:url" content="https://wenilo.com/ai-video-production" />
      <meta property="og:title" content="AI Video Production — wenilo" />
      <meta
        property="og:description"
        content="100% AI-generated cinematic commercials, product ads and brand stories. Cinema-grade video at the speed of AI."
      />
      <meta name="twitter:title" content="AI Video Production — wenilo" />
      <meta
        name="twitter:description"
        content="100% AI-generated cinematic video. Cinema-grade at the speed of AI."
      />
    </>
  );

  return (
    <main className="relative">
      {head}
      <AIVideoProduction />
      <FaqSection title="Video Production FAQs" questions={VIDEO_FAQS} />
      <AIVideoCTA />
    </main>
  );
}
