import { ArrowRight, ArrowUpRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { CampaignReelPlayer } from "@/components/campaign-reel-player";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { collectionUnsplashPhotos } from "@/data/collection-unsplash";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";

const COLLECTIONS = [
  {
    key: "custom-blouses",
    number: "01",
    name: "Designer Blouses",
    kicker: "Signature tailoring",
    summary:
      "Shaped individually around your saree border, drape weight, and neckline proportion.",
    narrative:
      "Every blouse begins with the saree laid across our cutting table—matching thread sheen, border placement, and sleeve balance before pattern drafting.",
    image: "/gallery/img1 (2).png",
    secondaryImage: "/images/img (1).png",
    video: "/video/hero_main2.mp4",
    href: "/services/custom-blouses",
    palette: ["#1F2B44", "#B18A55", "#E9DFD1"],
  },
  {
    key: "bridal-and-festive",
    number: "02",
    name: "Bridal & Festive Wear",
    kicker: "Ceremonial couture",
    summary:
      "Heirloom silhouettes designed for muhurtham mornings, receptions, and family celebrations.",
    narrative:
      "One-to-one fabric and embroidery consultations ensure comfort across long ceremony hours without sacrificing structure or hand-finished poise.",
    image: "/gallery/img1 (1).png",
    secondaryImage: "/gallery/hero (1).png",
    video: "/video/hero_main.mp4",
    href: "/services/bridal-and-festive",
    palette: ["#2F4838", "#C49A32", "#F8F5EF"],
  },
  {
    key: "lehengas-and-gowns",
    number: "03",
    name: "Lehengas & Gowns",
    kicker: "Made-to-measure flow",
    summary:
      "Sculpted bodices paired with fluid skirts and layered hems fitted to your movement.",
    narrative:
      "Discuss volume, flare, dupattas, and inner lining weight directly with Sudha, verified through in-studio trial fittings prior to final finishing.",
    image: "/gallery/img1 (3).png",
    secondaryImage: "/gallery/hero (3).png",
    video: "/video/hero_main3.mp4",
    href: "/services/lehengas-and-gowns",
    palette: ["#D8CFC2", "#B18A55", "#292522"],
  },
  {
    key: "saree-and-blouse-styling",
    number: "04",
    name: "Saree & Blouse Styling",
    kicker: "Curated pairing",
    summary:
      "Harmonious contrast palettes, antique gold piping, and considered finishings for every silk.",
    narrative:
      "Bring a treasured silk or new weave and explore pairing directions—from understated tonal minimalism to rich embroidered festive statements.",
    image: "/gallery/img1 (5).png",
    secondaryImage: "/images/img (4).png",
    video: "/video/hero3.mp4",
    href: "/products",
    palette: ["#8F6A2E", "#D4B27E", "#31241E"],
  },
];

export default function CollectionsPage() {
  const { isSaved, toggleItem } = useShortlist();

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="House editions · Saravanampatti"
        title="Collections"
        description="Four made-to-measure worlds crafted individually around your fabric, occasion, and natural silhouette."
        bgImage="/gallery/img1 (1).png"
        bgVideo="/video/hero_main.mp4"
      />

      {/* Quick Chapter Navigation Strip */}
      <div className="border-b border-[#292522]/12 bg-[#EFE7DA]">
        <div className="section-wrap flex gap-6 overflow-x-auto py-4">
          {COLLECTIONS.map((col) => (
            <a
              key={col.key}
              href={`#${col.key}`}
              className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium text-[#4F4943] whitespace-nowrap transition-colors hover:text-[#2F4838]"
            >
              <span className="tabular-nums text-[#2F4838]">{col.number}</span>
              <span>{col.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Editorial Showcase with Dual Imagery + Ambient Motion Clip */}
      <section className="section-wrap divide-y divide-[#292522]/12 py-10 sm:py-16">
        {COLLECTIONS.map((col, idx) => {
          const isEven = idx % 2 === 0;
          const fallbackPhoto = collectionUnsplashPhotos[col.key];
          const saved = isSaved(`collection-${col.key}`);

          return (
            <article
              id={col.key}
              key={col.key}
              className="grid gap-10 py-14 scroll-mt-24 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20"
            >
              <div className={`lg:col-span-6 ${!isEven ? "lg:order-2" : ""}`}>
                <div className="grid grid-cols-12 gap-3 sm:gap-4">
                  <div className="col-span-7 overflow-hidden bg-[#E9DFD1]">
                    <div className="relative aspect-[3/4] w-full">
                      <StudioImage
                        src={col.image}
                        fallbackSrc={fallbackPhoto?.fallbackSrc ?? "/gallery/craft-04.jpg"}
                        alt={`${col.name} at MYTRAS Design Studio`}
                      />
                    </div>
                  </div>
                  <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#1F1B18]">
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster={col.secondaryImage}
                        className="h-full w-full object-cover"
                      >
                        <source src={col.video} type="video/mp4" />
                      </video>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E9DFD1]">
                      <StudioImage
                        src={col.secondaryImage}
                        alt={`${col.name} campaign look`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-6 ${!isEven ? "lg:order-1 lg:pr-6" : "lg:pl-6"}`}>
                <div className="flex items-center gap-2.5 text-[12px] tracking-[0.1em] text-[#2F4838]">
                  <span className="font-medium tabular-nums">Collection {col.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#716A63]">{col.kicker}</span>
                </div>

                <h2 className="font-editorial mt-4 text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[1.0] text-[#292522]">
                  {col.name}
                </h2>

                <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#3F3A35]">
                  {col.summary}
                </p>

                <p className="mt-3 max-w-lg text-[14px] leading-[1.78] text-[#716A63]">
                  {col.narrative}
                </p>

                {/* Subtle Palette Swatches */}
                <div className="mt-7 flex items-center gap-3">
                  <span className="text-[12px] text-[#716A63]">Reference tones</span>
                  <div className="flex items-center gap-1.5">
                    {col.palette.map((hex) => (
                      <span
                        key={hex}
                        className="inline-block h-4 w-4 border border-black/15"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    href={col.href}
                    className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#2F4838] px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#223629]"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      toggleItem({
                        id: `collection-${col.key}`,
                        title: col.name,
                        category: "Collection",
                        image: col.image,
                        href: col.href,
                      })
                    }
                    className={`inline-flex min-h-[46px] items-center gap-2 border px-4 text-[13px] font-medium transition-colors ${
                      saved
                        ? "border-[#292522] bg-[#292522] text-white"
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
      </section>

      {/* Full Cinema Showcase Band */}
      <section className="bg-[#1F1B18] py-20 text-[#F8F5EF] sm:py-24">
        <div className="section-wrap">
          <CampaignReelPlayer
            eyebrow="Campaign cinema"
            heading="Four Collections in Motion"
            initialIndex={0}
          />

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-10 lg:flex-row lg:items-center">
            <p className="max-w-xl text-[15px] leading-relaxed text-[#E9DFD1]">
              Bring your fabric or a single idea. Sudha will guide silhouette, finishing,
              and fitting personally in Saravanampatti.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/book-appointment"
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#D4B27E] px-6 text-[13px] font-medium text-[#1E1A17] hover:bg-[#E4C796]"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={studio.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/30 px-6 text-[13px] font-medium text-white hover:border-white"
              >
                <span>See recent work</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
