import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CampaignReelPlayer } from "@/components/campaign-reel-player";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { studio } from "@/data/studio";

const CREDENTIALS = [
  { value: "2025", label: "Established in Saravanampatti" },
  { value: "5.0", label: "Average client rating" },
  { value: "65+", label: "Reviews across Google & Justdial" },
  { value: "Mon–Sat", label: "10:00 am – 8:30 pm consultations" },
];

const PRINCIPLES = [
  {
    number: "01",
    title: "Fabric leads every decision",
    body: "Before sketching a neckline or sleeve, Sudha examines the drape, border width, and weave weight of the textile you bring.",
  },
  {
    number: "02",
    title: "One-to-one attention",
    body: "Consultations take place directly with designer Sudha—never rushed through a counter—so fit preferences and comfort are heard carefully.",
  },
  {
    number: "03",
    title: "Finishing built to last",
    body: "Clean interior seams, balanced darts, and considered alterations ensure garments feel poised long after the celebration.",
  },
];

const STUDIO_MOSAIC = [
  { src: "/images/new (9).jpeg", alt: "MYTRAS editorial look one" },
  { src: "/images/img (3).png", alt: "MYTRAS editorial look two" },
  { src: "/images/new (2).jpeg", alt: "MYTRAS gold border study" },
  { src: "/images/new (5).jpg", alt: "MYTRAS worktable detail" },
];

export default function AboutPage() {
  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="The studio & founder · Coimbatore"
        title="Meet Sudha."
        description="A calm, one-to-one design and custom stitching studio in Saravanampatti—founded in 2025 around thoughtful fit and personal craft."
        bgImage="/gallery/craft-05.jpg"
        bgVideo="/video/hero_main.mp4"
      />

      {/* Opening Monograph Split */}
      <section className="section-wrap py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
              The way we work
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.3rem,4.2vw,3.6rem)] font-normal leading-[1.04]">
              Start with the fabric. Decide together.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.82] text-[#4F4943]">
              Sudha personally leads every fabric and design consultation at MYTRAS Design
              Studio. Whether you arrive with a bridal silk saree, a reference photograph,
              or a favourite garment needing a subtle adjustment, the process stays unhurried
              and collaborative.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.82] text-[#4F4943]">
              Measurements and fittings are carried out inside our Saravanampatti workroom
              next to KCT, and delivery details are agreed directly with you once the final
              stitch is complete.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/book-appointment"
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#2F4838] px-6 text-[13px] font-medium text-white hover:bg-[#223629]"
              >
                <span>Plan a Studio Visit</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={studio.googleBusiness}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#292522]/30 px-5 text-[13px] font-medium text-[#292522] hover:border-[#292522]"
              >
                <span>Read Google Reviews</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden bg-[#E9DFD1]">
                <div className="relative aspect-[3/4] w-full">
                  <StudioImage
                    src="/gallery/sudha_mam.png"
                    alt="Deep blue saree with gold-embroidered blouse crafted style reference"
                  />
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-4 pt-10">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#E9DFD1]">
                  <StudioImage
                    src="/gallery/sudha_mam.jpeg"
                    alt="Hands guiding fabric beneath a sewing machine at MYTRAS"
                  />
                </div>
                <p className="text-[12px] leading-relaxed text-[#716A63]">
                  Saravanampatti workroom · First Floor, ARR Complex
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Espresso Credentials & Motion Band */}
      <section className="bg-[#1F1B18] py-20 text-[#F8F5EF]">
        <div className="section-wrap">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-16 md:grid-cols-4">
            {CREDENTIALS.map((item) => (
              <div key={item.label} className="border-t border-white/15 pt-5">
                <p className="font-editorial text-[42px] font-normal leading-none tabular-nums text-[#D4B27E] sm:text-[52px]">
                  {item.value}
                </p>
                <p className="mt-2.5 text-[13px] text-[#CFC7BC]">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/15 pt-14">
            <CampaignReelPlayer
              eyebrow="Inside the house"
              heading="Workroom & Campaign"
              initialIndex={2}
            />
          </div>
        </div>
      </section>

      {/* Three Studio Principles */}
      <section className="section-wrap py-16 sm:py-24">
        <div className="border-b border-[#292522]/15 pb-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
            Studio philosophy
          </p>
          <h2 className="font-editorial mt-2.5 text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#292522]">
            What clients return for
          </h2>
        </div>

        <div className="grid divide-y divide-[#292522]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.number}
              className={`py-8 md:py-10 ${
                idx === 0 ? "md:pr-10" : idx === 1 ? "md:px-10" : "md:pl-10"
              }`}
            >
              <span className="font-sans-clean text-[12px] font-semibold tracking-[0.16em] text-[#B18A55] tabular-nums">
                {item.number}
              </span>
              <h3 className="font-editorial mt-3 text-[1.75rem] font-normal leading-[1.22] text-[#292522]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.75] text-[#5E5750]">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Studio Visual Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STUDIO_MOSAIC.map((img) => (
            <div key={img.src} className="relative aspect-[3/4] overflow-hidden bg-[#E9DFD1]">
              <StudioImage src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </section>

      {/* Visit Banner */}
      <section className="border-t border-[#292522]/12 bg-[#EFE7DA] py-16 sm:py-20">
        <div className="section-wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
              Next to KCT · Saravanampatti
            </p>
            <h2 className="font-editorial mt-2 text-4xl text-[#292522] sm:text-5xl">
              Visit the studio in person
            </h2>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#5E5750]">
              {studio.address}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={studio.map}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 bg-[#292522] px-6 text-[13px] font-medium text-[#F8F5EF] hover:bg-[#2F4838]"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#292522]/30 px-6 text-[13px] font-medium text-[#292522] hover:border-[#292522]"
            >
              <span>Contact Details</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
