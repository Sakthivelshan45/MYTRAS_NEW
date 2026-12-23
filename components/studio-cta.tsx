import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { studio } from "@/data/studio";

export function StudioCta() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-labelledby="studio-cta-heading"
      className="font-manrope relative isolate flex min-h-[580px] flex-col justify-between overflow-hidden bg-[#15201A] text-[#F8F5EF] sm:min-h-[640px]"
      id="book-cta"
    >
      {/* Full-Bleed Campaign Video Background */}
      <video
        ref={videoRef}
        src="/video/hero_main3.mp4"
        poster="/gallery/hero (5).png"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      {/* Balanced dark forest cinema veil so photography stays luminous while text stays crystal clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#111914]/65 via-[#15201A]/52 to-[#0E1511]/88"
      />

      {/* Subtle Top Bar with Play/Pause */}
      <div className="section-wrap flex w-full items-center justify-between pt-8 sm:pt-10">
        <p className="text-[0.64rem] font-medium uppercase tracking-[0.26em] text-[#E4C796]/90">
          Est. {studio.established} · Coimbatore
        </p>
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={isPlaying ? "Pause background film" : "Play background film"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F5EF]/30 bg-black/25 text-[#F8F5EF] backdrop-blur-sm transition-colors hover:border-[#D4B27E] hover:text-[#D4B27E]"
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} className="translate-x-[1px]" />}
        </button>
      </div>

      {/* Centered Dignified Invitation */}
      <div className="section-wrap w-full py-16 text-center sm:py-20">
        <div aria-hidden="true" className="mx-auto flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#D4B27E]/65" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#D4B27E]" />
          <span className="h-px w-12 bg-[#D4B27E]/65" />
        </div>

        <p className="mt-6 text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#E4C796]">
          Private Consultations
        </p>

        <h2
          id="studio-cta-heading"
          className="font-marcellus mx-auto mt-4 max-w-3xl text-[clamp(2.5rem,5.4vw,4.6rem)] font-normal leading-[1.08] tracking-[0.02em] text-[#FBF8F3]"
        >
          Tailored With Patience,
          <br />
          Crafted Around You
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-[0.95rem] font-light leading-[1.82] text-[#E6E0D5]">
          Bring your saree, fabric, or a quiet idea to our Saravanampatti workroom. Designer
          Sudha welcomes every client one-to-one.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book-appointment"
            className="inline-flex min-h-[52px] items-center gap-3 bg-[#FBF8F3] px-9 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#181E1A] transition-colors hover:bg-[#D4B27E]"
          >
            <span>Book an Appointment</span>
            <ArrowRight aria-hidden="true" size={14} />
          </Link>

          <a
            href={`${studio.whatsapp}?text=${encodeURIComponent(
              "Hello MYTRAS, I would like to schedule a private consultation with Sudha."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] items-center gap-2 border border-[#D4B27E]/65 bg-black/15 px-9 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] backdrop-blur-[2px] transition-colors hover:border-[#FBF8F3] hover:bg-[#FBF8F3]/10"
          >
            <span>WhatsApp Studio</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>

      {/* Delicate Bottom Studio Ledger */}
      <div className="border-t border-[#F8F5EF]/15 bg-[#0D1410]/45 backdrop-blur-[2px]">
        <div className="section-wrap grid gap-4 py-6 text-center text-[0.76rem] text-[#DCD6CB] sm:grid-cols-3 sm:divide-x sm:divide-[#F8F5EF]/15">
          <div className="sm:px-4">
            <span className="font-medium text-[#E4C796]">Mon – Sat</span> · 10:00 am – 8:30 pm
          </div>
          <div className="sm:px-4">
            Next to KCT · <span className="font-medium text-[#FBF8F3]">Saravanampatti</span>
          </div>
          <div className="sm:px-4">
            Free parking · <span className="font-medium text-[#FBF8F3]">Cash &amp; UPI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
