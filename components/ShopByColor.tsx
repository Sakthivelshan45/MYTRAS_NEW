"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { COTTON_COLORS, COTTON_PANTS, type CottonPantColorId } from "@/data/cottonPants";

const WHATSAPP_PHONE = "919677037991";
const WISHLIST_STORAGE_KEY = "mytras-cotton-pants-wishlist";

const formatPrice = new Intl.NumberFormat("en-IN", {
  currency: "INR",
  maximumFractionDigits: 0,
  style: "currency",
});

export function ShopByColor() {
  const [selectedColorId, setSelectedColorId] = useState<CottonPantColorId>(COTTON_COLORS[0].id);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(() => new Set());
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());
  const [isChanging, setIsChanging] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const transitionTimeout = useRef<number | null>(null);
  const selectedColor = COTTON_COLORS.find((color) => color.id === selectedColorId) ?? COTTON_COLORS[0];
  const selectedProducts = COTTON_PANTS.filter((product) => product.color === selectedColorId);

  useEffect(() => {
    try {
      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!savedWishlist) return;

      const parsedWishlist: unknown = JSON.parse(savedWishlist);
      if (!Array.isArray(parsedWishlist)) {
        console.warn("The saved MYTRAS wishlist was not a list of product IDs.");
        return;
      }

      const productIds = new Set(COTTON_PANTS.map((product) => product.id));
      setWishlistIds(new Set(parsedWishlist.filter((id): id is string => typeof id === "string" && productIds.has(id))));
    } catch (error) {
      console.error("Could not load the MYTRAS wishlist from local storage.", error);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimeout.current !== null) {
        window.clearTimeout(transitionTimeout.current);
      }
    };
  }, []);

  function selectColor(colorId: CottonPantColorId) {
    if (colorId === selectedColorId) return;

    if (transitionTimeout.current !== null) {
      window.clearTimeout(transitionTimeout.current);
    }

    setIsChanging(true);
    setSelectedColorId(colorId);
    if (carouselRef.current) carouselRef.current.scrollLeft = 0;
    transitionTimeout.current = window.setTimeout(() => setIsChanging(false), 300);
  }

  function toggleWishlist(productId: string) {
    const nextIds = new Set(wishlistIds);
    if (nextIds.has(productId)) {
      nextIds.delete(productId);
    } else {
      nextIds.add(productId);
    }

    setWishlistIds(nextIds);
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify([...nextIds]));
    } catch (error) {
      console.error("Could not save the MYTRAS wishlist to local storage.", error);
    }

  }

  function scrollCarousel(direction: -1 | 1) {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      behavior: "smooth",
      left: direction * carouselRef.current.clientWidth * 0.8,
    });
  }

  return (
    <section
      aria-labelledby="shop-by-color-heading"
      className="overflow-hidden border-y border-[#292522]/10 bg-[#F8F5EF] py-14 text-[#292522] sm:py-18 lg:py-24"
    >
      <div className="section-wrap grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-12">
<<<<<<< HEAD
        <header className="mx-auto max-w-3xl text-center lg:col-span-2">
=======
        <div className="min-w-0 text-center">
>>>>>>> origin/main
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#2F4838]">The cotton edit</p>
          <h2
            className="mt-2 text-[clamp(2.8rem,5.5vw,4.5rem)] font-bold leading-[0.9] tracking-[-0.065em] text-[#292522]"
            id="shop-by-color-heading"
          >
            Shop by
            <span className="block text-[#2F4838]">Color.</span>
          </h2>
<<<<<<< HEAD
        </header>
        <div className="min-w-0 text-center">
          <p className="mx-auto max-w-xs text-sm leading-6 text-[#716A63]">
=======
          <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#716A63]">
>>>>>>> origin/main
            Thoughtfully cut cotton pants with a soft feel and room to move. Choose a color to find your everyday fit.
          </p>

          <div
            aria-label="Filter cotton pants by color"
            className="mt-7 flex justify-center gap-3 overflow-x-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-2"
            role="group"
          >
            {COTTON_COLORS.map((color) => {
              const isSelected = color.id === selectedColorId;

              return (
                <button
                  aria-label={color.name}
                  aria-pressed={isSelected}
                  className="group flex min-w-[3.1rem] shrink-0 flex-col items-center gap-2 rounded-sm text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4838]"
                  key={color.id}
                  onClick={() => selectColor(color.id)}
                  type="button"
                >
                  <span
                    className={`size-9 rounded-full border border-[#292522]/20 transition-shadow ${
                      isSelected ? "ring-2 ring-[#2F4838] ring-offset-2 ring-offset-[#F8F5EF]" : ""
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                  <span
                    className={`text-[0.62rem] transition-colors ${
                      isSelected ? "font-semibold text-[#292522]" : "text-[#716A63]"
                    }`}
                  >
                    {color.name}
                  </span>
                </button>
              );
            })}
          </div>

          <Link
            className="mt-5 inline-flex rounded-sm text-lg font-semibold text-[#2F4838] underline decoration-[#2F4838]/40 underline-offset-4 transition-colors hover:text-[#223629] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4838]"
            href={`/collections?color=${selectedColor.id}`}
          >
            See All {selectedColor.name}
          </Link>
        </div>

        <div className="min-w-0">
          <div className="mb-4 flex min-h-9 items-center justify-between gap-4 border-b border-[#292522]/15 pb-3">
            <p aria-live="polite" className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#716A63]">
              {selectedColor.name} · Cotton pants
            </p>
            <div className="flex gap-2">
              <button
                aria-label="Scroll products left"
                className="inline-flex size-9 items-center justify-center rounded-full border border-[#292522]/10 bg-white text-[#292522] shadow-sm transition-colors hover:bg-[#E9DFD1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4838]"
                onClick={() => scrollCarousel(-1)}
                type="button"
              >
                <ChevronLeft aria-hidden="true" size={18} />
              </button>
              <button
                aria-label="Scroll products right"
                className="inline-flex size-9 items-center justify-center rounded-full border border-[#292522]/10 bg-white text-[#292522] shadow-sm transition-colors hover:bg-[#E9DFD1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4838]"
                onClick={() => scrollCarousel(1)}
                type="button"
              >
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            </div>
          </div>

          <div
            aria-label={`${selectedColor.name} cotton pants`}
            className={`flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-all duration-300 ease-out motion-reduce:transition-none md:gap-0 ${
              isChanging ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
            }`}
            ref={carouselRef}
            role="region"
          >
            {selectedProducts.map((product) => {
              const isWishlisted = wishlistIds.has(product.id);
              const whatsappMessage = `Hi MYTRAS, I am interested in ${product.name} in ${selectedColor.name}.`;
              const whatsappHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessage)}`;
              const imageFailed = failedImages.has(product.id);

              return (
                <article className="w-[76%] shrink-0 snap-start md:w-1/3 md:pr-4" key={product.id}>
                  <div className="group relative aspect-[4/5] overflow-hidden bg-[#E9DFD1]">
                    {imageFailed ? (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#E9DFD1] via-[#D9C7A5] to-[#C9B8A7] p-5 text-center"
                      >
                        <span className="font-editorial max-w-[13rem] text-2xl italic leading-tight text-[#51463A]">
                          {product.name}
                        </span>
                      </div>
                    ) : (
                      <Image
                        alt={`${selectedColor.name} ${product.name.toLowerCase()}`}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                        fill
                        onError={() => {
                          setFailedImages((current) => new Set(current).add(product.id));
                        }}
                        sizes="(max-width: 640px) 76vw, (max-width: 768px) 48vw, 22vw"
                        src={product.image}
                      />
                    )}
                    <button
                      aria-label={`${isWishlisted ? "Remove from" : "Add to"} wishlist: ${product.name}`}
                      aria-pressed={isWishlisted}
                      className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full border border-[#292522]/10 bg-[#F8F5EF]/90 text-[#292522] transition-colors hover:text-[#2F4838] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4838]"
                      onClick={() => toggleWishlist(product.id)}
                      type="button"
                    >
                      <Heart aria-hidden="true" fill={isWishlisted ? "currentColor" : "none"} size={18} />
                    </button>
                  </div>

                  <div className="pt-3">
                    <h3 className="min-h-10 text-[0.62rem] font-semibold uppercase leading-5 tracking-[0.08em] text-[#292522]">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#292522]">{formatPrice.format(product.price)}</p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span
                        aria-label={selectedColor.name}
                        className="size-3 rounded-full border border-[#292522]/20"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                      <a
                        className="rounded-sm text-[0.62rem] font-medium text-[#2F4838] underline decoration-[#2F4838]/40 underline-offset-4 transition-colors hover:text-[#223629] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4838]"
                        href={whatsappHref}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Enquire on WhatsApp
                      </a>
                    </div>
                    <p className="mt-2 min-h-10 text-[0.68rem] leading-5 text-[#716A63]">{product.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
