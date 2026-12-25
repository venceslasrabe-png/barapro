import type { RefObject } from 'react';
import { Play } from 'lucide-react';
import { ASSETS, VIDEO_CHAPTERS, formatTime } from '../data/barapro';

interface VideoSectionProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  onJumpToTime: (seconds: number) => void;
}

export function VideoSection({ videoRef, onJumpToTime }: VideoSectionProps) {
  return (
    <section
      id="video"
      className="border-t border-[var(--line)] bg-[var(--surface-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-tight text-[var(--ink)]">
            Qui peut voir quoi ? Jugez vous-même.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            2 minutes pour parcourir les 16 rubriques, les 11 rôles et la
            séparation stricte entre la caisse, la comptabilité et le stock.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_10px_36px_rgba(17,17,16,0.05)] dark:shadow-none">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={ASSETS.videoPoster}
            className="block aspect-video w-full bg-white dark:bg-[#1d1b19]"
          >
            <source src={ASSETS.videoSrc} type="video/mp4" />
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        </div>

        {/* Interactive chapter jump controls */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-medium text-[var(--muted)]">
            Aller à un chapitre :
          </p>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {VIDEO_CHAPTERS.map((chapter) => (
              <button
                key={chapter.time}
                type="button"
                onClick={() => onJumpToTime(chapter.time)}
                className="inline-flex min-w-0 items-center justify-between gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)] sm:justify-start sm:whitespace-nowrap sm:px-3 sm:py-1.5"
              >
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Play className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{chapter.label}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--muted)]">
                  {formatTime(chapter.time)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
