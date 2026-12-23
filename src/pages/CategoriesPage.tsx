import { ArrowUpRight, Bookmark, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { categoryVisuals } from "@/data/category-visuals";
import { studioServices } from "@/data/services";
import { useShortlist } from "../context/shortlist-context";

type CategoryGroup = "All" | "Bridal & Occasion" | "Everyday Tailoring" | "Care & Fit";

const GROUP_MAP: Record<string, Exclude<CategoryGroup, "All">> = {
  "custom-blouses": "Bridal & Occasion",
  "bridal-and-festive": "Bridal & Occasion",
  "lehengas-and-gowns": "Bridal & Occasion",
  "salwar-and-chudidar": "Everyday Tailoring",
  "womens-custom-stitching": "Everyday Tailoring",
  "kids-occasion-wear": "Everyday Tailoring",
  alterations: "Care & Fit",
};

const TABS: CategoryGroup[] = [
  "All",
  "Bridal & Occasion",
  "Everyday Tailoring",
  "Care & Fit",
];

export default function CategoriesPage() {
  const [activeGroup, setActiveGroup] = useState<CategoryGroup>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { isSaved, toggleItem } = useShortlist();

  const visibleServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return studioServices.filter((s) => {
      if (activeGroup !== "All" && GROUP_MAP[s.slug] !== activeGroup) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.details.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [activeGroup, searchQuery]);

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Studio index · Coimbatore"
        title="Categories"
        description="Browse every garment category stitched, tailored, and adjusted in our Saravanampatti workroom."
        bgImage="/gallery/img1 (4).png"
        bgVideo="/video/hero3.mp4"
      />

      <section className="section-wrap py-14 sm:py-20">
        {/* Interactive Filter & Search Toolbar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#292522]/15 pb-6 lg:flex-row lg:items-center">
          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
            role="tablist"
            aria-label="Filter garment categories"
          >
            {TABS.map((tab) => {
              const active = activeGroup === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(tab)}
                  className={`min-h-[40px] px-4 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "bg-[#292522] text-[#F8F5EF]"
                      : "text-[#5E5750] hover:bg-[#E9DFD1] hover:text-[#292522]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex min-h-[40px] items-center border-b border-[#292522]/30 px-1 focus-within:border-[#2F4838]">
              <Search className="mr-2 h-3.5 w-3.5 text-[#716A63]" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search category"
                aria-label="Search categories"
                className="w-44 bg-transparent text-[13px] text-[#292522] placeholder:text-[#8C847A] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="p-1 text-[#716A63] hover:text-[#292522]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <p className="hidden text-[12px] tabular-nums text-[#716A63] sm:block">
              {visibleServices.length} / {studioServices.length}
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        {visibleServices.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial text-3xl text-[#292522]">No categories found</p>
            <button
              type="button"
              onClick={() => {
                setActiveGroup("All");
                setSearchQuery("");
              }}
              className="mt-5 min-h-[42px] border border-[#292522] px-5 text-[13px] font-medium hover:bg-[#292522] hover:text-[#F8F5EF]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => {
              const visual = categoryVisuals[service.slug];
              const saved = isSaved(`service-${service.slug}`);
              return (
                <article key={service.slug} className="group flex flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9DFD1]">
                    <Link href={`/categories/${service.slug}`} className="block h-full w-full">
                      <StudioImage
                        src={visual?.image ?? "/gallery/craft-04.jpg"}
                        alt={visual?.imageAlt ?? service.name}
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        toggleItem({
                          id: `service-${service.slug}`,
                          title: service.name,
                          category: "Category",
                          image: visual?.image ?? "/gallery/craft-04.jpg",
                          href: `/categories/${service.slug}`,
                        })
                      }
                      aria-label={saved ? `Remove ${service.name} from saved` : `Save ${service.name}`}
                      className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center bg-[#F8F5EF]/90 text-[#292522] backdrop-blur-sm hover:bg-white"
                    >
                      <Bookmark className={`h-4 w-4 ${saved ? "fill-[#2F4838] text-[#2F4838]" : ""}`} />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col border-b border-[#292522]/15 pb-5">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#716A63]">
                      <span>{GROUP_MAP[service.slug]}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#2F4838]" />
                    </div>
                    <h2 className="font-editorial mt-2 text-3xl text-[#292522]">
                      <Link
                        href={`/categories/${service.slug}`}
                        className="transition-colors hover:text-[#2F4838]"
                      >
                        {service.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#5E5750]">
                      {service.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
