import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface ReelFilm {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  poster: string;
}

export const STUDIO_REELS: ReelFilm[] = [
  {
    id: "about",
    label: "Film 05",
    title: "the Studio & Founder",
    caption: "A calm, one-to-one design and custom stitching studio in Saravanampatti—founded in 2025 around thoughtful fit and personal craft.",
    src: "/video/about_sudha_mam.mp4",
    poster: "/gallery/sudha_mam.png",
  },
  {
    id: "campaign-02",
    label: "Film 02",
    title: "Festive Poise",
    caption: "Custom blouses paired with heirloom silk borders.",
    src: "/video/hero_main2.mp4",
    poster: "/gallery/hero (2).png",
  },
  {
    id: "campaign-03",
    label: "Film 03",
    title: "Evening Drape",
    caption: "Fluid lehengas, gowns, and carefully balanced hems.",
    src: "/video/hero_main3.mp4",
    poster: "/gallery/hero (3).png",
  },
  {
    id: "workroom-04",
    label: "Film 04",
    title: "At the Worktable",
    caption: "Precision machine stitching and hand finishing in Saravanampatti.",
    src: "/video/stitch.mp4",
    poster: "/video/stitch-poster.jpg",
  },
  {
    id: "about",
    label: "Film 05",
    title: "the Studio & Founder",
    caption: "A calm, one-to-one design and custom stitching studio in Saravanampatti—founded in 2025 around thoughtful fit and personal craft.",
    src: "/video/about_sudha_mam.mp4",
    poster: "/images/sudha_mam.png",
  },
];

interface CampaignReelPlayerProps {
  reels?: ReelFilm[];
  initialIndex?: number;
  heading?: string;
  eyebrow?: string;
}

export function CampaignReelPlayer({
  reels = STUDIO_REELS,
  initialIndex = 0,
  heading = "In Motion",
  eyebrow = "Studio & Campaign Films",
}: CampaignReelPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const active = reels[activeIndex] ?? reels[0];

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [activeIndex, isPlaying, isMuted]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-medium tracking-[0.14em] text-[#D4B27E]">
            {eyebrow}
          </p>
          <h2 className="font-editorial mt-2 text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.02] text-white">
            {heading}
          </h2>
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0"
          role="tablist"
          aria-label="Choose studio film"
        >
          {reels.map((reel, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={reel.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(true);
                }}
                className={`min-h-[38px] border-b px-3 text-[12px] font-medium tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                  selected
                    ? "border-[#D4B27E] text-[#D4B27E]"
                    : "border-transparent text-[#B8AEA2] hover:text-white"
                }`}
              >
                {reel.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="relative aspect-[16/9] overflow-hidden bg-black lg:col-span-8">
          <video
            key={active.src}
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            poster={active.poster}
            className="h-full w-full object-cover"
          >
            <source src={active.src} type="video/mp4" />
          </video>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent"
          />

          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause film" : "Play film"}
              className="inline-flex h-10 w-10 items-center justify-center bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#2F4838]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? "Unmute film" : "Mute film"}
              className="inline-flex h-10 w-10 items-center justify-center bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#2F4838]"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div>
            <p className="text-[12px] tabular-nums tracking-[0.1em] text-[#D4B27E]">
              {active.label}
            </p>
            <h3 className="font-editorial mt-2 text-4xl font-normal leading-tight text-white">
              {active.title}
            </h3>
            <p className="mt-3 text-[14px] leading-[1.75] text-[#CFC7BC]">
              {active.caption}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
            {reels.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(true);
                }}
                className={`group relative aspect-[16/10] overflow-hidden bg-[#1D1917] text-left transition-opacity ${
                  idx === activeIndex ? "ring-1 ring-[#D4B27E]" : "opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={reel.poster}
                  alt={reel.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2.5 py-1.5 text-[11px] font-medium text-white">
                  {reel.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
