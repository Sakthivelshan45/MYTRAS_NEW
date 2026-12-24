import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import { ClientReviews } from "@/components/client-reviews";
<<<<<<< HEAD
import { BlouseAnnotations } from "@/components/blouse-annotations";
=======
>>>>>>> origin/main
import { LandingHero } from "@/components/landing-hero";
import { OccasionFilm } from "@/components/occasion-film";
import { OccasionSection } from "@/components/occasion-section";
import { ShopByColor } from "@/components/ShopByColor";
import { SplashIntro } from "@/components/splash-intro";
import { StudioCta } from "@/components/studio-cta";
import { StudioFaq } from "@/components/studio-faq";
<<<<<<< HEAD
import { cormorant } from "@/lib/fonts";
import { studio } from "@/data/studio";
=======
import { StudioFilm } from "@/components/studio-film";
import { UnsplashImage } from "@/components/unsplash-image";
import { cormorant } from "@/lib/fonts";
import { studio } from "@/data/studio";
import { unsplashPhotos } from "@/lib/unsplash";
>>>>>>> origin/main

const collections = [
  {
    number: "01",
    name: "Designer blouses",
    description: "A considered silhouette, shaped to complement your saree and your own sense of style.",
<<<<<<< HEAD
    image: "/images/IMG (9).png",
    imageAlt: "A woman wearing a red silk saree with gold embroidery",
    href: "/services/custom-blouses",
=======
    image: "/gallery/img1 (4).png",
    imageAlt: "A woman wearing a deep blue saree and embroidered blouse",
    href: "/services/custom-blouses",
    imageClass: "aspect-[4/5]",
>>>>>>> origin/main
  },
  {
    number: "02",
    name: "Bridal & occasion",
    description: "Personal pieces for the ceremonies and celebrations you will remember.",
<<<<<<< HEAD
    image: "/images/new (3).jpg",
    imageAlt: "A couple dressed for a wedding celebration",
    href: "/services/bridal-and-festive",
=======
    image: "/gallery/img1 (1).png",
    imageAlt: "Three women in embroidered occasionwear",
    href: "/services/bridal-and-festive",
    imageClass: "aspect-[4/3] md:aspect-[3/4]",
>>>>>>> origin/main
  },
  {
    number: "03",
    name: "Custom tailoring",
    description: "Made-to-measure garments, thoughtfully fitted from first conversation to final stitch.",
<<<<<<< HEAD
    image: "/images/new (10).jpeg",
    imageAlt: "A woman wearing an emerald and rose silk saree",
    href: "/customization",
=======
    image: "/video/stitch-poster.jpg",
    imageAlt: "Close-up of fabric being stitched under a sewing machine",
    href: "/customization",
    imageClass: "aspect-[4/5]",
  },
];

const reviewHighlights = [
  "Accurate sizing",
  "Neat finishing",
  "Design advice suited to the fabric",
  "Reasonable pricing",
  "On-time delivery",
];

const craftDetails = [
  {
    photo: unsplashPhotos.embroidery,
    caption: "Embroidery texture · Reference",
  },
  {
    photo: unsplashPhotos.studioTools,
    caption: "Sewing tools · Reference",
>>>>>>> origin/main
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
<<<<<<< HEAD
        <div className="section-wrap">
          <header className="mx-auto mb-10 max-w-3xl text-center">
=======
        <div className="section-wrap grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-20">
          <div className="max-w-xl">
>>>>>>> origin/main
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#2F4838]">A personal kind of luxury</p>
            <h2 className="font-editorial mt-5 text-[clamp(3.5rem,6.5vw,6.5rem)] leading-[0.86] tracking-[-0.035em] text-[#292522]">
              Your story,
              <br />
              <span className="italic text-[#2F4838]">in every stitch.</span>
            </h2>
<<<<<<< HEAD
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
=======
            <p className="mt-7 max-w-md text-sm leading-7 text-[#716A63] sm:text-base">
              At MYTRAS, every piece begins with listening. Together, you and designer Sudha shape your fabric into something personal, beautifully fitted and made for the way you want to feel.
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
                src="/gallery/img1 (2).png"
              />
            </div>
            <figcaption className="mt-3 flex justify-between text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#716A63]">
              <span>Made for your moment</span>
              <span>MYTRAS · Coimbatore</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#E9DFD1] py-20 sm:py-28" id="collections">
        <div className="section-wrap">
          <div className="mb-12 grid gap-5 border-b border-[#292522]/15 pb-7 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#2F4838]">Explore MYTRAS</p>
              <h2 className="font-editorial mt-3 text-5xl leading-[0.9] tracking-[-0.025em] text-[#292522] sm:text-7xl">Made around you.</h2>
            </div>
            <Link className="inline-flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[#292522]" href="/services">
              All services <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-12 md:items-start md:gap-6">
            {collections.map((collection, index) => (
              <Link
                className={`group block ${index === 0 ? "md:col-span-5" : index === 1 ? "md:col-span-3 md:mt-20" : "md:col-span-4 md:mt-9"}`}
                href={collection.href}
                key={collection.number}
              >
                <div className={`relative overflow-hidden bg-[#d1c2b1] ${collection.imageClass}`}>
>>>>>>> origin/main
                  <Image
                    alt={collection.imageAlt}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    fill
<<<<<<< HEAD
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
=======
                    sizes="(max-width: 768px) 90vw, 38vw"
                    src={collection.image}
                  />
                </div>
                <div className="flex items-start gap-4 border-b border-[#292522]/20 py-5">
                  <span className="pt-1 text-[0.6rem] font-semibold tracking-[0.14em] text-[#2F4838]">{collection.number}</span>
                  <div>
                    <h3 className="font-editorial text-3xl leading-none text-[#292522] sm:text-4xl">{collection.name}</h3>
                    <p className="mt-3 max-w-sm text-xs leading-6 text-[#716A63]">{collection.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.15em] text-[#2F4838]">
                      Discover <ArrowRight aria-hidden="true" size={13} />
                    </span>
                  </div>
>>>>>>> origin/main
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

<<<<<<< HEAD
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
=======
      <section className="bg-[#292522] py-16 text-[#F8F5EF] sm:py-24" id="craft">
        <div className="section-wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div className="max-w-xl">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#D4B27E]">The art of making</p>
            <h2 className="font-editorial mt-5 text-[clamp(3.5rem,6vw,6.25rem)] leading-[0.86] tracking-[-0.03em]">
              Thoughtful
              <br />
              <span className="italic text-[#E9DFD1]">by design.</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/70">
              Fabric, finish and fit are considered together. Sudha guides every detail, from the first sketch to the final fitting at the studio.
            </p>
            <Link className="mt-8 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-[0.64rem] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:text-[#E9DFD1]" href="/customization">
              See how custom tailoring works <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
          <div>
            <StudioFilm />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {craftDetails.map(({ photo, caption }) => (
                <figure key={photo.id}>
                  <div className="relative aspect-[1.65] overflow-hidden rounded-sm bg-[#E9DFD1]">
                    <UnsplashImage
                      className="studio-texture-image object-cover"
                      photo={photo}
                      sizes="(max-width: 640px) 44vw, (max-width: 1024px) 38vw, 28vw"
                    />
                    <div aria-hidden="true" className="image-warm-tint absolute inset-0" />
                  </div>
                  <figcaption className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[#F8F5EF]/65">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClientReviews />

      <section className="relative isolate overflow-hidden bg-[#F8F5EF] py-20 sm:py-28" id="visit">
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.12] blur-[2px]">
          <UnsplashImage
            decorative
            className="object-cover"
            photo={unsplashPhotos.silk}
            sizes="100vw"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[#F8F5EF]/80" />
        <div className="section-wrap relative z-10 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#2F4838]">A note from our clients</p>
            <h2 className="font-editorial mt-4 text-5xl leading-[0.9] text-[#292522] sm:text-6xl">Good work is felt.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#716A63]">
              MYTRAS is rated 5.0 across Google and Justdial, with more than 65 reviews. Clients often mention the fit, finishing and thoughtful design advice.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-x-6 border-y border-[#292522]/15 py-2">
              {reviewHighlights.map((highlight) => (
                <li className="border-b border-[#292522]/10 py-3 text-xs leading-5 text-[#292522] last:border-0 even:border-0" key={highlight}>
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#2F4838]">
              <a className="inline-flex items-center gap-2" href={studio.googleBusiness} rel="noreferrer" target="_blank">Google reviews <ArrowUpRight aria-hidden="true" size={13} /></a>
              <a className="inline-flex items-center gap-2" href={studio.justdial} rel="noreferrer" target="_blank">Justdial <ArrowUpRight aria-hidden="true" size={13} /></a>
            </div>
          </div>

          <div className="bg-[#E9DFD1] p-6 sm:p-10 lg:p-12">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[#2F4838]">Your visit, at your pace</p>
            <h2 className="font-editorial mt-4 max-w-xl text-[clamp(3rem,5vw,5.25rem)] leading-[0.88] text-[#292522]">Let’s make something personal.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#716A63]">
              Bring your fabric, a reference or simply an idea. Meet Sudha for a one-to-one consultation at our Saravanampatti studio.
            </p>
            <div className="mt-8 grid gap-5 border-t border-[#292522]/15 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#2F4838]">Visit us</p>
                <p className="mt-2 text-xs leading-6 text-[#292522]">{studio.shortAddress}</p>
                <a className="mt-3 inline-flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#2F4838]" href={studio.map} rel="noreferrer" target="_blank">
                  Directions <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              </div>
              <div>
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#2F4838]">Studio hours</p>
                <p className="mt-2 text-xs leading-6 text-[#292522]">{studio.hours}</p>
                <p className="mt-1 text-xs text-[#716A63]">Sunday · Closed</p>
                <p className="mt-2 text-[0.65rem] leading-5 text-[#716A63]">{studio.hoursNote}</p>
              </div>
            </div>
            <Link className="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#2F4838] px-6 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#223629]" href="/book-appointment">
              Arrange a studio visit <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
>>>>>>> origin/main
        </div>
      </section>

      <StudioFaq />
      <StudioCta />
    </div>
  );
}
