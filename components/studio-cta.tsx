import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { studio } from "@/data/studio";

export function StudioCta() {
  return (
    <section
      aria-labelledby="studio-cta-heading"
      className="font-manrope relative isolate flex min-h-[clamp(500px,74svh,700px)] flex-col justify-between overflow-hidden bg-[#111613] text-white sm:min-h-[clamp(560px,74svh,760px)]"
      id="book-cta"
    >
      {/* Full-Bleed Campaign Video Background */}
      <video
        src="/video/hero_main.mp4"
        poster="/gallery/hero (5).png"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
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
          Private Consultations
        </p>

        <h2
          id="studio-cta-heading"
          className="font-marcellus mx-auto mt-5 max-w-4xl text-[clamp(2.6rem,5.4vw,4.8rem)] font-normal leading-[1.04] tracking-[0.01em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
        >
          Tailored With Patience,
          <br />
          <span className="italic text-white">Crafted Around You</span>
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-[0.95rem] font-light leading-[1.75] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
          Bring your saree, fabric, or a quiet idea to our Saravanampatti workroom. Designer
          Sudha welcomes every client one-to-one.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book-appointment"
            className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-[#722F43] px-8 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-black/15 transition-colors hover:bg-[#5A2235]"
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
            className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-[#E7BBC6]/75 bg-[#722F43]/75 px-8 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-[#F8F5EF] hover:bg-[#5A2235]"
          >
            <span>WhatsApp Studio</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>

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
          </div>
        </div>
      </div>
    </section>
  );
}
