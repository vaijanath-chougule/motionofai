import { useState } from 'react';
import { Play } from 'lucide-react';

export const WENILO_EXPLAINER_VIDEO_ID = 'hrsXU92liko';

export default function YouTubeExplainer({ title, videoId = WENILO_EXPLAINER_VIDEO_ID, thumbnail }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="min-w-0">
      <div className="relative aspect-video min-h-[200px] overflow-hidden rounded-[24px] bg-heading sm:rounded-[28px]">
        {playing ? (
          <iframe
            ref={(frame) => { frame?.focus(); }}
            className="absolute inset-0 h-full w-full"
            title={title}
            src={'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&playsinline=1'}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            aria-label={'Play ' + title}
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 grid w-full place-items-center focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent"
          >
            <img src={thumbnail || 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg'} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-lg group-hover:bg-heading sm:h-16 sm:w-16">
              <Play aria-hidden="true" size={24} fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <a
        href={'https://www.youtube.com/watch?v=' + videoId}
        target="_blank"
        rel="noopener"
        className="mt-2 inline-flex min-h-11 items-center rounded text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Watch on YouTube
      </a>
    </div>
  );
}
