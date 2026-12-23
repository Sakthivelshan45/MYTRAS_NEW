"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function StudioFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackError, setPlaybackError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isNearViewport = false;
    let sourceLoaded = false;

    const syncPlayback = () => {
      if (!isNearViewport || preference.matches) {
        video.pause();
        if (preference.matches && sourceLoaded) {
          video.removeAttribute("src");
          video.load();
          sourceLoaded = false;
        }
        return;
      }

      if (!sourceLoaded) {
        video.src = "/video/stitch.mp4";
        video.load();
        sourceLoaded = true;
      }

      void video.play().then(() => setPlaybackError(false)).catch(() => setPlaybackError(true));
    };

    const observer = new IntersectionObserver(([entry]) => {
      isNearViewport = entry.isIntersecting;
      syncPlayback();
    }, { rootMargin: "160px" });

    observer.observe(video);
    preference.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().then(() => setPlaybackError(false)).catch(() => setPlaybackError(true));
    }
  }

  return (
    <div className="relative min-h-[320px] overflow-hidden bg-[#171412] sm:min-h-[460px]">
      <video
        ref={videoRef}
        aria-label="MYTRAS studio stitching film"
        className="absolute inset-0 h-full w-full object-cover"
        loop
        muted={isMuted}
        playsInline
        poster="/video/stitch-poster.jpg"
        preload="none"
        onError={() => setPlaybackError(true)}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/85">At the MYTRAS worktable</span>
        <button
          aria-label={isMuted ? "Turn studio film sound on" : "Mute studio film"}
          className="inline-flex size-11 items-center justify-center text-white transition-colors hover:text-[#E9DFD1]"
          onClick={toggleSound}
          type="button"
        >
          {isMuted ? <VolumeX aria-hidden="true" size={19} /> : <Volume2 aria-hidden="true" size={19} />}
        </button>
      </div>
      {playbackError && (
        <p aria-live="polite" className="absolute bottom-20 right-5 bg-black/55 px-3 py-2 text-xs text-white" role="status">
          The studio film is unavailable. Please try again.
        </p>
      )}
    </div>
  );
}
