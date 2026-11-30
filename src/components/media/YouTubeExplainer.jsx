import { useState } from 'react';
import { FaYoutube } from 'react-icons/fa';
import { explainerPoster } from './explainerPoster';

const WENILO_EXPLAINER_VIDEO_ID = 'hrsXU92liko';

export default function YouTubeExplainer({ title, videoId = WENILO_EXPLAINER_VIDEO_ID, thumbnail, sizes }) {
  const [playing, setPlaying] = useState(false);
  const useWeniloPoster = !thumbnail && videoId === WENILO_EXPLAINER_VIDEO_ID;
  const poster = useWeniloPoster
    ? explainerPoster
    : { src: thumbnail || 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg' };

  return (
    <div className={'relative aspect-video w-full overflow-hidden rounded-[20px] bg-heading sm:rounded-[28px]' + (playing ? ' min-h-[200px]' : '')}>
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
          <img
            {...poster}
            sizes={useWeniloPoster ? sizes : undefined}
            alt=""
            loading="lazy"
            decoding="async"
            className={'absolute inset-0 h-full w-full ' + (useWeniloPoster ? 'object-contain' : 'object-cover')}
          />
          <span aria-hidden="true" className="relative isolate grid place-items-center drop-shadow-lg motion-safe:transition-transform motion-safe:group-hover:scale-110">
            <span className="absolute inset-[28%] -z-10 rounded-sm bg-white" />
            <FaYoutube className="h-auto w-16 text-[#ff0033] sm:w-20" />
          </span>
        </button>
      )}
    </div>
  );
}
