import Image from "next/image";
import Link from "next/link";
import { cormorant } from "@/lib/fonts";

const occasions = [
  {
    label: "Designer Blouses",
    href: "/services/custom-blouses",
    image: "/images/img (1).png",
    imageAlt: "Woman wearing a magenta blouse and gold saree",
  },
  {
    label: "Bridal & Festive",
    href: "/services/bridal-and-festive",
    image: "/images/img (2).png",
    imageAlt: "Woman wearing a purple and navy silk saree with gold embroidery",
  },
  {
    label: "Lehengas & Gowns",
    href: "/services/lehengas-and-gowns",
    image: "/images/img (3).png",
    imageAlt: "Woman wearing a lilac and gold saree among flowers",
  },
  {
    label: "Salwar & Chudidar",
    href: "/services/salwar-and-chudidar",
    image: "/images/img (4).png",
    imageAlt: "Child wearing a pink embroidered outfit beside a matching dress on a mannequin",
  },
  {
    label: "Indo-Western",
    href: "/customization",
    image: "/images/new (10).jpeg",
    imageAlt: "Woman wearing a green blouse with a pink and gold skirt",
  },
];

export function OccasionSection() {
  return (
    <section aria-labelledby="occasion-heading" className="bg-[#fbf8f3] py-16 text-[#292522] sm:py-20 lg:py-24">
      <div className="section-wrap">
        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="text-sm font-medium tracking-[0.08em] text-[#2F4838] sm:text-base">
            Dress your story in MYTRAS
          </p>
          <h2
            className={`${cormorant.className} mt-2 text-[clamp(2.75rem,5.5vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#292522]`}
            id="occasion-heading"
          >
            Stitched for every occasion.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#716A63] sm:text-base sm:leading-7">
            Made to your measurements, for the moments that matter.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-5">
          {occasions.map((occasion) => (
            <Link className="group block" href={occasion.href} key={occasion.href}>
              <div className="relative aspect-[2/3] overflow-hidden bg-[#E9DFD1]">
                <Image
                  alt={occasion.imageAlt}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  src={occasion.image}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10"
                />
              </div>
              <span className="mt-3 block text-center text-[0.82rem] font-medium leading-5 text-[#292522] transition-colors group-hover:text-[#2F4838] sm:mt-4 sm:text-sm">
                {occasion.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
