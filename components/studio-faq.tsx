import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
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
      className="font-manrope relative overflow-hidden border-t border-[#292522]/10 bg-[#F7F4EF] py-20 text-[#292522] sm:py-28"
      id="faq"
    >
      <div className="section-wrap">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="inline-flex items-center rounded-full border border-[#2F4838]/15 bg-white/75 px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#2F4838]">
              Client Guidance
            </p>
            <h2
              id="studio-faq-heading"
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
                  className={`rounded-full border px-4 py-2 text-[0.72rem] font-medium tracking-[0.04em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4838] ${
                    active
                      ? "border-[#2F4838] bg-[#2F4838] text-white"
                      : "border-[#292522]/10 bg-white/80 text-[#716A63] hover:border-[#2F4838]/35 hover:text-[#2F4838]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="mt-6 space-y-3">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-answer-${faq.id}`;
              const triggerId = `faq-question-${faq.id}`;
              const displayIndex = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={faq.id}
                  className={`group/row overflow-hidden rounded-2xl border px-4 transition-colors duration-300 sm:px-6 ${
                    isOpen
                      ? "border-[#B18A55]/40 bg-white shadow-[0_16px_40px_rgba(41,37,34,0.07)]"
                      : "border-[#292522]/10 bg-white/70 hover:border-[#2F4838]/30"
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="group flex w-full items-center gap-3 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F4838] sm:gap-5 sm:py-5"
                    >
                      <span
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[0.64rem] font-semibold tabular-nums transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#2F4838] text-white"
                            : "bg-[#F3ECE0] text-[#766D60] group-hover:bg-[#E9DFD1]"
                        }`}
                      >
                        {displayIndex}
                      </span>

                      <span
                        className={`flex-1 text-[0.96rem] font-medium leading-[1.45] tracking-[-0.005em] transition-colors duration-300 sm:text-[1.04rem] ${
                          isOpen
                            ? "text-[#2F4838]"
                            : "text-[#1F1B18] group-hover:text-[#2F4838]"
                        }`}
                      >
                        {faq.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#F3ECE0] text-[#2F4838]"
                            : "bg-[#F8F5EF] text-[#716A63] group-hover:bg-[#F3ECE0]"
                        }`}
                      >
                        {isOpen ? <Minus aria-hidden="true" size={17} /> : <Plus aria-hidden="true" size={17} />}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`pb-6 pl-12 pr-2 transition-all duration-300 ease-out sm:pl-14 sm:pr-12 ${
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

          <div className="mt-10 rounded-2xl border border-[#292522]/10 bg-[#E9DFD1]/60 px-5 py-6 text-center sm:px-8">
            <p className="text-[0.94rem] font-medium text-[#292522]">Still deciding?</p>
            <p className="mt-2 text-sm font-light text-[#5E5750]">
              Have a question about a specific saree, neckline, or fitting date?
            </p>
            <a
              href={`${studio.whatsapp}?text=${encodeURIComponent(
                "Hello MYTRAS, I have a question before visiting the studio."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#722F43] px-5 text-[0.74rem] font-semibold tracking-[0.04em] !text-white transition-colors hover:bg-[#5A2235]"
            >
              Ask Sudha on WhatsApp <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
