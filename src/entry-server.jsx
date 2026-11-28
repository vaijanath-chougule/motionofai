/**
 * Build-time SSR entry. The prerender script (scripts/prerender.mjs)
 * imports this file via the Vite-built dist-ssr/entry-server.js and
 * calls `render(path)` for each public route, then writes the
 * `renderToString` output into the per-route `dist/<path>/index.html`.
 *
 * Why this exists: Wenilo is a client-rendered React SPA. Every route
 * serves the same thin `dist/index.html` shell, so a text-based HTML
 * extractor (and AI knowledge bases that don't wait for full JS
 * execution) sees an empty body. This entry renders the real route
 * content into the HTML at build time, so the initial response carries
 * the same business text a hydrated visitor sees. Hydration on the
 * client replaces this tree with the real React app, identical to
 * what visitors get today.
 *
 * Why createMemoryRouter + layout route: react-router-dom v7 ships
 * its own `react-router/dom` build that `<Link>` and `useLocation`
 * read from via internal context. The v7 SSR path is
 * `createMemoryRouter` + `RouterProvider`, but context only exists
 * inside the router's tree. `ScrollToTop` and `Navbar` call
 * `useLocation`, so they must be a layout route's children of
 * `<Outlet />`, not siblings of `<RouterProvider>`.
 *
 * Keep this file in lock-step with src/routes/AppRoutes.jsx — the
 * `routes` array below mirrors the live route table. If a new page is
 * added to the SPA, add it here and to scripts/prerender.mjs.
 */
import { createMemoryRouter, RouterProvider, Outlet } from 'react-router-dom';
import { SmoothScrollProvider } from './contexts/SmoothScrollContext';
import { CursorProvider } from './contexts/CursorContext';
import { TransitionProvider } from './contexts/TransitionContext';
import { CalendlyProvider } from './contexts/CalendlyContext';
import Navbar from './components/navigation/Navbar';
import ScrollToTop from './components/common/ScrollToTop';
import Home from './pages/Home';
import WebsitesPage from './pages/WebsitesPage';
import VoiceAgentPage from './pages/VoiceAgentPage';
import AIAutomationPage from './pages/AIAutomationPage';
import AIVideoProductionPage from './pages/AIVideoProductionPage';
import ColdEmailPage from './pages/ColdEmailPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Outlet />
    </>
  );
}

const ROUTES = [
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/3d-websites', element: <WebsitesPage /> },
      { path: '/voice-agents', element: <VoiceAgentPage /> },
      { path: '/ai-automation', element: <AIAutomationPage /> },
      { path: '/ai-video-production', element: <AIVideoProductionPage /> },
      { path: '/cold-email', element: <ColdEmailPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

function AppShell({ children }) {
  return (
    <SmoothScrollProvider>
      <CursorProvider>
        <TransitionProvider>
          <CalendlyProvider>
            {children}
          </CalendlyProvider>
        </TransitionProvider>
      </CursorProvider>
    </SmoothScrollProvider>
  );
}

export function render(path) {
  const router = createMemoryRouter(ROUTES, { initialEntries: [path] });
  return (
    <AppShell>
      <RouterProvider router={router} />
    </AppShell>
  );
}
