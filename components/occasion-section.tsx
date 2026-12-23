import Image from "next/image";
import Link from "next/link";
import { cormorant } from "@/lib/fonts";

const occasions = [
  {
    label: "Designer Blouses",
    href: "/services/custom-blouses",
    image: "/images/img (1).png",
    imageAlt: "Woman and man wearing coordinated winter outfits",
  },
  {
    label: "Bridal & Festive",
    href: "/services/bridal-and-festive",
    image: "/images/img (2).png",
    imageAlt: "Women wearing traditional outfits at a celebration",
  },
  {
    label: "Lehengas & Gowns",
    href: "/services/lehengas-and-gowns",
    image: "/images/img (3).png",
    imageAlt: "Woman wearing a navy saree with a gold-embroidered blouse",
  },
  {
    label: "Salwar & Chudidar",
    href: "/services/salwar-and-chudidar",
    image: "/images/img (4).png",
    imageAlt: "Woman wearing an ivory embroidered occasion gown",
  },
];

export function OccasionSection() {
  return (
    <section aria-labelledby="occasion-heading" className="bg-[#fbf8f3] py-16 text-[#292522] sm:py-20 lg:py-24">
      <div className="section-wrap">
        <header className="mb-9 text-center sm:mb-12">
          <h2
            className={`${cormorant.className} text-3xl font-medium uppercase leading-tight tracking-[0.12em] sm:text-4xl lg:text-5xl`}
            id="occasion-heading"
          >
            Stitched for every occasion
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#716A63] sm:text-base">
            Made to your measurements, for the moments that matter.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {occasions.map((occasion) => (
            <Link className="group block" href={occasion.href} key={occasion.href}>
              <div className="relative aspect-[2/3] overflow-hidden bg-[#E9DFD1]">
                <Image
                  alt={occasion.imageAlt}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  src={occasion.image}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10"
                />
              </div>
              <span className="mt-3 block text-center text-[0.62rem] font-semibold uppercase tracking-[0.14em] sm:mt-4 sm:text-xs">
                {occasion.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
