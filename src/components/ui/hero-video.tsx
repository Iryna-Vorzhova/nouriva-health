"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type HeroVideoProps = {
  /**
   * Video path in /public without the extension, e.g. "/videos/home-hero".
   * Both files must exist: .webm (VP9, smaller) and .mp4 (H.264, for Safari).
   * Make them with scripts/compress-video.mjs.
   */
  src: string;
  /** Still image: shown first (fast LCP) and when the video does not play. */
  poster: StaticImageData;
  /** Describes the video and the poster for screen readers. */
  alt: string;
  sizes: string;
  className?: string;
};

/**
 * "Video Hero" from Figma: muted looping video in black and white
 * (Figma uses a B&W "Saturation" overlay). The poster image loads with
 * priority and stays under the video until the video can play.
 * - prefers-reduced-motion: the video does not start on its own.
 * - The loop is longer than 5 s, so there is a pause / play button (WCAG 2.2.2).
 */
export function HeroVideo({ src, poster, alt, sizes, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    video.play().catch(() => {
      // Autoplay blocked (e.g. data saver): keep the poster, the user can press play.
    });
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }

  return (
    <div className={cn("relative overflow-hidden rounded-xs", className)}>
      <Image src={poster} alt={alt} priority sizes={sizes} fill className="object-cover" />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setReady(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className={cn(
          "absolute inset-0 size-full object-cover grayscale transition-opacity duration-500",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Zatrzymaj wideo" : "Odtwórz wideo"}
        className="absolute right-s bottom-s flex size-10 cursor-pointer items-center justify-center rounded-pill bg-bg-inverse/70 text-text-inverse transition-colors hover:bg-bg-brand"
      >
        {playing ? (
          <span aria-hidden="true" className="flex gap-[3px]">
            <span className="h-3.5 w-[3px] rounded-2xs bg-current" />
            <span className="h-3.5 w-[3px] rounded-2xs bg-current" />
          </span>
        ) : (
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" className="ml-0.5">
            <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
