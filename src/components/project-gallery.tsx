"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useState,
} from "react";

import type { ProjectScreenshot } from "@/data/projects";

type ProjectGalleryProps = {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
};

export default function ProjectGallery({
  screenshots,
  projectTitle,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  const totalSlides = screenshots.length;

  const goToNext = useCallback(() => {
    setActiveIndex((current) =>
      current === totalSlides - 1 ? 0 : current + 1
    );
  }, [totalSlides]);

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? totalSlides - 1 : current - 1
    );
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (totalSlides <= 1 || !isPlaying || isHovered) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) =>
        current === totalSlides - 1 ? 0 : current + 1
      );
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPlaying, isHovered, totalSlides]);

  if (totalSlides === 0) {
    return null;
  }

  const activeScreenshot = screenshots[activeIndex];
  const imageFailed = failedImages.includes(activeScreenshot.src);

  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="portfolio-container">
        {/* Gallery heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Project Showcase</p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Inside the project
              <span className="text-violet-400">.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-500">
              A closer look at the interface and key areas of{" "}
              {projectTitle}.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs tabular-nums text-zinc-500">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(totalSlides).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              aria-label={
                isPlaying ? "Pause slideshow" : "Play slideshow"
              }
              title={isPlaying ? "Pause slideshow" : "Play slideshow"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              {isPlaying ? (
                <Pause size={15} />
              ) : (
                <Play size={15} />
              )}
            </button>
          </div>
        </div>

        {/* Main gallery */}
        <div
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111113]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsHovered(false);
            }
          }}
        >
          {/* Browser-like top bar */}
          <div className="flex h-11 items-center justify-between border-b border-white/[0.07] bg-[#18181b] px-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
              {projectTitle} / Preview
            </span>

            <span className="w-10" />
          </div>

          {/* Screenshot */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d0f] sm:aspect-[16/9]">
            {!imageFailed ? (
              <Image
                key={activeScreenshot.src}
                src={activeScreenshot.src}
                alt={activeScreenshot.alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-contain transition-opacity duration-500"
                onError={() => {
                  setFailedImages((current) =>
                    current.includes(activeScreenshot.src)
                      ? current
                      : [...current, activeScreenshot.src]
                  );
                }}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <p className="text-sm font-medium text-zinc-300">
                  Screenshot not found
                </p>
                <p className="mt-2 max-w-md text-xs leading-6 text-zinc-500">
                  Add the image at:
                  <span className="mt-2 block break-all text-violet-300">
                    public{activeScreenshot.src}
                  </span>
                </p>
              </div>
            )}

            {/* Previous / Next */}
            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous screenshot"
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-100 backdrop-blur-md transition-all hover:border-violet-400/60 hover:bg-violet-500/20 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                >
                  <ArrowLeft size={17} />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next screenshot"
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-100 backdrop-blur-md transition-all hover:border-violet-400/60 hover:bg-violet-500/20 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                >
                  <ArrowRight size={17} />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="flex flex-col justify-between gap-3 border-t border-white/[0.07] bg-[#151517] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-sm font-medium text-white">
                {activeScreenshot.caption}
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                {activeScreenshot.alt}
              </p>
            </div>

            <p className="text-xs tabular-nums text-zinc-500">
              Screenshot {activeIndex + 1} of {totalSlides}
            </p>
          </div>
        </div>

        {/* Slide indicators */}
        {totalSlides > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {screenshots.map((screenshot, index) => (
              <button
                key={screenshot.src}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to screenshot ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-9 bg-violet-400"
                    : "w-3 bg-white/20 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}