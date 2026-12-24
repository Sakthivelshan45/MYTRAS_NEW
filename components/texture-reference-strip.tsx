import { UnsplashImage } from "@/components/unsplash-image";
import type { UnsplashPhoto } from "@/lib/unsplash";

type TextureReference = {
  photo: UnsplashPhoto;
  caption: string;
};

type TextureReferenceStripProps = {
  eyebrow: string;
  title: string;
  description: string;
  references: TextureReference[];
};

export function TextureReferenceStrip({
  eyebrow,
  title,
  description,
  references,
}: TextureReferenceStripProps) {
  return (
    <section className="border-y border-[#D3CCBD]/70 bg-[#F8F5EF]">
      <div className="section-wrap grid grid-cols-2 gap-5 py-8 sm:gap-7 sm:py-10 lg:grid-cols-[0.8fr_1fr_1fr] lg:items-end">
        <div className="col-span-2 lg:col-span-1">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#6A6B60]">{description}</p>
        </div>
        {references.map(({ photo, caption }) => (
          <figure key={photo.id}>
            <div className="relative aspect-[1.7] overflow-hidden rounded-sm bg-[#E9DFD1]">
              <UnsplashImage
                className="studio-texture-image object-cover"
                photo={photo}
                sizes="(max-width: 640px) 42vw, (max-width: 1024px) 35vw, 28vw"
              />
              <div aria-hidden="true" className="image-warm-tint absolute inset-0" />
            </div>
            <figcaption className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[#6A6B60]">
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
