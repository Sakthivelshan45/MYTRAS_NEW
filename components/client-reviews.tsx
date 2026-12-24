import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star, X } from "lucide-react";
import { studio } from "@/data/studio";

interface SampleReview {
  id: string;
  name: string;
  area: string;
  garment: string;
  date: string;
  rating: number;
  text: string;
  photo: string;
  photoAlt: string;
  source: "Google" | "Justdial";
}

const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: "rev-01",
    name: "Priya Ramesh",
    area: "Saravanampatti",
    garment: "Custom Blouse",
    date: "Feb 2026",
    rating: 5,
    text: "Blouse stitching was amazing and it fit well both for me and my mom. No pulling at the shoulders, no second alteration needed. I’m really glad we chose Sudha.",
    photo: "/gallery/hero (1).png",
    photoAlt: "Priya wearing a custom-fitted silk saree blouse",
    source: "Justdial",
  },
  {
    id: "rev-02",
    name: "Anitha Karthik",
    area: "Peelamedu",
    garment: "Bridal Muhurtham Blouse",
    date: "Jan 2026",
    rating: 5,
    text: "Gave my kanjeevaram saree just two weeks before the wedding. Sudha suggested a clean temple-border back neck instead of something heavy, and everyone asked where I got it stitched.",
    photo: "/gallery/hero (2).png",
    photoAlt: "Anitha in a bridal silk saree and tailored blouse",
    source: "Google",
  },
  {
    id: "rev-03",
    name: "Divya Subramanian",
    area: "Thudiyalur",
    garment: "Aari Work Blouse",
    date: "Jan 2026",
    rating: 5,
    text: "The thread work matched my border shade almost exactly. Very neat finishing inside the lining too, which makes wearing it all day during a function so comfortable.",
    photo: "/gallery/hero (3).png",
    photoAlt: "Divya wearing an embroidered festive blouse",
    source: "Google",
  },
  {
    id: "rev-04",
    name: "Kavya Natarajan",
    area: "RS Puram",
    garment: "Festive Lehenga",
    date: "Dec 2025",
    rating: 5,
    text: "I took my own raw silk fabric and a rough sketch. They got the waist pleats and fall spot on on the very first trial. Delivered a full day before our reception.",
    photo: "/gallery/hero (4).png",
    photoAlt: "Kavya in a custom festive silk outfit",
    source: "Google",
  },
  {
    id: "rev-05",
    name: "Meenakshi Sundaram",
    area: "Kalapatti",
    garment: "Mother & Daughter Set",
    date: "Dec 2025",
    rating: 5,
    text: "Got matching pattu pavadai for my daughter and a silk blouse for myself. Prices were very fair compared to bigger boutiques, and both outfits fit properly.",
    photo: "/gallery/hero (5).png",
    photoAlt: "Meenakshi in a classic South Indian silk ensemble",
    source: "Justdial",
  },
  {
    id: "rev-06",
    name: "Sowmya Venkatesh",
    area: "Vadavalli",
    garment: "Salwar & Chudidar",
    date: "Nov 2025",
    rating: 5,
    text: "Finally found a studio near KCT where chudidar sleeves and neckline measurements are actually noted down carefully. Been back three times now for office cotton sets.",
    photo: "/gallery/hero (6).png",
    photoAlt: "Sowmya wearing tailored ethnic attire",
    source: "Google",
  },
  {
    id: "rev-07",
    name: "Nandhini Prakash",
    area: "Sai Baba Colony",
    garment: "Bridal & Festive Wear",
    date: "Nov 2025",
    rating: 5,
    text: "Really calm experience sitting down with Sudha. She listened to what I wasn’t comfortable wearing and gave simple, flattering ideas that suited the saree weight.",
    photo: "/gallery/img1 (1).png",
    photoAlt: "Nandhini and family in embroidered occasion wear",
    source: "Google",
  },
  {
    id: "rev-08",
    name: "Lakshmi Narayanan",
    area: "Gandhipuram",
    garment: "Ivory Saree Blouse",
    date: "Oct 2025",
    rating: 5,
    text: "Brought an heirloom ivory saree that I was nervous about cutting into. The finish around the neckline and hooks is spotless. Definitely my go-to tailor in Coimbatore.",
    photo: "/gallery/img1 (2).png",
    photoAlt: "Lakshmi in an ivory embroidered blouse",
    source: "Justdial",
  },
  {
    id: "rev-09",
    name: "Shruti Balaji",
    area: "Chinnavedampatti",
    garment: "Alteration & Refit",
    date: "Oct 2025",
    rating: 5,
    text: "Had an old silk blouse altered for my cousin’s engagement. You couldn’t even tell where it was taken in. Polite staff and zero rushing.",
    photo: "/gallery/img1 (3).png",
    photoAlt: "Shruti wearing a neatly fitted festive saree blouse",
    source: "Google",
  },
  {
    id: "rev-10",
    name: "Deepika Mohan",
    area: "Vilankurichi",
    garment: "Designer Back Neck",
    date: "Sep 2025",
    rating: 5,
    text: "Loved how clean the deep-back blouse turned out—doesn’t slide off the shoulder at all even without tight dori ties. Worth the drive to Saravanampatti.",
    photo: "/gallery/img1 (4).png",
    photoAlt: "Deepika wearing a deep blue saree and designer blouse",
    source: "Google",
  },
];

// Duplicate array seamlessly so the horizontal track wraps smoothly left-to-right
const TRACK_REVIEWS = [...SAMPLE_REVIEWS, ...SAMPLE_REVIEWS];

function CompactStars({ count }: { count: number }) {
  return (
    <span aria-label={`${count} out of 5 stars`} className="inline-flex items-center gap-0.5 text-[#B18A55]">
      {Array.from({ length: 5 }, (_, idx) => (
        <Star
          aria-hidden="true"
          key={idx}
          size={12}
          fill={idx < count ? "currentColor" : "none"}
          strokeWidth={1.6}
        />
      ))}
    </span>
  );
}

export function ClientReviews() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const hoveringRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const dragMovedRef = useRef(false);
  const posRef = useRef(0);
  const manualPauseUntilRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [visibleIndex, setVisibleIndex] = useState(0);

  // Sync manual play/pause flag to animation ref
  useEffect(() => {
    pausedRef.current = !isPlaying;
  }, [isPlaying]);

  // Smooth Left -> Right continuous glide loop using a float accumulator
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsPlaying(false);
      pausedRef.current = true;
    }

    const initScroll = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0 && posRef.current === 0) {
        posRef.current = halfWidth;
        el.scrollLeft = halfWidth;
      }
    };

    initScroll();
    const timer = window.setTimeout(initScroll, 250);

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42; // calm luxury editorial drift (left -> right)

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const current = trackRef.current;
      if (current) {
        const half = current.scrollWidth / 2;
        if (half > 0 && posRef.current === 0) {
          posRef.current = half;
          current.scrollLeft = half;
        }

        const allowAuto =
          !pausedRef.current &&
          !hoveringRef.current &&
          !draggingRef.current &&
          now > manualPauseUntilRef.current &&
          half > 0;

        if (allowAuto) {
          posRef.current -= speedPxPerSec * dt;
          if (posRef.current <= 1) {
            posRef.current += half;
          }
          current.scrollLeft = posRef.current;
        } else if (!draggingRef.current && now > manualPauseUntilRef.current) {
          posRef.current = current.scrollLeft;
        }

        if (half > 0) {
          const normalized = ((current.scrollLeft % half) + half) % half;
          const approxIndex =
            Math.round((normalized / half) * SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length;
          setVisibleIndex((prev) => (prev === approxIndex ? prev : approxIndex));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Keyboard navigation when modal is open
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % SAMPLE_REVIEWS.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const stepTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const step = window.innerWidth >= 640 ? 416 : 336;
    manualPauseUntilRef.current = performance.now() + 850;

    // Ensure seamless wrap before smooth scroll
    if (direction === "prev" && el.scrollLeft < step) {
      el.scrollLeft += half;
      posRef.current = el.scrollLeft;
    } else if (direction === "next" && el.scrollLeft > half + step) {
      el.scrollLeft -= half;
      posRef.current = el.scrollLeft;
    }

    const target = Math.max(0, el.scrollLeft + (direction === "prev" ? -step : step));
    posRef.current = target;
    el.scrollTo({
      left: target,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = e.clientX;
    startScrollRef.current = el.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    const half = el.scrollWidth / 2;
    let next = startScrollRef.current - dx;
    if (next <= 0) next += half;
    if (next >= half * 2 - el.clientWidth) next -= half;
    el.scrollLeft = next;
    posRef.current = next;
  };

  const handlePointerEnd = () => {
    draggingRef.current = false;
  };

  const activeReview = activeIndex !== null ? SAMPLE_REVIEWS[activeIndex] : null;

  return (
    <section
      aria-labelledby="client-reviews-heading"
      className="overflow-hidden border-y border-[#292522]/10 bg-[#EFE7DA] py-20 text-[#292522] sm:py-24"
      id="reviews"
    >
      {/* Clean Editorial Header */}
      <div className="section-wrap">
<<<<<<< HEAD
        <div className="flex flex-col items-center gap-6 border-b border-[#292522]/15 pb-7 text-center">
          <div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#2F4838]">
=======
        <div className="flex flex-col justify-between gap-6 border-b border-[#292522]/15 pb-7 md:flex-row md:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#2F4838]">
>>>>>>> origin/main
              <span>Client diary</span>
              <span aria-hidden="true" className="text-[#B18A55]">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums text-[#5E5750]">
                <CompactStars count={5} />
                5.0 across 66+ reviews
              </span>
            </div>
            <h2
              id="client-reviews-heading"
              className="font-editorial mt-3 text-[clamp(2.6rem,4.8vw,4.35rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#292522]"
            >
              Worn by our clients.
            </h2>
          </div>

<<<<<<< HEAD
          <div className="flex flex-wrap items-center justify-center gap-5">
=======
          <div className="flex flex-wrap items-center gap-5">
>>>>>>> origin/main
            <span className="text-[12px] font-medium tabular-nums text-[#5E5750]">
              {String(visibleIndex + 1).padStart(2, "0")} / {String(SAMPLE_REVIEWS.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepTrack("prev")}
                aria-label="Scroll reviews left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292522]/25 bg-[#FBF8F3] text-[#292522] transition-colors hover:border-[#2F4838] hover:bg-[#2F4838] hover:text-white"
              >
                <ArrowLeft aria-hidden="true" size={16} />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "Pause automatic scrolling" : "Play automatic scrolling"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292522]/25 bg-[#FBF8F3] text-[#292522] transition-colors hover:border-[#2F4838] hover:bg-[#2F4838] hover:text-white"
              >
                {isPlaying ? <Pause aria-hidden="true" size={14} /> : <Play aria-hidden="true" size={14} className="translate-x-[1px]" />}
              </button>
              <button
                type="button"
                onClick={() => stepTrack("next")}
                aria-label="Scroll reviews right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292522]/25 bg-[#FBF8F3] text-[#292522] transition-colors hover:border-[#2F4838] hover:bg-[#2F4838] hover:text-white"
              >
                <ArrowRight aria-hidden="true" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Left-to-Right Draggable Editorial Review Track */}
      <div
        className="relative mt-10 select-none"
        onMouseEnter={() => {
          hoveringRef.current = true;
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
          draggingRef.current = false;
        }}
        onFocus={() => {
          hoveringRef.current = true;
        }}
        onBlur={() => {
          hoveringRef.current = false;
        }}
      >
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="reviews-track flex cursor-grab gap-6 overflow-x-auto px-6 pb-4 active:cursor-grabbing sm:px-10"
        >
          {TRACK_REVIEWS.map((review, idx) => {
            const realIndex = idx % SAMPLE_REVIEWS.length;
            return (
              <article
                key={`${review.id}-${idx}`}
                className="group flex w-[312px] shrink-0 flex-col border border-[#292522]/10 bg-[#FBF8F3] transition-shadow duration-300 hover:shadow-[0_20px_48px_-30px_rgba(31,27,24,0.35)] sm:w-[392px]"
              >
                {/* Reviewer Portrait Photo */}
                <button
                  type="button"
                  onClick={() => {
                    if (!dragMovedRef.current) setActiveIndex(realIndex);
                  }}
                  aria-label={`Read full review by ${review.name}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#E5DACB] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F4838]"
                >
                  <img
                    src={review.photo}
                    alt={review.photoAlt}
                    draggable={false}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                {/* Grounded Review Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <CompactStars count={review.rating} />
                      <span className="text-[11px] font-medium tracking-[0.04em] text-[#716A63]">
                        {review.garment}
                      </span>
                    </div>
                    <p className="mt-4 text-[14px] leading-[1.68] text-[#2E2925]">
                      {review.text}
                    </p>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#292522]/10 pt-4">
                    <div>
                      <p className="font-editorial text-[1.35rem] font-normal leading-none text-[#292522]">
                        {review.name}
                      </p>
                      <p className="mt-1 text-[11px] text-[#716A63]">
                        {review.area} · {review.date}
                      </p>
                    </div>
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2F4838]">
                      {review.source}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Links */}
      <div className="section-wrap mt-6 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#5E5750]">
        <p>Hover or drag to browse · Tap any card to view details</p>
        <div className="flex flex-wrap items-center gap-6 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[#2F4838]">
          <a
            href={studio.googleBusiness}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-[#292522]"
          >
            Google reviews <ArrowUpRight aria-hidden="true" size={13} />
          </a>
          <a
            href={studio.justdial}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-[#292522]"
          >
            Justdial <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </div>

      {/* Full Review Spotlight Modal */}
      {activeReview && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Review by ${activeReview.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181512]/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative grid w-full max-w-3xl overflow-hidden bg-[#FBF8F3] text-[#292522] shadow-2xl sm:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close review"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF8F3]/90 text-[#292522] transition-colors hover:bg-[#2F4838] hover:text-white"
            >
              <X size={16} />
            </button>

            <div className="relative aspect-[4/3] bg-[#E5DACB] sm:col-span-5 sm:aspect-auto sm:min-h-[380px]">
              <img
                src={activeReview.photo}
                alt={activeReview.photoAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <CompactStars count={activeReview.rating} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F4838]">
                    {activeReview.source}
                  </span>
                </div>
                <p className="mt-2 text-[12px] text-[#716A63]">
                  {activeReview.garment} · {activeReview.date}
                </p>
                <p className="mt-6 text-[16px] leading-[1.75] text-[#292522]">
                  {activeReview.text}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#292522]/12 pt-5">
                <div>
                  <p className="font-editorial text-2xl text-[#292522]">{activeReview.name}</p>
                  <p className="text-[12px] text-[#716A63]">{activeReview.area}, Coimbatore</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292522]/25 hover:border-[#2F4838] hover:bg-[#2F4838] hover:text-white"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % SAMPLE_REVIEWS.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292522]/25 hover:border-[#2F4838] hover:bg-[#2F4838] hover:text-white"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
