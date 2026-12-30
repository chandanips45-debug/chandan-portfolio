import React, { useEffect, useState } from 'react';
import { BarChart3, Play } from 'lucide-react';
import { extractYouTubeId, getYouTubeThumbnailUrl } from '../utils/youtube';

interface MediaThumbProps {
  title: string;
  youtubeUrl?: string;
  coverImage?: string;
  className?: string;
  showPlayBadge?: boolean;
  priority?: boolean;
}

export const MediaThumb: React.FC<MediaThumbProps> = ({
  title,
  youtubeUrl,
  coverImage,
  className = 'aspect-[16/9] w-full',
  showPlayBadge = true,
  priority = false,
}) => {
  const videoId = extractYouTubeId(youtubeUrl);
  const [fallbackStep, setFallbackStep] = useState(0);

  const candidates: string[] = [];
  if (videoId) {
    candidates.push(getYouTubeThumbnailUrl(videoId, 'maxresdefault'));
    candidates.push(getYouTubeThumbnailUrl(videoId, 'hqdefault'));
    candidates.push(getYouTubeThumbnailUrl(videoId, 'mqdefault'));
  }
  if (coverImage) {
    candidates.push(coverImage);
  }

  useEffect(() => {
    setFallbackStep(0);
  }, [youtubeUrl, coverImage]);

  const activeSrc = candidates[fallbackStep];

  return (
    <div
      className={`relative overflow-hidden bg-[#EAEAE4] ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={title}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onLoad={(e) => {
            // YouTube returns a 120x90 grey placeholder when maxresdefault does not exist
            const img = e.currentTarget;
            if (videoId && fallbackStep === 0 && img.naturalWidth <= 120) {
              setFallbackStep(1);
            }
          }}
          onError={() => {
            setFallbackStep((prev) => prev + 1);
          }}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFEFEB] via-[#E8E8E2] to-[#DFE3EC] px-6 text-center">
          <BarChart3 className="mb-3 h-7 w-7 text-[#5C5B55]" strokeWidth={1.5} aria-hidden="true" />
          <p className="max-w-xs font-editorial text-lg leading-snug text-[#141413] line-clamp-2">
            {title}
          </p>
        </div>
      )}

      {videoId && showPlayBadge && (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white/95 text-[#141413] shadow-lg transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-[#141413]" aria-hidden="true" />
            </span>
          </div>
          <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[11px] font-medium tracking-wide text-white drop-shadow">
            YouTube Walkthrough
          </span>
        </>
      )}
    </div>
  );
};
