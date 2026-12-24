import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { collectionCategories } from "@/data/collection-categories";
import { studio } from "@/data/studio";
import { scrollToPageTop } from "../shims/next-navigation";
import NotFoundPage from "./NotFoundPage";

type CollectionCategoryPageProps = {
  slug: string;
};

type CategoryPhotoProps = {
  src: string;
  alt: string;
  missing: boolean;
  onError: () => void;
  className?: string;
  priority?: boolean;
};

function CategoryPhoto({
  src,
  alt,
  missing,
  onError,
  className = "object-cover",
  priority = false,
}: CategoryPhotoProps) {
  if (missing) {
    return <div aria-label={alt} className="absolute inset-0 bg-[#E9DFD1]" role="img" />;
  }

  return (
    <Image
      alt={alt}
      className={className}
      fill
      onError={onError}
      priority={priority}
      sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 33vw"
      src={src}
    />
  );
}

export default function CollectionCategoryPage({ slug }: CollectionCategoryPageProps) {
  const category = collectionCategories.find((item) => item.slug === slug);
  const galleryLength = category?.galleryImages.length ?? 0;
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [failedSources, setFailedSources] = useState<Set<string>>(() => new Set());
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const activePhoto =
    category && activePhotoIndex !== null
      ? category.galleryImages[activePhotoIndex]
      : null;

  useEffect(() => {
    scrollToPageTop();
  }, [slug]);

  useEffect(() => {
    if (activePhotoIndex === null || galleryLength === 0) {
      galleryTriggerRef.current?.focus();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (event.key === "ArrowRight") {
        setActivePhotoIndex((current) =>
          current === null ? null : (current + 1) % galleryLength,
        );
      } else if (event.key === "ArrowLeft") {
        setActivePhotoIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryLength) % galleryLength,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhotoIndex, galleryLength]);

  if (!category) return <NotFoundPage />;

  function markImageFailed(src: string) {
    setFailedSources((current) => {
      if (current.has(src)) return current;
      return new Set(current).add(src);
    });
  }

  const whatsappHref = `${studio.whatsapp}?text=${encodeURIComponent(
    `Hello MYTRAS, I'd like to discuss ${category.title}.`,
  )}`;

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <header className="section-wrap pt-10 sm:pt-14">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[0.72rem] text-[#716A63]"
        >
          <Link className="hover:text-[#2F4838]" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="hover:text-[#2F4838]" href="/collections">
            Collections
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{category.title}</span>
        </nav>

        <div className="mt-8 max-w-3xl">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#2F4838]">
            MYTRAS · Made to measure
          </p>
          <h1 className="font-editorial mt-3 text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] tracking-[-0.025em] text-[#292522]">
            {category.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#716A63] sm:text-base">
            {category.descriptionLines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </p>
        </div>
      </header>

      <section aria-label={`${category.title} cover`} className="section-wrap pt-8 sm:pt-10">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#E9DFD1] sm:aspect-[16/8]">
          <CategoryPhoto
            alt={category.coverImageAlt}
            className="object-cover"
            missing={failedSources.has(category.coverImage)}
            onError={() => markImageFailed(category.coverImage)}
            priority
            src={category.coverImage}
          />
        </div>
      </section>

      <section aria-labelledby="category-gallery-heading" className="section-wrap py-14 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#292522]/15 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
              A closer look
            </p>
            <h2
              className="font-editorial mt-2 text-4xl leading-none text-[#292522] sm:text-5xl"
              id="category-gallery-heading"
            >
              {category.title} gallery
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#716A63]">
            Select a photograph to view it larger.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {category.galleryImages.map((photo, index) => {
            const missing = failedSources.has(photo.src);

            return (
              <button
                aria-label={`Enlarge photo ${index + 1} in the ${category.title} gallery`}
                className="group relative aspect-[4/5] overflow-hidden bg-[#E9DFD1] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4838] disabled:cursor-default"
                disabled={missing}
                key={photo.src}
                onClick={(event) => {
                  galleryTriggerRef.current = event.currentTarget;
                  setActivePhotoIndex(index);
                }}
                type="button"
              >
                <CategoryPhoto
                  alt={photo.alt}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  missing={missing}
                  onError={() => markImageFailed(photo.src)}
                  src={photo.src}
                />
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-[#EFE7DA] py-14 sm:py-20">
        <div className="section-wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
              Your design, your details
            </p>
            <h2 className="font-editorial mt-3 text-4xl leading-none text-[#292522] sm:text-5xl">
              What can be customised
            </h2>
          </div>
          <ul className="divide-y divide-[#292522]/15 border-y border-[#292522]/15">
            {category.customizations.map((item, index) => (
              <li className="flex items-start gap-4 py-4 text-sm leading-6 text-[#51463A]" key={item}>
                <span className="font-editorial text-2xl leading-none text-[#2F4838]">
                  0{index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="visit-category-heading" className="section-wrap py-14 sm:py-20">
        <div className="flex flex-col gap-7 border-b border-[#292522]/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
              One-to-one with designer Sudha
            </p>
            <h2
              className="font-editorial mt-3 text-4xl leading-none text-[#292522] sm:text-5xl"
              id="visit-category-heading"
            >
              Bring your idea to the studio.
            </h2>
            <p className="mt-4 flex max-w-xl items-start gap-2 text-sm leading-6 text-[#716A63]">
              <MapPin aria-hidden="true" className="mt-1 shrink-0 text-[#2F4838]" size={16} />
              {studio.shortAddress}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-12 items-center gap-2 bg-[#2F4838] px-5 text-sm font-medium text-white transition-colors hover:bg-[#223629] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4838]"
              href="/book-appointment"
            >
              Plan a visit <ArrowRight aria-hidden="true" size={15} />
            </Link>
            <a
              className="inline-flex min-h-12 items-center gap-2 border border-[#292522]/30 px-5 text-sm font-medium text-[#292522] transition-colors hover:border-[#292522] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4838]"
              href={whatsappHref}
              rel="noreferrer"
              target="_blank"
            >
              WhatsApp us <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>

        <nav aria-label="Other collections" className="pt-8">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#716A63]">
            Explore other collections
          </p>
          <ul className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {collectionCategories
              .filter((otherCategory) => otherCategory.slug !== category.slug)
              .map((otherCategory) => (
                <li className="border-t border-[#292522]/15" key={otherCategory.slug}>
                  <Link
                    className="group flex min-h-14 items-center justify-between gap-3 py-3 text-sm text-[#292522] hover:text-[#2F4838] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4838]"
                    href={`/collections/${otherCategory.slug}`}
                  >
                    {otherCategory.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                      size={15}
                    />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </section>

      {activePhoto && (
        <div
          aria-label={`${category.title} photo gallery`}
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171311]/95 p-4 sm:p-8"
          onClick={() => setActivePhotoIndex(null)}
          role="dialog"
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close enlarged photo"
              className="absolute -top-12 right-0 inline-flex size-10 items-center justify-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B27E]"
              onClick={() => setActivePhotoIndex(null)}
              ref={closeButtonRef}
              type="button"
            >
              <X aria-hidden="true" size={22} />
            </button>
            <div className="relative h-[70vh] overflow-hidden bg-[#292522]">
              <CategoryPhoto
                alt={activePhoto.alt}
                className="object-contain"
                missing={failedSources.has(activePhoto.src)}
                onError={() => markImageFailed(activePhoto.src)}
                src={activePhoto.src}
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/80">
              {category.title} · {(activePhotoIndex ?? 0) + 1} / {category.galleryImages.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
