import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CampaignReelPlayer } from "@/components/campaign-reel-player";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { lookbookEntries } from "@/data/lookbook";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";

type GalleryItem = {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  detailHref?: string;
};

const ARCHIVE_PLATES: GalleryItem[] = [
  { id: "plate-hero-1", src: "/gallery/hero (1).png", title: "Silk & Zari Study I", subtitle: "Editorial campaign archive" },
  { id: "plate-hero-2", src: "/gallery/hero (2).png", title: "Evening Drape Study II", subtitle: "Bridal & festive reference" },
  { id: "plate-hero-3", src: "/gallery/hero (3).png", title: "Gold Border Study III", subtitle: "Heirloom silk reference" },
  { id: "plate-hero-4", src: "/gallery/hero (4).png", title: "Hand-Finished Border IV", subtitle: "Editorial campaign archive" },
  { id: "plate-hero-5", src: "/gallery/hero (5).png", title: "Muted Heirloom Tone V", subtitle: "Festive silhouette study" },
  { id: "plate-hero-6", src: "/gallery/hero (6).png", title: "Ceremonial Weave VI", subtitle: "Occasionwear reference" },
  { id: "plate-img-1", src: "/images/img (1).png", title: "Atelier Silhouette I", subtitle: "Lookbook archive" },
  { id: "plate-img-2", src: "/images/img (2).png", title: "Atelier Silhouette II", subtitle: "Lookbook archive" },
  { id: "plate-img-3", src: "/images/img (3).png", title: "Atelier Silhouette III", subtitle: "Lookbook archive" },
  { id: "plate-img-4", src: "/images/img (4).png", title: "Atelier Silhouette IV", subtitle: "Lookbook archive" },
  { id: "plate-gimg-1", src: "/gallery/img1 (1).png", title: "Celebration Trio", subtitle: "Occasionwear ensemble" },
  { id: "plate-gimg-4", src: "/gallery/img1 (4).png", title: "Royal Indigo & Gold", subtitle: "Designer blouse study" },
  { id: "plate-craft-1", src: "/gallery/craft-01.jpg", title: "Machine Worktable", subtitle: "Saravanampatti studio" },
  { id: "plate-craft-2", src: "/gallery/craft-02.jpg", title: "Cutting & Finish", subtitle: "Saravanampatti studio" },
  { id: "plate-craft-3", src: "/gallery/craft-03.jpg", title: "Seam Precision", subtitle: "In-studio tailoring" },
  { id: "plate-craft-5", src: "/gallery/craft-05.jpg", title: "Detail Work", subtitle: "In-studio tailoring" },
<<<<<<< HEAD
  { id: "plate-img-9", src: "/images/IMG (9).png", title: "Crimson silk portrait", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-1-jpeg", src: "/images/new (1).jpeg", title: "Emerald occasion dress", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-1-jpg", src: "/images/new (1).jpg", title: "Client and occasion look 01", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-2-jpeg", src: "/images/new (2).jpeg", title: "Client and occasion look 02", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-2-jpg", src: "/images/new (2).jpg", title: "Client and occasion look 03", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-3-jpeg", src: "/images/new (3).jpeg", title: "Client and occasion look 04", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-3-jpg", src: "/images/new (3).jpg", title: "Client and occasion look 05", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-4-jpeg", src: "/images/new (4).jpeg", title: "Client and occasion look 06", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-4-jpg", src: "/images/new (4).jpg", title: "Client and occasion look 07", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-5-jpeg", src: "/images/new (5).jpeg", title: "Client and occasion look 08", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-5-jpg", src: "/images/new (5).jpg", title: "Client and occasion look 09", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-6-jpeg", src: "/images/new (6).jpeg", title: "Client and occasion look 10", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-6-jpg", src: "/images/new (6).jpg", title: "Client and occasion look 11", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-7-jpeg", src: "/images/new (7).jpeg", title: "Client and occasion look 12", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-7-jpg", src: "/images/new (7).jpg", title: "Client and occasion look 13", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-8-jpeg", src: "/images/new (8).jpeg", title: "Client and occasion look 14", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-8-jpg", src: "/images/new (8).jpg", title: "Client and occasion look 15", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-9-jpeg", src: "/images/new (9).jpeg", title: "Client and occasion look 16", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-9-jpg", src: "/images/new (9).jpg", title: "Client and occasion look 17", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-10-jpeg", src: "/images/new (10).jpeg", title: "Client and occasion look 18", subtitle: "MYTRAS · Client and celebration gallery" },
  { id: "plate-new-10-jpg", src: "/images/new (10).jpg", title: "A celebration table", subtitle: "A detail from the celebration" },
=======
>>>>>>> origin/main
];

const LOOKBOOK_CATEGORIES = [
  "All",
  "Designer blouse",
  "Bridal and occasion",
  "Saree and blouse styling",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { isSaved, toggleItem } = useShortlist();

  const visibleEntries =
    selectedCategory === "All"
      ? lookbookEntries
      : lookbookEntries.filter((entry) => entry.category === selectedCategory);

  const allLightboxItems: GalleryItem[] = [
    ...lookbookEntries.map((entry) => ({
      id: entry.slug,
      src: entry.photo.fallbackSrc,
      title: entry.title,
      subtitle: entry.category,
      detailHref: `/products/${entry.slug}`,
    })),
    ...ARCHIVE_PLATES,
  ];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % allLightboxItems.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + allLightboxItems.length) % allLightboxItems.length,
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, allLightboxItems.length]);

  const activeLightbox = lightboxIndex !== null ? allLightboxItems[lightboxIndex] : null;

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Design lookbook · Complete visual archive"
        title="The Lookbook"
        description="Every studio photograph, campaign plate, and motion reel—save your favourites directly into a shortlist for Sudha."
        bgImage="/gallery/img1 (2).png"
        bgVideo="/video/hero_main3.mp4"
      />

      {/* Filterable Featured Lookbook Studies */}
      <section className="section-wrap py-14 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#292522]/15 pb-6 md:flex-row md:items-center">
          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0"
            role="tablist"
            aria-label="Filter lookbook styles"
          >
            {LOOKBOOK_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "bg-[#2F4838] text-white"
                      : "text-[#5E5750] hover:bg-[#E9DFD1] hover:text-[#292522]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-[12px] tabular-nums text-[#716A63]">
            {visibleEntries.length} curated references · {ARCHIVE_PLATES.length} archive plates
          </p>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {visibleEntries.map((entry, idx) => {
            const globalIdx = lookbookEntries.findIndex((item) => item.slug === entry.slug);
            const saved = isSaved(entry.slug);
            return (
              <article key={entry.slug} className="group flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9DFD1]">
                  <Link href={`/products/${entry.slug}`} className="block h-full w-full">
                    <StudioImage
                      src={entry.photo.fallbackSrc}
                      alt={entry.title}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="absolute right-3 top-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleItem({
                          id: entry.slug,
                          title: entry.title,
                          category: entry.category,
                          image: entry.photo.fallbackSrc,
                          href: `/products/${entry.slug}`,
                        })
                      }
                      aria-label={saved ? `Remove ${entry.title}` : `Save ${entry.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center bg-[#F8F5EF]/90 text-[#292522] backdrop-blur-sm hover:bg-white"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${saved ? "fill-[#2F4838] text-[#2F4838]" : ""}`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(globalIdx)}
                      aria-label={`Inspect ${entry.title} fullscreen`}
                      className="inline-flex h-10 w-10 items-center justify-center bg-[#F8F5EF]/90 text-[#292522] backdrop-blur-sm hover:bg-white"
                    >
                      <Expand className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex flex-col border-b border-[#292522]/15 pb-6">
                  <div className="flex items-center gap-2 text-[12px] text-[#716A63]">
                    <span className="font-medium tabular-nums text-[#2F4838]">
                      Plate 0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.category}</span>
                  </div>
                  <h2 className="font-editorial mt-2 text-4xl text-[#292522]">
                    <Link href={`/products/${entry.slug}`} className="hover:text-[#2F4838]">
                      {entry.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 max-w-lg text-[14px] leading-relaxed text-[#5E5750]">
                    {entry.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <Link
                      href={`/products/${entry.slug}`}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#292522] underline underline-offset-4 hover:text-[#2F4838]"
                    >
                      View study <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`${studio.whatsapp}?text=${encodeURIComponent(`Hello MYTRAS, I'm inspired by "${entry.title}" (${entry.category}).`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2F4838] hover:text-[#292522]"
                    >
                      Discuss on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Motion Reels Cinema Band */}
      <section className="bg-[#1F1B18] py-20 text-[#F8F5EF] sm:py-24">
        <div className="section-wrap">
          <CampaignReelPlayer
            eyebrow="Motion archive"
            heading="Campaign Reels"
            initialIndex={1}
          />
        </div>
      </section>

      {/* Complete Expanded Studio Archive Grid */}
      <section className="section-wrap py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#292522]/15 pb-7 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
<<<<<<< HEAD
              Visual archive · All {ARCHIVE_PLATES.length} plates
=======
              Visual archive · All 16 plates
>>>>>>> origin/main
            </p>
            <h2 className="font-editorial mt-2 text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-none text-[#292522]">
              From the Studio &amp; Campaign
            </h2>
          </div>
          <p className="text-[13px] text-[#716A63]">
            Select any frame to inspect fullscreen or bookmark for your visit.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {ARCHIVE_PLATES.map((plate, index) => {
            const saved = isSaved(plate.id);
            return (
              <div
                key={plate.id}
                className="group relative aspect-[3/4] overflow-hidden bg-[#E9DFD1]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(lookbookEntries.length + index)}
                  className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2F4838]"
                >
                  <StudioImage
                    src={plate.src}
                    alt={plate.title}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="font-editorial text-xl leading-tight text-white">
                      {plate.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/80">{plate.subtitle}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    toggleItem({
                      id: plate.id,
                      title: plate.title,
                      category: plate.subtitle,
                      image: plate.src,
                    })
                  }
                  aria-label={saved ? `Remove ${plate.title}` : `Save ${plate.title}`}
                  className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center bg-[#F8F5EF]/88 text-[#292522] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${saved ? "fill-[#2F4838] text-[#2F4838]" : ""}`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + allLightboxItems.length) % allLightboxItems.length,
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % allLightboxItems.length);
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[90vh] max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightbox.src}
              alt={activeLightbox.title}
              className="max-h-[75vh] w-auto object-contain"
            />
            <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-4 text-white">
              <div>
                <p className="font-editorial text-2xl">{activeLightbox.title}</p>
                <p className="text-[12px] text-white/70">
                  {activeLightbox.subtitle} ·{" "}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {allLightboxItems.length}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    toggleItem({
                      id: activeLightbox.id,
                      title: activeLightbox.title,
                      category: activeLightbox.subtitle,
                      image: activeLightbox.src,
                      href: activeLightbox.detailHref,
                    })
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/35 px-4 text-[12px] font-medium text-white hover:border-white"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      isSaved(activeLightbox.id) ? "fill-[#D4B27E] text-[#D4B27E]" : ""
                    }`}
                  />
                  <span>{isSaved(activeLightbox.id) ? "Saved" : "Save"}</span>
                </button>
                {activeLightbox.detailHref && (
                  <Link
                    href={activeLightbox.detailHref}
                    onClick={() => setLightboxIndex(null)}
                    className="border-b border-white/60 text-[13px] hover:border-white"
                  >
                    Open study
                  </Link>
                )}
                <a
                  href={`${studio.whatsapp}?text=${encodeURIComponent(`Hello MYTRAS, I loved "${activeLightbox.title}" in your lookbook.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#D4B27E] px-4 text-[12px] font-medium text-[#1E1A17] hover:bg-[#E4C796]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
