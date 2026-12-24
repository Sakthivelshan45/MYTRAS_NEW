import Link from "next/link";

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel?: string;
  parentCrumb?: { label: string; href: string };
  bgImage?: string;
  bgVideo?: string;
}

export function PageHeading({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  parentCrumb,
  bgImage = "/gallery/craft-02.jpg",
  bgVideo,
}: PageHeadingProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#1A1614] pt-28 text-[#F8F5EF] sm:pt-36">
      {/* Ambient video or editorial photography backdrop */}
      {bgVideo ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={bgImage}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-[0.38]"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
      ) : (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-[0.28]"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#171311]/78 via-[#1A1614]/70 to-[#1A1614]"
      />

      <div className="section-wrap pb-14 pt-8 sm:pb-20 sm:pt-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[0.72rem] tracking-[0.06em] text-[#D8CEC1]/85"
        >
          <Link
            className="transition-colors hover:text-white"
            href="/"
          >
            Home
          </Link>
          {parentCrumb && (
            <>
              <span aria-hidden="true" className="text-[#D4B27E]">
                /
              </span>
              <Link
                className="transition-colors hover:text-white"
                href={parentCrumb.href}
              >
                {parentCrumb.label}
              </Link>
            </>
          )}
          <span aria-hidden="true" className="text-[#D4B27E]">
            /
          </span>
          <span className="text-[#F8F5EF]">{breadcrumbLabel ?? title}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[0.72rem] font-medium tracking-[0.18em] text-[#D4B27E]">
              {eyebrow}
            </p>
            <h1 className="font-editorial mt-3 text-[clamp(2.9rem,6vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#F8F5EF]">
              {title}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-[14.5px] leading-[1.75] text-[#E6DDD0]/90">
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4B27E]/50 to-transparent" />
    </section>
  );
}
