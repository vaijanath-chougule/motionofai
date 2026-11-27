import { useState } from 'react';
import { Film, Play } from 'lucide-react';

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

const videoId = getYouTubeVideoId(import.meta.env.VITE_AUTOMATION_YOUTUBE_URL);
const thumbnail = videoId && (
  import.meta.env.VITE_AUTOMATION_YOUTUBE_THUMBNAIL_URL || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
);

export const showAutomationExplainer = Boolean(videoId) || import.meta.env.DEV;

export default function AutomationExplainer() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="explainer" aria-labelledby="automation-explainer-title" className="shell scroll-mt-28 pb-16 md:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[54rem] text-center">
        <h2 id="automation-explainer-title" className="text-display-sm font-bold">
          How AI Automation <em className="text-accent">works</em>
        </h2>
        {/* YouTube requires a player viewport at least 200px high. */}
        <div className={`relative mt-6 aspect-video overflow-hidden rounded-[24px] bg-surface ring-1 ring-inset ring-surface-border sm:mt-8 sm:rounded-[32px] ${videoId ? 'min-h-[200px]' : ''}`}>
          {playing ? (
            <iframe
              ref={(frame) => { frame?.focus(); }}
              className="absolute inset-0 h-full w-full"
              title="How AI Automation works at Wenilo"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : videoId ? (
            <button
              type="button"
              aria-label="Play How AI Automation works"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 grid w-full place-items-center bg-heading focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent"
            >
              <img src={thumbnail} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <span className="relative grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-lg group-hover:bg-heading sm:h-16 sm:w-16">
                <Play aria-hidden="true" size={24} fill="currentColor" />
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-blue-50/40 px-5">
              <Film aria-hidden="true" className="text-accent" size={24} />
              <p className="text-sm font-medium text-muted">Video placeholder for local review</p>
            </div>
          )}
        </div>
        {videoId && (
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-flex min-h-11 items-center rounded text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Watch on YouTube
          </a>
        )}
      </div>
    </section>
  );
}
