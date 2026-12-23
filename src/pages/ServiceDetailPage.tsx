import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { categoryVisuals } from "@/data/category-visuals";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";
import NotFoundPage from "./NotFoundPage";

type ServicePageProps = {
  slug: string;
};

export default function ServiceDetailPage({ slug }: ServicePageProps) {
  const { isSaved, toggleItem } = useShortlist();
  const service = studioServices.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;

  const visual = categoryVisuals[service.slug];
  const otherServices = studioServices.filter((item) => item.slug !== service.slug).slice(0, 3);
  const saved = isSaved(`service-${service.slug}`);
  const whatsappText = encodeURIComponent(
    `Hello MYTRAS, I would like to enquire about ${service.name}.`,
  );

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Tailoring discipline · Coimbatore"
        title={service.name}
        description={service.summary}
        parentCrumb={{ label: "Services", href: "/services" }}
        bgImage={visual?.image ?? "/gallery/craft-01.jpg"}
        bgVideo="/video/stitch.mp4"
      />

      <section className="section-wrap py-16 sm:py-24">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E5750] transition-colors hover:text-[#2F4838]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all services</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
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

          <div className="space-y-12 lg:col-span-7">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
                Made around you
              </p>
              <h2 className="font-editorial mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.06] text-[#292522]">
                Shaped carefully from first sketch to final pressing.
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-[#4F4943]">
                {service.description}
              </p>
            </div>

            <div className="border-t border-[#292522]/15">
              {service.details.map((detail, index) => (
                <div
                  key={detail}
                  className="flex items-baseline gap-6 border-b border-[#292522]/15 py-5"
                >
                  <span className="font-editorial text-3xl text-[#2F4838] tabular-nums">
                    0{index + 1}
                  </span>
                  <p className="text-[15px] text-[#292522]">{detail}</p>
                </div>
              ))}
            </div>

            {/* Studio Craft Preview Video */}
            <div className="overflow-hidden bg-[#1F1B18]">
              <div className="relative aspect-[16/9]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="/video/stitch-poster.jpg"
                  className="h-full w-full object-cover"
                >
                  <source src="/video/stitch.mp4" type="video/mp4" />
                </video>
              </div>
              <p className="px-5 py-3 text-[12px] text-[#CFC7BC]">
                In-studio tailoring &amp; finishing · First Floor, ARR Complex, Saravanampatti
              </p>
            </div>

            {/* Contiguous Consultation Card */}
            <div className="bg-[#EFE7DA] p-7 sm:p-10">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
                Plan your piece
              </p>
              <h3 className="font-editorial mt-2 text-3xl text-[#292522] sm:text-4xl">
                Discuss {service.name.toLowerCase()} with Sudha
              </h3>
              <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-[#5E5750]">
                Pricing, fabric requirements, and fitting dates are confirmed personally at
                the studio. Payments accepted via {studio.payments.join(" & ")}.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/book-appointment"
                  className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#2F4838] px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#223629]"
                >
                  <span>Arrange a Studio Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`${studio.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#292522]/30 px-5 text-[13px] font-medium text-[#292522] transition-colors hover:border-[#292522]"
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
                      category: "Tailoring Service",
                      image: visual?.image ?? "/gallery/craft-04.jpg",
                      href: `/services/${service.slug}`,
                    })
                  }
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
          </div>
        </div>
      </section>

      <section className="border-t border-[#292522]/12 bg-[#EFE7DA]/55 py-16 sm:py-20">
        <div className="section-wrap">
          <div className="flex items-end justify-between gap-4 border-b border-[#292522]/15 pb-6">
            <h2 className="font-editorial text-4xl text-[#292522]">Also at the studio</h2>
            <Link
              href="/services"
              className="text-[13px] font-medium text-[#2F4838] underline underline-offset-4 hover:text-[#292522]"
            >
              View all seven
            </Link>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {otherServices.map((item) => {
              const img = categoryVisuals[item.slug];
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E9DFD1]">
                    <StudioImage
                      src={img?.image ?? "/gallery/craft-04.jpg"}
                      alt={img?.imageAlt ?? item.name}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="font-editorial mt-4 text-3xl text-[#292522] group-hover:text-[#2F4838]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5E5750]">
                    {item.summary}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
