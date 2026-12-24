import { useState } from "react";
import Link from "next/link";
<<<<<<< HEAD
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
=======
import { ArrowRight, ArrowUpRight } from "lucide-react";
>>>>>>> origin/main
import { studio } from "@/data/studio";

type FaqGroup = "All" | "Process" | "Fabric & Fit" | "Visiting";

interface FaqItem {
  id: string;
  group: Exclude<FaqGroup, "All">;
  question: string;
  answer: string;
  linkLabel?: string;
  href?: string;
  external?: boolean;
}

const GROUPS: FaqGroup[] = ["All", "Process", "Fabric & Fit", "Visiting"];

const FAQS: FaqItem[] = [
  {
    id: "lead-time",
    group: "Process",
    question: "How far in advance should I book for bridal or festive wear?",
    answer:
      "For regular custom blouses and salwar sets, please allow a few days to a week depending on studio volume. Bridal muhurtham blouses and intricate aari work are best brought in 2–4 weeks ahead so there is unhurried time for design discussion, trials, and finishing.",
    linkLabel: "Plan a visit",
    href: "/book-appointment",
  },
  {
    id: "bring-fabric",
    group: "Fabric & Fit",
    question: "Do I bring my own saree, fabric, and lining?",
    answer:
      "Yes. Most clients bring their saree or chosen fabric directly to the studio so Sudha can evaluate the drape, match thread shades in natural light, and recommend suitable lining weight. If you are unsure how many metres to buy, message a quick photo first.",
  },
  {
    id: "references",
    group: "Fabric & Fit",
    question: "Can I share reference photos for necklines or embroidery?",
    answer:
      "Of course. Bring saved inspirations or sketches to your consultation. Sudha adapts shoulder width, back depth, and sleeve proportions thoughtfully around your fabric weight and comfort so the garment wears effortlessly all day.",
    linkLabel: "Custom tailoring guide",
    href: "/customization",
  },
  {
    id: "fittings",
    group: "Process",
    question: "How do measurements, trials, and alterations work?",
    answer:
      "Measurements are taken one-to-one at our Saravanampatti workroom and kept on file for future orders. Bridal and occasion pieces include a fitting prior to final finishing. Existing garments brought for alteration are assessed in person before work begins.",
  },
  {
    id: "hours",
    group: "Visiting",
    question: "What are your studio hours and do I need an appointment?",
    answer:
      "The studio is open Monday through Saturday and closed on Sundays. Because Google lists 8:30 pm closing and Justdial lists 8:00 pm, sending a quick WhatsApp message ahead is helpful if you plan an evening visit or wish to reserve dedicated time with Sudha.",
    linkLabel: "Confirm hours on WhatsApp",
    href: `${studio.whatsapp}?text=${encodeURIComponent(
      "Hello MYTRAS, I would like to confirm studio hours before visiting."
    )}`,
    external: true,
  },
  {
    id: "kids-family",
    group: "Fabric & Fit",
    question: "Do you stitch children’s wear and coordinated family outfits?",
    answer:
      "Yes. Alongside designer blouses and bridal outfits, we regularly tailor kids’ pattu pavadai, festive frocks, and coordinated mother-and-daughter ensembles for weddings and family celebrations.",
  },
  {
    id: "location-pay",
    group: "Visiting",
    question: "Where do I park and which payment methods are accepted?",
    answer:
      "We are located on the First Floor of ARR Complex, 88/7 Thudiyalur Road, right next to KCT in Saravanampatti, Coimbatore. Free on-site, garage, lot, and street parking are available. We accept both Cash and UPI.",
    linkLabel: "Open in Google Maps",
    href: studio.map,
    external: true,
  },
];

export function StudioFaq() {
  const [group, setGroup] = useState<FaqGroup>("All");
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const visibleFaqs =
    group === "All" ? FAQS : FAQS.filter((item) => item.group === group);

  const selectGroup = (next: FaqGroup) => {
    setGroup(next);
    const list = next === "All" ? FAQS : FAQS.filter((item) => item.group === next);
    if (list.length > 0 && !list.some((item) => item.id === openId)) {
      setOpenId(list[0].id);
    }
  };

  return (
    <section
      aria-labelledby="studio-faq-heading"
<<<<<<< HEAD
      className="font-manrope relative overflow-hidden border-t border-[#292522]/10 bg-[#F7F4EF] py-20 text-[#292522] sm:py-28"
      id="faq"
    >
      <div className="section-wrap">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="inline-flex items-center rounded-full border border-[#2F4838]/15 bg-white/75 px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#2F4838]">
=======
      className="font-manrope border-t border-[#292522]/10 bg-[#FBF8F3] py-24 text-[#292522] sm:py-32"
      id="faq"
    >
      <div className="section-wrap">
        <div className="mx-auto max-w-3xl">
          {/* Serene Centered Masthead */}
          <div className="text-center">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#2F4838]">
>>>>>>> origin/main
              Client Guidance
            </p>
            <h2
              id="studio-faq-heading"
<<<<<<< HEAD
              className="font-marcellus mt-5 text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#1F1B18]"
            >
              Helpful answers, beautifully simple.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#716A63] sm:text-base">
              Details on fittings, fabric, and planning your visit to the studio.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter questions"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
=======
              className="font-marcellus mt-4 text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.12] tracking-[0.01em] text-[#1F1B18]"
            >
              Frequently Asked Questions
            </h2>
            <div aria-hidden="true" className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#292522]/18" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#B18A55]" />
              <span className="h-px w-10 bg-[#292522]/18" />
            </div>
          </div>

          {/* Minimal Centered Topic Filter */}
          <div
            role="tablist"
            aria-label="Filter questions"
            className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-b border-[#292522]/12 pb-4"
>>>>>>> origin/main
          >
            {GROUPS.map((item) => {
              const active = group === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectGroup(item)}
<<<<<<< HEAD
                  className={`rounded-full border px-4 py-2 text-[0.72rem] font-medium tracking-[0.04em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4838] ${
                    active
                      ? "border-[#2F4838] bg-[#2F4838] text-white"
                      : "border-[#292522]/10 bg-white/80 text-[#716A63] hover:border-[#2F4838]/35 hover:text-[#2F4838]"
                  }`}
                >
                  {item}
=======
                  className={`relative pb-1 text-[0.76rem] font-medium tracking-[0.08em] transition-colors ${
                    active
                      ? "text-[#2F4838]"
                      : "text-[#716A63] hover:text-[#1F1B18]"
                  }`}
                >
                  {item}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-[17px] inset-x-0 h-[1.5px] bg-[#2F4838] transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
>>>>>>> origin/main
                </button>
              );
            })}
          </div>

<<<<<<< HEAD
          <div className="mt-6 space-y-3">
=======
          {/* Dignified Single-Column Hairline Questions */}
          <div className="divide-y divide-[#292522]/12 border-b border-[#292522]/12">
>>>>>>> origin/main
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-answer-${faq.id}`;
              const triggerId = `faq-question-${faq.id}`;
              const displayIndex = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={faq.id}
<<<<<<< HEAD
                  className={`group/row overflow-hidden rounded-2xl border px-4 transition-colors duration-300 sm:px-6 ${
                    isOpen
                      ? "border-[#B18A55]/40 bg-white shadow-[0_16px_40px_rgba(41,37,34,0.07)]"
                      : "border-[#292522]/10 bg-white/70 hover:border-[#2F4838]/30"
                  }`}
                >
=======
                  className={`group/row relative -mx-3 rounded-[2px] px-3 transition-colors duration-300 sm:-mx-5 sm:px-5 ${
                    isOpen
                      ? "bg-[#F3ECE0]/75"
                      : "hover:bg-[#F4EFE6]/60"
                  }`}
                >
                  {/* Animated Left Gold Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-3 left-0 w-[2px] origin-center rounded-full bg-gradient-to-b from-[#D4B27E] via-[#B18A55] to-[#D4B27E] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "scale-y-100 opacity-100"
                        : "scale-y-0 opacity-0 group-hover/row:scale-y-[0.45] group-hover/row:opacity-45"
                    }`}
                  />

>>>>>>> origin/main
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
<<<<<<< HEAD
                      className="group flex w-full items-center gap-3 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F4838] sm:gap-5 sm:py-5"
                    >
                      <span
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[0.64rem] font-semibold tabular-nums transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#2F4838] text-white"
                            : "bg-[#F3ECE0] text-[#766D60] group-hover:bg-[#E9DFD1]"
=======
                      className="group flex w-full items-center gap-4 py-7 text-left transition-colors sm:gap-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F4838]"
                    >
                      {/* Subtle Gold Index Number */}
                      <span
                        className={`w-6 shrink-0 text-[0.68rem] font-semibold tracking-[0.14em] tabular-nums transition-colors duration-300 ${
                          isOpen
                            ? "text-[#B18A55]"
                            : "text-[#A0978B] group-hover:text-[#B18A55]"
>>>>>>> origin/main
                        }`}
                      >
                        {displayIndex}
                      </span>

                      <span
<<<<<<< HEAD
                        className={`flex-1 text-[0.96rem] font-medium leading-[1.45] tracking-[-0.005em] transition-colors duration-300 sm:text-[1.04rem] ${
=======
                        className={`flex-1 text-[1.02rem] font-medium leading-[1.5] tracking-[-0.005em] transition-colors duration-300 sm:text-[1.08rem] ${
>>>>>>> origin/main
                          isOpen
                            ? "text-[#2F4838]"
                            : "text-[#1F1B18] group-hover:text-[#2F4838]"
                        }`}
                      >
                        {faq.question}
                      </span>

<<<<<<< HEAD
                      <span
                        aria-hidden="true"
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#F3ECE0] text-[#2F4838]"
                            : "bg-[#F8F5EF] text-[#716A63] group-hover:bg-[#F3ECE0]"
                        }`}
                      >
                        {isOpen ? <Minus aria-hidden="true" size={17} /> : <Plus aria-hidden="true" size={17} />}
=======
                      {/* Custom Gold Diamond Morphing Indicator Icon */}
                      <span
                        aria-hidden="true"
                        className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center"
                      >
                        <svg
                          viewBox="0 0 36 36"
                          className={`h-9 w-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "rotate-90 scale-105" : "rotate-0 group-hover:scale-105"
                          }`}
                          fill="none"
                        >
                          {/* Outer Diamond Frame */}
                          <path
                            d="M18 2.5L33.5 18L18 33.5L2.5 18L18 2.5Z"
                            stroke="#B18A55"
                            strokeWidth="1.15"
                            className={`transition-all duration-500 ${
                              isOpen
                                ? "fill-[#B18A55]/14 stroke-[#B18A55]"
                                : "fill-transparent stroke-[#B18A55]/55 group-hover:stroke-[#B18A55]"
                            }`}
                          />
                          {/* Horizontal Hairline Bar */}
                          <line
                            x1="12.5"
                            y1="18"
                            x2="23.5"
                            y2="18"
                            stroke={isOpen ? "#2F4838" : "#B18A55"}
                            strokeWidth="1.35"
                            strokeLinecap="round"
                            className="transition-colors duration-300"
                          />
                          {/* Vertical Hairline Bar (fades & collapses into horizontal bar when open) */}
                          <line
                            x1="18"
                            y1="12.5"
                            x2="18"
                            y2="23.5"
                            stroke={isOpen ? "#2F4838" : "#B18A55"}
                            strokeWidth="1.35"
                            strokeLinecap="round"
                            className={`origin-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100"
                            }`}
                          />
                        </svg>
>>>>>>> origin/main
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
<<<<<<< HEAD
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
=======
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
>>>>>>> origin/main
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
<<<<<<< HEAD
                        className={`pb-6 pl-12 pr-2 transition-all duration-300 ease-out sm:pl-14 sm:pr-12 ${
=======
                        className={`pb-7 pl-10 pr-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-12 sm:pr-12 ${
>>>>>>> origin/main
                          isOpen
                            ? "translate-y-0 opacity-100 delay-75"
                            : "-translate-y-1.5 opacity-0"
                        }`}
                      >
                        <p className="max-w-2xl text-[0.94rem] font-light leading-[1.85] text-[#4E4842]">
                          {faq.answer}
                        </p>
                        {faq.href && faq.linkLabel && (
                          <div className="mt-4">
                            {faq.external ? (
                              <a
                                href={faq.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold tracking-[0.06em] text-[#2F4838] underline decoration-[#B18A55]/60 underline-offset-4 transition-colors hover:text-[#1F1B18] hover:decoration-[#2F4838]"
                              >
                                {faq.linkLabel} <ArrowUpRight aria-hidden="true" size={13} />
                              </a>
                            ) : (
                              <Link
                                href={faq.href}
                                className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold tracking-[0.06em] text-[#2F4838] underline decoration-[#B18A55]/60 underline-offset-4 transition-colors hover:text-[#1F1B18] hover:decoration-[#2F4838]"
                              >
                                {faq.linkLabel} <ArrowRight aria-hidden="true" size={13} />
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

<<<<<<< HEAD
          <div className="mt-10 rounded-2xl border border-[#292522]/10 bg-[#E9DFD1]/60 px-5 py-6 text-center sm:px-8">
            <p className="text-[0.94rem] font-medium text-[#292522]">Still deciding?</p>
            <p className="mt-2 text-sm font-light text-[#5E5750]">
=======
          {/* Quiet Closing Line */}
          <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-4">
            <p className="text-[0.86rem] font-light text-[#5E5750]">
>>>>>>> origin/main
              Have a question about a specific saree, neckline, or fitting date?
            </p>
            <a
              href={`${studio.whatsapp}?text=${encodeURIComponent(
                "Hello MYTRAS, I have a question before visiting the studio."
              )}`}
              target="_blank"
              rel="noreferrer"
<<<<<<< HEAD
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#722F43] px-5 text-[0.74rem] font-semibold tracking-[0.04em] !text-white transition-colors hover:bg-[#5A2235]"
=======
              className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold tracking-[0.06em] text-[#2F4838] underline decoration-[#2F4838]/40 underline-offset-4 transition-colors hover:text-[#1F1B18]"
>>>>>>> origin/main
            >
              Ask Sudha on WhatsApp <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
