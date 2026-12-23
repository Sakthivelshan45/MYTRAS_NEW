import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { lookbookEntries } from "@/data/lookbook";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";
import NotFoundPage from "./NotFoundPage";

type LookbookDetailProps = {
  slug: string;
};

export default function ProductDetailPage({ slug }: LookbookDetailProps) {
  const { isSaved, toggleItem } = useShortlist();
  const currentIndex = lookbookEntries.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) return <NotFoundPage />;

  const entry = lookbookEntries[currentIndex];
  const prevEntry =
    lookbookEntries[(currentIndex - 1 + lookbookEntries.length) % lookbookEntries.length];
  const nextEntry = lookbookEntries[(currentIndex + 1) % lookbookEntries.length];
  const saved = isSaved(entry.slug);

  const whatsappText = encodeURIComponent(
    `Hello MYTRAS, I'd love to discuss a custom outfit inspired by "${entry.title}" (${entry.category}).`,
  );

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow={`${entry.category} · Plate 0${currentIndex + 1}`}
        title={entry.title}
        description={entry.description}
        parentCrumb={{ label: "Lookbook", href: "/products" }}
        bgImage={entry.photo.fallbackSrc}
        bgVideo="/video/hero_main2.mp4"
      />

      <section className="section-wrap py-16 sm:py-24">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E5750] hover:text-[#2F4838]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to lookbook</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9DFD1]">
              <StudioImage src={entry.photo.fallbackSrc} alt={entry.title} />
            </div>
            <p className="mt-3 text-[12px] text-[#716A63]">
              Visual reference for a made-to-measure consultation at MYTRAS Design Studio.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-6 lg:pt-4">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
                Style conversation
              </p>
              <h2 className="font-editorial mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.06]">
                Use this plate as a starting point.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#4F4943]">
                {entry.description} Bring your own silk, blouse piece, or bridal fabric to
                Saravanampatti, and Sudha will tailor the neckline, sleeve length, and finish
                around your proportions.
              </p>
            </div>

            <div className="divide-y divide-[#292522]/12 border-y border-[#292522]/12 text-[14px]">
              <div className="flex justify-between gap-4 py-4">
                <span className="text-[#716A63]">Category</span>
                <span className="font-medium text-[#292522]">{entry.category}</span>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <span className="text-[#716A63]">Tailoring</span>
                <span className="font-medium text-[#292522]">Made to measure in Coimbatore</span>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <span className="text-[#716A63]">Fittings</span>
                <span className="font-medium text-[#292522]">In-studio measurements &amp; trials</span>
              </div>
            </div>

            <div className="bg-[#EFE7DA] p-7">
              <p className="font-editorial text-3xl text-[#292522]">
                Ready to tailor a similar silhouette?
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/book-appointment"
                  className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#2F4838] px-6 text-[13px] font-medium text-white hover:bg-[#223629]"
                >
                  <span>Book a Studio Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`${studio.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#292522]/30 px-5 text-[13px] font-medium text-[#292522] hover:border-[#292522]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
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
          </div>
        </div>

        <div className="mt-20 grid gap-6 border-t border-[#292522]/15 pt-10 sm:grid-cols-2">
          <Link
            href={`/products/${prevEntry.slug}`}
            className="group flex flex-col items-start gap-1"
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#716A63] group-hover:text-[#2F4838]">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous plate
            </span>
            <span className="font-editorial text-3xl text-[#292522] group-hover:text-[#2F4838]">
              {prevEntry.title}
            </span>
          </Link>

          <Link
            href={`/products/${nextEntry.slug}`}
            className="group flex flex-col items-start gap-1 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#716A63] group-hover:text-[#2F4838]">
              Next plate <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="font-editorial text-3xl text-[#292522] group-hover:text-[#2F4838]">
              {nextEntry.title}
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
