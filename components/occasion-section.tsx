import Image from "next/image";
import Link from "next/link";
import { cormorant } from "@/lib/fonts";

const occasions = [
  {
    label: "Designer Blouses",
    href: "/services/custom-blouses",
    image: "/images/img (1).png",
<<<<<<< HEAD
    imageAlt: "Woman wearing a magenta blouse and gold saree",
=======
    imageAlt: "Woman and man wearing coordinated winter outfits",
>>>>>>> origin/main
  },
  {
    label: "Bridal & Festive",
    href: "/services/bridal-and-festive",
    image: "/images/img (2).png",
<<<<<<< HEAD
    imageAlt: "Woman wearing a purple and navy silk saree with gold embroidery",
=======
    imageAlt: "Women wearing traditional outfits at a celebration",
>>>>>>> origin/main
  },
  {
    label: "Lehengas & Gowns",
    href: "/services/lehengas-and-gowns",
    image: "/images/img (3).png",
<<<<<<< HEAD
    imageAlt: "Woman wearing a lilac and gold saree among flowers",
=======
    imageAlt: "Woman wearing a navy saree with a gold-embroidered blouse",
>>>>>>> origin/main
  },
  {
    label: "Salwar & Chudidar",
    href: "/services/salwar-and-chudidar",
    image: "/images/img (4).png",
<<<<<<< HEAD
    imageAlt: "Child wearing a pink embroidered outfit beside a matching dress on a mannequin",
  },
  {
    label: "Indo-Western",
    href: "/customization",
    image: "/images/new (10).jpeg",
    imageAlt: "Woman wearing a green blouse with a pink and gold skirt",
=======
    imageAlt: "Woman wearing an ivory embroidered occasion gown",
>>>>>>> origin/main
  },
];

export function OccasionSection() {
  return (
    <section aria-labelledby="occasion-heading" className="bg-[#fbf8f3] py-16 text-[#292522] sm:py-20 lg:py-24">
      <div className="section-wrap">
<<<<<<< HEAD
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
=======
        <header className="mb-9 text-center sm:mb-12">
          <h2
            className={`${cormorant.className} text-3xl font-medium uppercase leading-tight tracking-[0.12em] sm:text-4xl lg:text-5xl`}
            id="occasion-heading"
          >
            Stitched for every occasion
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#716A63] sm:text-base">
>>>>>>> origin/main
            Made to your measurements, for the moments that matter.
          </p>
        </header>

<<<<<<< HEAD
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-5">
=======
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
>>>>>>> origin/main
          {occasions.map((occasion) => (
            <Link className="group block" href={occasion.href} key={occasion.href}>
              <div className="relative aspect-[2/3] overflow-hidden bg-[#E9DFD1]">
                <Image
                  alt={occasion.imageAlt}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  fill
<<<<<<< HEAD
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
=======
                  sizes="(min-width: 1024px) 25vw, 50vw"
>>>>>>> origin/main
                  src={occasion.image}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10"
                />
              </div>
<<<<<<< HEAD
              <span className="mt-3 block text-center text-[0.82rem] font-medium leading-5 text-[#292522] transition-colors group-hover:text-[#2F4838] sm:mt-4 sm:text-sm">
=======
              <span className="mt-3 block text-center text-[0.62rem] font-semibold uppercase tracking-[0.14em] sm:mt-4 sm:text-xs">
>>>>>>> origin/main
                {occasion.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
