"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type MouseEvent, useEffect, useRef, useState } from "react";
import { blouseAnnotations, type BlouseAnnotation } from "@/data/blouse-annotations";

const photoWidth = 768;
const photoHeight = 1365;
const photoAspect = photoWidth / photoHeight;
const cropAspect = 4 / 5;
const visiblePhotoHeight = photoAspect / cropAspect;
const photoCropTop = (1 - visiblePhotoHeight) / 2;
const detailZoom = 2.5;

type Connector = {
  id: string;
  number: string;
  path: string | null;
  x: number;
  y: number;
};

function getDetailCropStyle(annotation: BlouseAnnotation): CSSProperties {
  const sourceX = annotation.target.x / 100;
  const sourceY = photoCropTop + (annotation.target.y / 100) * visiblePhotoHeight;
  const scaledPhotoHeight = detailZoom * (photoHeight / photoWidth);
  const backgroundX = ((sourceX * detailZoom - 0.5) / (detailZoom - 1)) * 100;
  const backgroundY = ((sourceY * scaledPhotoHeight - 0.5) / (scaledPhotoHeight - 1)) * 100;

  return {
    backgroundImage: 'url("/images/blouse_ai.png")',
    backgroundPosition: `${backgroundX}% ${backgroundY}%`,
    backgroundRepeat: "no-repeat",
    backgroundSize: `${detailZoom * 100}% auto`,
  };
}

function BlouseDetailCrop({ annotation }: { annotation: BlouseAnnotation }) {
  return (
    <div
      aria-hidden="true"
      className="mt-3 size-20 shrink-0 bg-[#E9DFD1]"
      style={getDetailCropStyle(annotation)}
    />
  );
}

export function BlouseAnnotations() {
  const layoutRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLElement>(null);
  const noteTextRefs = useRef(new Map<string, HTMLDivElement>());
  const [connectors, setConnectors] = useState<Connector[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });
  const [hoveredNoteId, setHoveredNoteId] = useState<string | null>(null);
  const [focusedNoteId, setFocusedNoteId] = useState<string | null>(null);
  const activeNoteId = hoveredNoteId ?? focusedNoteId;

  useEffect(() => {
    const layout = layoutRef.current;
    const photo = photoRef.current;
    if (!layout || !photo) return;

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const layoutRect = layout.getBoundingClientRect();
        const photoRect = photo.getBoundingClientRect();
        const width = layout.clientWidth;
        const height = layout.clientHeight;
        if (width === 0 || height === 0 || photoRect.width === 0 || photoRect.height === 0) return;

        const nextConnectors = blouseAnnotations.map((annotation) => {
          const x = photoRect.left - layoutRect.left + (annotation.target.x / 100) * photoRect.width;
          const y = photoRect.top - layoutRect.top + (annotation.target.y / 100) * photoRect.height;
          const noteText = noteTextRefs.current.get(annotation.id);
          const noteRect = noteText?.getBoundingClientRect();
          let path: string | null = null;

          if (noteRect && noteRect.width > 0 && noteRect.height > 0) {
            const direction = annotation.side === "left" ? 1 : -1;
            const startX =
              (annotation.side === "left" ? noteRect.right : noteRect.left) - layoutRect.left;
            const startY = noteRect.top - layoutRect.top + noteRect.height / 2;
            const elbowX = startX + direction * 40;
            path = `M ${startX} ${startY} H ${elbowX} L ${x} ${y}`;
          }

          return { id: annotation.id, number: annotation.number, path, x, y };
        });

        setConnectors(nextConnectors);
        setSvgSize((current) =>
          current.width === width && current.height === height ? current : { width, height },
        );
      });
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(layout);
    resizeObserver.observe(photo);
    noteTextRefs.current.forEach((noteText) => resizeObserver.observe(noteText));
    window.addEventListener("resize", measure);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  function handlePhotoClick(event: MouseEvent<HTMLElement>) {
    if (new URLSearchParams(window.location.search).get("debug") !== "1") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    console.log(`Blouse photo position: ${x.toFixed(2)}%, ${y.toFixed(2)}%`);
  }

  function renderDesktopNote(annotation: BlouseAnnotation) {
    const isActive = activeNoteId === annotation.id;

    return (
      <article
        aria-labelledby={`blouse-${annotation.id}-heading`}
        className="min-w-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D4B27E] focus-visible:outline-offset-4"
        key={annotation.id}
        onBlur={() => setFocusedNoteId(null)}
        onFocus={() => setFocusedNoteId(annotation.id)}
        onPointerEnter={() => setHoveredNoteId(annotation.id)}
        onPointerLeave={() => setHoveredNoteId(null)}
        tabIndex={0}
      >
        <div
          className="w-full"
          ref={(element) => {
            if (element) {
              noteTextRefs.current.set(annotation.id, element);
            } else {
              noteTextRefs.current.delete(annotation.id);
            }
          }}
        >
          <h3
            className={`font-editorial text-2xl ${
              isActive ? "text-[#D4B27E]" : "text-[#E9DFD1]"
            }`}
            id={`blouse-${annotation.id}-heading`}
          >
            {annotation.title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-white/70">{annotation.note}</p>
        </div>
        <BlouseDetailCrop annotation={annotation} />
      </article>
    );
  }

  function renderMobileNote(annotation: BlouseAnnotation) {
    const isActive = activeNoteId === annotation.id;

    return (
      <li key={annotation.id}>
        <article
          className="focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D4B27E] focus-visible:outline-offset-4"
          onBlur={() => setFocusedNoteId(null)}
          onFocus={() => setFocusedNoteId(annotation.id)}
          onPointerEnter={() => setHoveredNoteId(annotation.id)}
          onPointerLeave={() => setHoveredNoteId(null)}
          tabIndex={0}
        >
          <span className="font-editorial text-xl text-[#D4B27E]">{annotation.number}</span>
          <h3
            className={`font-editorial mt-1 text-2xl ${
              isActive ? "text-[#D4B27E]" : "text-[#E9DFD1]"
            }`}
          >
            {annotation.title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-white/70">{annotation.note}</p>
          <BlouseDetailCrop annotation={annotation} />
        </article>
      </li>
    );
  }

  return (
    <section
      aria-labelledby="blouse-heading"
      className="bg-[#292522] py-16 text-[#F8F5EF] sm:py-24"
      id="craft"
    >
      <div className="section-wrap">
        <h2
          className="font-editorial mb-8 text-left text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] sm:mb-10"
          id="blouse-heading"
        >
          The details we fit by hand.
        </h2>

        <div
          className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)_minmax(0,1fr)] lg:items-center lg:gap-12"
          ref={layoutRef}
        >
          <div className="relative z-20 hidden min-w-0 flex-col justify-center gap-12 lg:flex">
            {blouseAnnotations
              .filter((annotation) => annotation.side === "left")
              .map(renderDesktopNote)}
          </div>

          <figure
            className="relative z-0 mx-auto aspect-[4/5] max-h-[80vh] max-w-[30rem]"
            onClick={handlePhotoClick}
            ref={photoRef}
            style={{ width: "min(100%, 30rem, 64vh)" }}
          >
            <Image
              alt="Red blouse with a gold-trimmed neckline, embroidered sleeves, a shaped bodice, and a finished hem"
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1023px) 90vw, 40vw"
              src="/images/blouse_ai.png"
            />
          </figure>

          <div className="relative z-20 hidden min-w-0 flex-col justify-center gap-12 lg:flex">
            {blouseAnnotations
              .filter((annotation) => annotation.side === "right")
              .map(renderDesktopNote)}
          </div>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
            preserveAspectRatio="none"
            viewBox={`0 0 ${svgSize.width || 1} ${svgSize.height || 1}`}
          >
            {connectors.map((connector) => {
              const dimmed = activeNoteId !== null && activeNoteId !== connector.id;
              const opacity = dimmed ? 0.16 : activeNoteId ? 1 : 0.78;
              return (
                <g key={connector.id} opacity={opacity}>
                  {connector.path && (
                    <path
                      d={connector.path}
                      fill="none"
                      stroke="#D4B27E"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  <circle
                    className="hidden lg:block"
                    cx={connector.x}
                    cy={connector.y}
                    fill="#D4B27E"
                    r="3.5"
                    stroke="#292522"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle
                    className="lg:hidden"
                    cx={connector.x}
                    cy={connector.y}
                    fill="#292522"
                    r="11"
                    stroke="#D4B27E"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                  <text
                    className="fill-[#F8F5EF] font-editorial text-[12px] lg:hidden"
                    dominantBaseline="central"
                    textAnchor="middle"
                    x={connector.x}
                    y={connector.y}
                  >
                    {connector.number}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <ol className="mt-8 grid list-none gap-8 border-t border-white/20 pt-6 lg:hidden sm:grid-cols-2">
          {blouseAnnotations.map(renderMobileNote)}
        </ol>

        <Link
          className="mt-8 inline-flex border-b border-white/50 pb-2 text-sm font-medium text-white"
          href="/customization"
        >
          See how custom tailoring works
        </Link>
      </div>
    </section>
  );
}
