import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import { ClientReviews } from "@/components/client-reviews";
import { BlouseAnnotations } from "@/components/blouse-annotations";
import { LandingHero } from "@/components/landing-hero";
import { OccasionFilm } from "@/components/occasion-film";
import { OccasionSection } from "@/components/occasion-section";
import { ShopByColor } from "@/components/ShopByColor";
import { SplashIntro } from "@/components/splash-intro";
import { StudioCta } from "@/components/studio-cta";
import { StudioFaq } from "@/components/studio-faq";
import { cormorant } from "@/lib/fonts";
import { studio } from "@/data/studio";

const collections = [
  {
    number: "01",
    name: "Designer blouses",
    description: "A considered silhouette, shaped to complement your saree and your own sense of style.",
    image: "/images/IMG (9).png",
    imageAlt: "A woman wearing a red silk saree with gold embroidery",
    href: "/services/custom-blouses",
  },
  {
    number: "02",
    name: "Bridal & occasion",
    description: "Personal pieces for the ceremonies and celebrations you will remember.",
    image: "/images/new (3).jpg",
    imageAlt: "A couple dressed for a wedding celebration",
    href: "/services/bridal-and-festive",
  },
  {
    number: "03",
    name: "Custom tailoring",
    description: "Made-to-measure garments, thoughtfully fitted from first conversation to final stitch.",
    image: "/images/new (10).jpeg",
    imageAlt: "A woman wearing an emerald and rose silk saree",
    href: "/customization",
  },
];

export default function HomePage() {
  return (
    <div className={`home-page ${cormorant.variable}`}>
      <SplashIntro />
      <LandingHero />

      <section aria-label="Studio details" className="studio-measurement-strip">
        <div className="section-wrap relative z-10 grid gap-2 pb-5 pt-6 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-[#716A63] sm:grid-cols-3 sm:items-center">
          <span className="flex items-center gap-2"><MapPin aria-hidden="true" className="text-[#2F4838]" size={15} /> Saravanampatti · Coimbatore</span>
          <span className="sm:text-center">One-to-one with designer Sudha</span>
          <a className="flex items-center gap-2 sm:justify-end" href={studio.justdial} rel="noreferrer" target="_blank">
            <span aria-label="5 out of 5 stars" className="flex text-[#B18A55]">
              {Array.from({ length: 5 }, (_, index) => <Star aria-hidden="true" fill="currentColor" key={index} size={12} />)}
            </span>
            5.0 · 65+ reviews <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </section>

      <OccasionSection />
      <OccasionFilm />
      <ShopByColor />

      <section className="bg-[#F8F5EF] py-20 sm:py-28" id="discover">
        <div className="section-wrap">
          <header className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#2F4838]">A personal kind of luxury</p>
            <h2 className="font-editorial mt-5 text-[clamp(3.5rem,6.5vw,6.5rem)] leading-[0.86] tracking-[-0.035em] text-[#292522]">
              Your story,
              <br />
              <span className="italic text-[#2F4838]">in every stitch.</span>
            </h2>
          </header>
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-20">
            <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
              <p className="text-sm leading-7 text-[#716A63] sm:text-base">
                At MYTRAS, every piece begins with listening. Together, you and designer Sudha shape your fabric into something personal, beautifully fitted and made for the way you want to feel.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#716A63] sm:text-base">
                From choosing a silhouette to the final fitting, we consider your fabric,
                occasion, and the details that matter to you—so the finished piece feels
                entirely your own.
              </p>
              <Link className="mt-8 inline-flex items-center gap-3 border-b border-[#292522]/40 pb-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#292522] transition-colors hover:text-[#2F4838]" href="/about">
                Meet the studio <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>
            <figure className="relative ml-auto w-full max-w-[48rem]">
              <div className="relative aspect-[1.4] overflow-hidden bg-[#E9DFD1]">
                <Image
                  alt="Bride in an ivory embroidered blouse with soft natural light and understated styling"
                  className="object-cover object-[62%_center]"
                  fill
                  sizes="(max-width: 1024px) 90vw, 58vw"
                  src="/images/new (7).jpg"
                />
              </div>
              <figcaption className="mt-3 flex justify-between text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#716A63]">
                <span>Made for your moment</span>
                <span>MYTRAS · Coimbatore</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="collections-heading"
        className="bg-[#E9DFD1] py-20 sm:py-28"
        id="collections"
      >
        <div className="section-wrap">
          <header className="mx-auto max-w-2xl text-center">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#2F4838]">
              Explore MYTRAS
            </p>
            <h2
              className="font-editorial mt-3 text-[clamp(3.25rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.025em] text-[#292522]"
              id="collections-heading"
            >
              Made around you.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-[#716A63] sm:text-base">
              Thoughtful pieces for your celebrations, your wardrobe, and everything that feels like you.
            </p>
            <Link
              className="mt-6 inline-flex items-center gap-2 border-b border-[#2F4838]/50 pb-1 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[#2F4838] transition-colors hover:border-[#292522] hover:text-[#292522]"
              href="/services"
            >
              Explore all services <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </header>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6 lg:mt-16 lg:gap-8">
            {collections.map((collection) => (
              <Link
                className="group block"
                href={collection.href}
                key={collection.number}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#d1c2b1]">
                  <Image
                    alt={collection.imageAlt}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    fill
                    sizes="(max-width: 768px) 90vw, (max-width: 1024px) 30vw, 28vw"
                    src={collection.image}
                  />
                </div>
                <div className="mt-5 border-t border-[#292522]/20 pt-4">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[#2F4838]">
                    Collection {collection.number}
                  </p>
                  <h3 className="font-editorial mt-2 text-3xl leading-none text-[#292522] sm:text-4xl">
                    {collection.name}
                  </h3>
                  <p className="mt-3 max-w-sm text-xs leading-6 text-[#716A63]">
                    {collection.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-[#2F4838]">
                    Explore <ArrowRight aria-hidden="true" size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BlouseAnnotations />

      <ClientReviews />

      <section
        aria-labelledby="client-visit-heading"
          className="bg-[#F8F5EF] py-16 text-[#292522] sm:py-24"
        id="visit"
      >
          <div className="section-wrap">
            <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
              <figure className="relative aspect-[4/3] overflow-hidden bg-[#E9DFD1] lg:aspect-[5/4]">
                <Image
                  alt="Hands guiding fabric under a sewing machine at the studio worktable"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 90vw, 52vw"
                  src="/gallery/craft-03.jpg"
                />
                <figcaption className="absolute bottom-0 left-0 bg-[#F8F5EF] px-4 py-3 text-xs text-[#51463A]">
                  Inside the MYTRAS workroom
                </figcaption>
              </figure>

              <div className="max-w-xl py-2 lg:py-8">
                <p className="text-sm text-[#2F4838]">A note from our clients</p>
                <h2
                  className="font-editorial mt-4 text-[clamp(3rem,5.5vw,5rem)] leading-[0.92] tracking-[-0.025em] text-[#292522]"
                  id="client-visit-heading"
                >
                  Good work is felt.
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-7 text-[#716A63] sm:text-base">
                  Bring your fabric, a reference, or simply an idea. Meet Sudha for a one-to-one consultation at the Saravanampatti studio.
                </p>

                <dl className="mt-7 divide-y divide-[#292522]/20 border-y border-[#292522]/20">
                  <div className="grid gap-1 py-4 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-4">
                    <dt className="text-sm font-medium text-[#2F4838]">Address</dt>
                    <dd className="text-sm leading-6 text-[#292522]">{studio.shortAddress}</dd>
                    <a className="text-sm text-[#2F4838] underline underline-offset-4" href={studio.map} rel="noreferrer" target="_blank">
                      Directions <ArrowUpRight aria-hidden="true" className="inline" size={13} />
                    </a>
                  </div>
                  <div className="grid gap-1 py-4 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-4">
                    <dt className="text-sm font-medium text-[#2F4838]">Studio hours</dt>
                    <dd>
                      <p className="text-sm leading-6 text-[#292522]">{studio.hours}</p>
                      <p className="mt-1 text-xs leading-5 text-[#716A63]">{studio.hoursNote}</p>
                    </dd>
                  </div>
                </dl>

                <Link
                  className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-[2px] bg-[#722F43] px-6 text-sm font-semibold text-white"
                  href="/book-appointment"
                >
                  Arrange a studio visit <ArrowRight aria-hidden="true" size={14} />
                </Link>
              </div>
            </div>

            <figure className="mt-14 border-y border-[#292522]/20 py-7 sm:mt-16 sm:py-9">
              <blockquote className="font-editorial max-w-5xl text-[clamp(1.8rem,3.5vw,3rem)] italic leading-[1.18] text-[#292522]">
                “Blouse stitching was amazing and it fit well both for me and my mom. No pulling at the shoulders, no second alteration needed. I’m really glad we chose Sudha.”
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-sm">
                <cite className="not-italic text-[#51463A]">Priya Ramesh · Saravanampatti</cite>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="inline-flex items-center gap-2 text-[#51463A]">
                    <span aria-label="5 out of 5 stars" className="inline-flex text-[#B18A55]">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star aria-hidden="true" fill="currentColor" key={index} size={13} />
                      ))}
                    </span>
                    5.0
                  </span>
                  <a className="text-[#2F4838] underline underline-offset-4" href={studio.googleBusiness} rel="noreferrer" target="_blank">
                    Google reviews <ArrowUpRight aria-hidden="true" className="inline" size={13} />
                  </a>
                  <a className="text-[#2F4838] underline underline-offset-4" href={studio.justdial} rel="noreferrer" target="_blank">
                    Justdial <ArrowUpRight aria-hidden="true" className="inline" size={13} />
                  </a>
                </div>
              </figcaption>
            </figure>
        </div>
      </section>

      <StudioFaq />
      <StudioCta />
    </div>
  );
}
