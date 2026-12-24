import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function OccasionFilm() {
  return (
    <section aria-labelledby="occasion-film-heading" className="relative isolate aspect-video w-full overflow-hidden bg-[#171412]">
      <video
        aria-label="MYTRAS design studio fashion film"
        autoPlay
        className="absolute inset-0 h-full w-full origin-left scale-[1.08] object-cover object-left grayscale"
        loop
        muted
        playsInline
        preload="metadata"
      >
        <source src="/video/hero3.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
      <div className="section-wrap absolute inset-0 z-10 flex items-center justify-center text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center py-6 text-white sm:py-10">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#E4D2A4] sm:text-xs">
            Made with intention
          </p>
          <h2
            className="font-editorial mt-3 text-4xl leading-[0.95] tracking-[-0.025em] sm:mt-5 sm:text-6xl lg:text-7xl"
            id="occasion-film-heading"
          >
            Thoughtfully stitched.
            <br />
            <span className="italic text-[#E4D2A4]">Unmistakably yours.</span>
          </h2>
          <p className="mt-4 max-w-md text-xs leading-5 text-white/90 sm:mt-6 sm:text-base sm:leading-7">
            From the first stitch to the final fitting, every detail is shaped around you.
          </p>
          <Link
            className="mt-5 inline-flex items-center gap-3 border-b border-[#E4D2A4]/80 pb-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#E4D2A4] transition-colors hover:border-[#F2E7CA] hover:text-[#F2E7CA] sm:mt-8 sm:text-xs"
            href="/customization"
          >
            Explore custom stitching <ArrowRight aria-hidden="true" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
