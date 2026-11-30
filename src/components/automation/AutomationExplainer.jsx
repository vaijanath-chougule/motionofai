import YouTubeExplainer from '../media/YouTubeExplainer';

function getYouTubeVideoId(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;

    const [, path, pathId] = url.pathname.split('/');
    let id;
    if (url.hostname === 'youtu.be') {
      id = path;
    } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(url.hostname)) {
      if (path === 'watch') id = url.searchParams.get('v');
      if (['embed', 'shorts', 'live'].includes(path)) id = pathId;
    }

    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

const videoId = getYouTubeVideoId(import.meta.env.VITE_AUTOMATION_YOUTUBE_URL) || undefined;
const thumbnail = videoId ? import.meta.env.VITE_AUTOMATION_YOUTUBE_THUMBNAIL_URL : undefined;

export default function AutomationExplainer() {
  return (
    <section id="explainer" aria-labelledby="automation-explainer-title" className="shell scroll-mt-28 pb-16 md:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[54rem] text-center">
        <h2 id="automation-explainer-title" className="text-display-sm font-bold">
          How AI Automation <em className="text-accent">works</em>
        </h2>
        <div className="mt-6 sm:mt-8">
          <YouTubeExplainer title="How AI Automation works at Wenilo" videoId={videoId} thumbnail={thumbnail} sizes="(min-width: 944px) 864px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)" />
        </div>
      </div>
    </section>
  );
}
