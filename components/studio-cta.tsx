<<<<<<< HEAD
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { studio } from "@/data/studio";

export function StudioCta() {
  return (
    <section
      aria-labelledby="studio-cta-heading"
      className="font-manrope relative isolate flex min-h-[clamp(500px,74svh,700px)] flex-col justify-between overflow-hidden bg-[#111613] text-white sm:min-h-[clamp(560px,74svh,760px)]"
=======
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
>>>>>>> origin/main
      id="book-cta"
    >
      {/* Full-Bleed Campaign Video Background */}
      <video
<<<<<<< HEAD
        src="/video/hero_main.mp4"
=======
        ref={videoRef}
        src="/video/hero_main3.mp4"
>>>>>>> origin/main
        poster="/gallery/hero (5).png"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
<<<<<<< HEAD
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_44%] sm:object-[center_46%] lg:object-[center_48%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#111613]/35 via-[#111613]/12 to-[#111613]/55"
      />

      <div className="section-wrap flex w-full items-center justify-between pt-7 sm:pt-9">
        <p className="text-[0.64rem] font-medium uppercase tracking-[0.24em] text-white/85">
          Est. {studio.established} · Coimbatore
        </p>
      </div>

      <div className="section-wrap w-full py-10 text-center sm:py-14">
        <div aria-hidden="true" className="mx-auto flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-white/45" />
          <span className="size-1.5 rotate-45 bg-[#D4B27E]" />
          <span className="h-px w-10 bg-white/45" />
        </div>

        <p className="mx-auto mt-5 inline-flex rounded-full border border-white/25 bg-black/20 px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#F1D7A5] backdrop-blur-sm">
=======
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
>>>>>>> origin/main
          Private Consultations
        </p>

        <h2
          id="studio-cta-heading"
<<<<<<< HEAD
          className="font-marcellus mx-auto mt-5 max-w-4xl text-[clamp(2.6rem,5.4vw,4.8rem)] font-normal leading-[1.04] tracking-[0.01em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
        >
          Tailored With Patience,
          <br />
          <span className="italic text-white">Crafted Around You</span>
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-[0.95rem] font-light leading-[1.75] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
=======
          className="font-marcellus mx-auto mt-4 max-w-3xl text-[clamp(2.5rem,5.4vw,4.6rem)] font-normal leading-[1.08] tracking-[0.02em] text-[#FBF8F3]"
        >
          Tailored With Patience,
          <br />
          Crafted Around You
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-[0.95rem] font-light leading-[1.82] text-[#E6E0D5]">
>>>>>>> origin/main
          Bring your saree, fabric, or a quiet idea to our Saravanampatti workroom. Designer
          Sudha welcomes every client one-to-one.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book-appointment"
<<<<<<< HEAD
            className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-[#722F43] px-8 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-black/15 transition-colors hover:bg-[#5A2235]"
=======
            className="inline-flex min-h-[52px] items-center gap-3 bg-[#FBF8F3] px-9 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#181E1A] transition-colors hover:bg-[#D4B27E]"
>>>>>>> origin/main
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
<<<<<<< HEAD
            className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-[#E7BBC6]/75 bg-[#722F43]/75 px-8 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-[#F8F5EF] hover:bg-[#5A2235]"
=======
            className="inline-flex min-h-[52px] items-center gap-2 border border-[#D4B27E]/65 bg-black/15 px-9 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] backdrop-blur-[2px] transition-colors hover:border-[#FBF8F3] hover:bg-[#FBF8F3]/10"
>>>>>>> origin/main
          >
            <span>WhatsApp Studio</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>

<<<<<<< HEAD
      <div className="border-t border-white/20 bg-black/30 backdrop-blur-sm">
        <div className="section-wrap grid gap-4 py-5 text-center text-[0.74rem] text-white/85 sm:grid-cols-3 sm:divide-x sm:divide-white/20 sm:py-6">
          <div className="sm:px-4">
            <span className="font-medium text-[#F1D7A5]">Mon – Sat</span> · 10:00 am – 8:30 pm
          </div>
          <div className="sm:px-4">
            Next to KCT · <span className="font-medium text-white">Saravanampatti</span>
          </div>
          <div className="sm:px-4">
            Free parking · <span className="font-medium text-white">Cash &amp; UPI</span>
=======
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
>>>>>>> origin/main
          </div>
        </div>
      </div>
    </section>
  );
}
