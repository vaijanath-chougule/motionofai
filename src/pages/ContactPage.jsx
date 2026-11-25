import FinalCTA from '../components/sections/FinalCTA';

/**
 * /contact — the contact hero as its own destination. Reached from the nav
 * "Contact" link so a click lands directly on the full contact view rather
 * than scrolling to the closing band of the home page. Reuses the exact
 * FinalCTA section (heading · subtitle · premium contact row · button ·
 * service links) and centres it in the viewport for a clean, standalone
 * premium page.
 */
export default function ContactPage() {
  // Per-page metadata — see Home.jsx for rationale.
  const head = (
    <>
      <title>Contact — wenilo</title>
      <meta
        name="description"
        content="Talk to wenilo about a 3D website, AI voice agent, AI automation or AI video production project. Reach us by phone, WhatsApp, email, Instagram, LinkedIn, YouTube or X. Book a 30-minute strategy call."
      />
      <link rel="canonical" href="https://wenilo.com/contact" />
      <meta property="og:url" content="https://wenilo.com/contact" />
      <meta property="og:title" content="Contact — wenilo" />
      <meta
        property="og:description"
        content="Talk to wenilo about a 3D website, AI voice agent, AI automation or AI video project. Phone, WhatsApp, email and more."
      />
      <meta name="twitter:title" content="Contact — wenilo" />
      <meta
        name="twitter:description"
        content="Phone, WhatsApp, email and a 30-minute strategy call."
      />
    </>
  );

  return (
    <main className="relative flex min-h-[100svh] flex-col">
      {head}
      <FinalCTA />
    </main>
  );
}
