"use client";

import { useCallback, useEffect, useState } from "react";
import type { ComponentPropsWithoutRef, Ref } from "react";
import Image from "next/image";
import type { ProjectScreenshot } from "@/data/projects";

type ScreenshotGalleryProps = {
  screenshots: ProjectScreenshot[];
  containerClassName: string;
  thumbClassName: string;
  thumbRounded: string;
  sizes: string;
  containerRef?: Ref<HTMLDivElement>;
  containerProps?: ComponentPropsWithoutRef<"div">;
};

export function ScreenshotGallery({
  screenshots,
  containerClassName,
  thumbClassName,
  thumbRounded,
  sizes,
  containerRef,
  containerProps,
}: ScreenshotGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i - 1 + screenshots.length) % screenshots.length));
  }, [screenshots.length]);
  const showNext = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % screenshots.length));
  }, [screenshots.length]);

  useEffect(() => {
    if (openIndex === null) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [openIndex, close, showPrev, showNext]);

  const active = openIndex !== null ? screenshots[openIndex] : null;

  return (
    <>
      <div className={containerClassName} ref={containerRef} {...containerProps}>
        {screenshots.map((shot, index) =>
          shot.src ? (
            <button
              key={shot.caption}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`View larger screenshot: ${shot.caption}`}
              className={`relative shrink-0 overflow-hidden border border-border bg-surface transition-transform duration-200 ease-out hover:z-10 hover:scale-110 focus-visible:z-10 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-platform ${thumbRounded} ${thumbClassName}`}
            >
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                className="object-cover object-top"
                sizes={sizes}
              />
            </button>
          ) : (
            <div
              key={shot.caption}
              className={`flex shrink-0 items-center justify-center border border-dashed border-border bg-surface px-3 text-center text-xs leading-snug text-muted ${thumbRounded} ${thumbClassName}`}
            >
              {shot.caption}
            </div>
          ),
        )}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md sm:p-8"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close preview"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous screenshot"
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 5L8 12L15 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next screenshot"
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 5L16 12L9 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}

          <div
            className="flex max-h-[85vh] w-full max-w-4xl flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-panel bg-surface shadow-2xl">
              <Image
                src={active.src as string}
                alt={active.caption}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </div>
            <p className="text-center text-sm text-white/90">{active.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
