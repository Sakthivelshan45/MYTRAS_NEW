import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { categoryVisuals } from "@/data/category-visuals";
import { lookbookEntries } from "@/data/lookbook";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";
import NotFoundPage from "./NotFoundPage";

const categoryAliases: Record<string, string> = {
  blouses: "custom-blouses",
  lehengas: "lehengas-and-gowns",
  sarees: "bridal-and-festive",
  "kids-wear": "kids-occasion-wear",
};

type CategoryPageProps = {
  slug: string;
};

function findCategory(slug: string) {
  const serviceSlug = categoryAliases[slug] ?? slug;
  return studioServices.find((service) => service.slug === serviceSlug);
}

export default function CategoryDetailPage({ slug }: CategoryPageProps) {
  const { isSaved, toggleItem } = useShortlist();
  const service = findCategory(slug);
  if (!service) return <NotFoundPage />;

  const visual = categoryVisuals[service.slug];
  const saved = isSaved(`service-${service.slug}`);

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Studio category · Made to measure"
        title={service.name}
        description={service.summary}
        parentCrumb={{ label: "Categories", href: "/categories" }}
        bgImage={visual?.image ?? "/gallery/craft-04.jpg"}
        bgVideo="/video/hero3.mp4"
      />

      <section className="section-wrap py-16 sm:py-24">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E5750] hover:text-[#2F4838]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All categories</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
              Consultation &amp; fitting
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.06]">
              Tailored in person in Saravanampatti.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-[#4F4943]">
              {service.description}
            </p>

            <ul className="mt-8 divide-y divide-[#292522]/12 border-y border-[#292522]/12">
              {service.details.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 py-4 text-[14px]">
                  <span className="font-editorial text-2xl text-[#2F4838] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/book-appointment"
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#2F4838] px-6 text-[13px] font-medium text-white hover:bg-[#223629]"
              >
                <span>Book a Fitting</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={studio.whatsapp}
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
                    id: `service-${service.slug}`,
                    title: service.name,
                    category: "Category",
                    image: visual?.image ?? "/gallery/craft-04.jpg",
                    href: `/categories/${service.slug}`,
                  })
                }
                className={`inline-flex min-h-[46px] items-center gap-2 border px-4 text-[13px] font-medium ${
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

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9DFD1]">
              <StudioImage
                src={visual?.image ?? "/gallery/craft-04.jpg"}
                alt={visual?.imageAlt ?? service.name}
              />
            </div>
            {visual?.caption && (
              <p className="mt-3 text-[12px] text-[#716A63]">{visual.caption}</p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-[#292522]/12 bg-[#EFE7DA]/60 py-16">
        <div className="section-wrap">
          <div className="flex items-end justify-between gap-4 border-b border-[#292522]/15 pb-5">
            <h2 className="font-editorial text-4xl text-[#292522]">From the lookbook</h2>
            <Link
              href="/products"
              className="text-[13px] font-medium text-[#2F4838] underline underline-offset-4 hover:text-[#292522]"
            >
              Open full gallery
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lookbookEntries.map((entry) => (
              <Link key={entry.slug} href={`/products/${entry.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E9DFD1]">
                  <StudioImage
                    src={entry.photo.fallbackSrc}
                    alt={entry.title}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-[12px] text-[#716A63]">{entry.category}</p>
                <h3 className="font-editorial mt-1 text-2xl text-[#292522] group-hover:text-[#2F4838]">
                  {entry.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
