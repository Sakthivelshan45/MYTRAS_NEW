import { ArrowRight, ArrowUpRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CampaignReelPlayer } from "@/components/campaign-reel-player";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { categoryVisuals } from "@/data/category-visuals";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";

const SERVICE_GROUPS = {
  "custom-blouses": "Bridal & Occasion",
  "bridal-and-festive": "Bridal & Occasion",
  "lehengas-and-gowns": "Bridal & Occasion",
  "salwar-and-chudidar": "Everyday Tailoring",
  "womens-custom-stitching": "Everyday Tailoring",
  "kids-occasion-wear": "Everyday Tailoring",
  alterations: "Alterations",
} as Record<string, string>;

const SECONDARY_IMAGES: Record<string, string> = {
  "custom-blouses": "/images/img (1).png",
  "bridal-and-festive": "/gallery/hero (1).png",
  "lehengas-and-gowns": "/gallery/hero (2).png",
  "salwar-and-chudidar": "/images/img (3).png",
  "womens-custom-stitching": "/gallery/hero (4).png",
  "kids-occasion-wear": "/images/img (2).png",
  alterations: "/gallery/craft-05.jpg",
};

const FITTING_STEPS = [
  {
    number: "01",
    title: "Fabric & silhouette dialogue",
    text: "Meet Sudha one-to-one with your saree, fabric, or reference image. Decide neckline, sleeve pitch, lining, and finish together.",
  },
  {
    number: "02",
    title: "In-studio measurements",
    text: "Detailed posture and garment measurements are taken at our Saravanampatti workroom before a single cut is made.",
  },
  {
    number: "03",
    title: "Fitting & final finish",
    text: "Try your garment in person so every seam, dart, and edge sits cleanly, with alterations completed right inside the studio.",
  },
];

const FILTERS = ["All", "Bridal & Occasion", "Everyday Tailoring", "Alterations"];

export default function ServicesPage() {
  const [filter, setFilter] = useState("All");
  const { isSaved, toggleItem } = useShortlist();

  const visibleServices =
    filter === "All"
      ? studioServices
      : studioServices.filter((s) => SERVICE_GROUPS[s.slug] === filter);

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Made to measure · Saravanampatti"
        title="Tailoring Services"
        description="Seven focused disciplines—from heirloom bridal blouses to considered alterations—cut and finished inside our Coimbatore studio."
        bgImage="/gallery/craft-01.jpg"
        bgVideo="/video/hero_main2.mp4"
      />

      {/* Interactive Filter Bar */}
      <div className="border-b border-[#292522]/12 bg-[#EFE7DA]">
        <div className="section-wrap flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0" role="tablist">
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[38px] px-4 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "bg-[#292522] text-[#F8F5EF]"
                      : "text-[#5E5750] hover:bg-[#E2D6C5] hover:text-[#292522]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <p className="text-[12px] tabular-nums text-[#6A635C]">
            {visibleServices.length} tailoring disciplines
          </p>
        </div>
      </div>

      {/* Alternating Editorial Showcase */}
      <section className="section-wrap py-12 sm:py-20">
        <div className="divide-y divide-[#292522]/15">
          {visibleServices.map((service, index) => {
            const visual = categoryVisuals[service.slug];
            const secondaryImg = SECONDARY_IMAGES[service.slug] ?? "/gallery/craft-02.jpg";
            const isReversed = index % 2 === 1;
            const num = String(index + 1).padStart(2, "0");
            const saved = isSaved(`service-${service.slug}`);

            return (
              <article
                key={service.slug}
                className="grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20"
              >
                {/* Dual Editorial Image Composition */}
                <div
                  className={`lg:col-span-6 ${isReversed ? "lg:order-2" : ""}`}
                >
                  <div className="grid grid-cols-12 gap-3 sm:gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="group col-span-8 block overflow-hidden bg-[#E9DFD1]"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden">
                        <StudioImage
                          src={visual?.image ?? "/gallery/craft-04.jpg"}
                          alt={visual?.imageAlt ?? service.name}
                          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>
                    <div className="col-span-4 flex flex-col justify-between gap-3 pt-8 sm:pt-12">
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#E9DFD1]">
                        <StudioImage
                          src={secondaryImg}
                          alt={`${service.name} studio detail`}
                        />
                      </div>
                      <p className="text-[11px] leading-relaxed text-[#716A63]">
                        {visual?.caption ?? "In-studio tailoring"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-6 ${isReversed ? "lg:order-1 lg:pr-6" : "lg:pl-6"}`}
                >
                  <div className="flex items-center gap-3 text-[12px] tracking-[0.08em] text-[#2F4838]">
                    <span className="font-medium tabular-nums">Service {num}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#716A63]">{SERVICE_GROUPS[service.slug]}</span>
                  </div>

                  <h2 className="font-editorial mt-4 text-[clamp(2.3rem,3.8vw,3.4rem)] font-normal leading-[1.04] text-[#292522]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-opacity hover:opacity-75"
                    >
                      {service.name}
                    </Link>
                  </h2>

                  <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#4F4943]">
                    {service.summary}
                  </p>

                  <p className="mt-3 max-w-xl text-[14px] leading-[1.75] text-[#716A63]">
                    {service.description}
                  </p>

                  <ul className="mt-7 grid gap-2.5 border-y border-[#292522]/12 py-5 sm:grid-cols-3">
                    {service.details.map((detail) => (
                      <li key={detail} className="text-[13px] leading-snug text-[#292522]">
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#292522] px-6 text-[13px] font-medium text-[#F8F5EF] transition-colors hover:bg-[#2F4838]"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        toggleItem({
                          id: `service-${service.slug}`,
                          title: service.name,
                          category: "Tailoring Service",
                          image: visual?.image ?? "/gallery/craft-04.jpg",
                          href: `/services/${service.slug}`,
                        })
                      }
                      aria-pressed={saved}
                      className={`inline-flex min-h-[46px] items-center gap-2 border px-4 text-[13px] font-medium transition-colors ${
                        saved
                          ? "border-[#2F4838] bg-[#2F4838] text-white"
                          : "border-[#292522]/25 text-[#292522] hover:border-[#292522]"
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                      <span>{saved ? "Saved" : "Save"}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Campaign Film & Craft Process Band */}
      <section className="bg-[#1F1B18] py-20 text-[#F8F5EF] sm:py-24">
        <div className="section-wrap">
          <CampaignReelPlayer
            eyebrow="Studio craftsmanship"
            heading="See the fit in motion"
            initialIndex={3}
          />

          <div className="mt-16 grid gap-10 border-t border-white/15 pt-14 md:grid-cols-3">
            {FITTING_STEPS.map((step) => (
              <div key={step.number} className="space-y-3">
                <span className="font-editorial block text-5xl text-[#D4B27E] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-editorial text-3xl text-white">{step.title}</h3>
                <p className="text-[14px] leading-[1.75] text-[#CFC7BC]">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">
            <p className="text-[14px] text-[#E9DFD1]">
              Bring your fabric in for a calm, one-to-one consultation with Sudha.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={studio.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#D4B27E] px-6 text-[13px] font-medium text-[#1E1A17] hover:bg-[#E4C796]"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/book-appointment"
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/30 px-6 text-[13px] font-medium text-white hover:border-white"
              >
                <span>Plan a Studio Visit</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
