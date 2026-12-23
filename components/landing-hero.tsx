"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { jost } from "@/lib/fonts";

type HeroSlide =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; alt: string };

const heroSlides: HeroSlide[] = [
  {
    type: "video",
    src: "/video/hero_main.mp4",
    alt: "MYTRAS fashion film featuring embroidered silk sarees",
  },
  {
    type: "video",
    src: "/video/hero_main2.mp4",
    alt: "MYTRAS fashion film featuring custom occasionwear",
  },
  {
    type: "video",
    src: "/video/hero_main3.mp4",
    alt: "MYTRAS fashion film featuring boutique styling",
  },
  {
    type: "image",
    src: "/gallery/img1 (5).png",
    alt: "Model wearing a red silk saree and embroidered blouse",
  },
  {
    type: "image",
    src: "/gallery/hero (1).png",
    alt: "A designer filming a model in a gold and magenta silk saree",
  },
  {
    type: "image",
    src: "/gallery/hero (2).png",
    alt: "Model wearing a gold and magenta silk saree beside a film camera",
  },
  {
    type: "image",
    src: "/gallery/hero (4).png",
    alt: "Four models showcasing embroidered sarees and occasion blouses",
  },
  {
    type: "image",
    src: "/gallery/hero (5).png",
    alt: "Models in pastel and jewel-toned embroidered occasionwear",
  },
  {
    type: "image",
    src: "/gallery/hero (6).png",
    alt: "Model wearing a rich burgundy and gold saree",
  },
];

const heroTaglines = [
  { lines: ["Made to be", "uniquely yours."], highlights: ["uniquely", "yours"] },
  { lines: ["Stitched to fit.", "Styled to stand out."], highlights: ["fit", "stand out"] },
  { lines: ["Your story,", "stitched in silk."], highlights: ["story", "silk"] },
  { lines: ["Crafted around you.", "Cut for no one else."], highlights: ["you", "no one else"] },
  { lines: ["Every thread,", "tailored to you."], highlights: ["thread", "you"] },
  { lines: ["Where your measurements", "meet your mood."], highlights: ["measurements", "mood"] },
  { lines: ["Dressed in details", "only you would choose."], highlights: ["details", "choose"] },
  { lines: ["Fit for the way", "you celebrate."], highlights: ["Fit", "celebrate"] },
  { lines: ["Not off the rack.", "Made for your moment."], highlights: ["off the rack", "moment"] },
  { lines: ["From your idea", "to your perfect fit."], highlights: ["idea", "perfect fit"] },
  { lines: ["Elegance, stitched", "one fitting at a time."], highlights: ["Elegance", "fitting"] },
] as const;

function renderTaglineLine(text: string, highlights: readonly string[], startAt: number) {
  const whiteCharacters = new Set<number>();

  for (const phrase of highlights) {
    const phraseStart = text.indexOf(phrase);
    if (phraseStart === -1) continue;

    for (let index = phraseStart; index < phraseStart + phrase.length; index += 1) {
      whiteCharacters.add(index);
    }
  }

  return Array.from(text).map((character, index) => (
    <span
      className={`landing-hero-character${whiteCharacters.has(index) ? " is-accent" : ""}`}
      key={index}
      style={{ animationDelay: `${(startAt + index) * 40}ms` }}
    >
      {character}
    </span>
  ));
}

export function LandingHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTagline, setActiveTagline] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (heroSlides[activeSlide].type === "video") return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveSlide((current) => (current + 1) % heroSlides.length);
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveTagline((current) => (current + 1) % heroTaglines.length);
      }
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  function showNextSlide() {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }

  const { lines: [firstLine, secondLine], highlights } = heroTaglines[activeTagline];

  return (
    <section
      aria-label="MYTRAS fashion campaign"
      className={`landing-hero relative isolate min-h-[100svh] overflow-hidden ${jost.variable}`}
      id="home-hero"
    >
      {heroSlides.map((slide, index) => {
        const isActive = index === activeSlide;
        const className = `landing-hero-image ${isActive ? "is-active" : ""}`;

        if (slide.type === "video") {
          if (!isActive) return null;

          return (
            <video
              aria-label={slide.alt}
              autoPlay
              className={`landing-hero-video ${className}`}
              key={slide.src}
              muted
              onEnded={showNextSlide}
              onError={() => {
                console.error("Unable to load the MYTRAS hero film.");
                showNextSlide();
              }}
              playsInline
              preload="none"
            >
              <source src={slide.src} type="video/mp4" />
            </video>
          );
        }

        return (
          <Image
            alt={isActive ? slide.alt : ""}
            aria-hidden={!isActive}
            className={className}
            fetchPriority={isActive ? "high" : "auto"}
            fill
            key={slide.src}
            loading={isActive ? "eager" : "lazy"}
            quality={75}
            sizes="100vw"
            src={slide.src}
          />
        );
      })}
      <div aria-hidden="true" className="landing-hero-overlay" />

      <div className="landing-hero-content">
        <p className="landing-hero-eyebrow">Made to measure <span>·</span> Coimbatore</p>
        <h1
          aria-label={`${firstLine} ${secondLine}`}
          aria-live="off"
          className="landing-hero-title"
          key={activeTagline}
        >
          <span aria-hidden="true">
            {renderTaglineLine(firstLine, highlights, 0)}
          </span>
          <span aria-hidden="true" className="landing-hero-title-accent">
            {renderTaglineLine(secondLine, highlights, firstLine.length + 2)}
          </span>
        </h1>
        <p className="landing-hero-description">
          <span className="landing-hero-description-line">
            Welcome to MYTRAS Design Studio. We believe great style starts with the little details. Our commitment to 
          </span>{" "}
          <span className="landing-hero-description-line">
            quality is brought to life every day through collections for Woman, Teen, Child and Home.
          </span>
        </p>
        <div className="landing-hero-actions">
          <Link className="landing-hero-secondary" href="/collections">
            Shop now <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>

    </section>
  );
}
