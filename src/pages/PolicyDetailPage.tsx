import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { studio } from "@/data/studio";
import NotFoundPage from "./NotFoundPage";

const policies = {
  shipping: {
    title: "Delivery & payments",
    description: "What to confirm with the studio when you discuss an order.",
    sections: [
      [
        "Delivery",
        "Delivery is available. The destination, method, and timing are agreed directly with the studio for each order.",
      ],
      [
        "Timing",
        "Stitching and fitting timelines depend on the garment and current workload. Confirm the expected date with Sudha before placing an order.",
      ],
      ["Payment", `The studio accepts ${studio.payments.join(" and ")}.`],
    ],
  },
  returns: {
    title: "Fittings & alterations",
    description: "Discuss fit and adjustment requirements with the studio.",
    sections: [
      [
        "Before stitching",
        "Review the design, measurements, fit requirements, price, and timing with the studio before work begins.",
      ],
      [
        "Fittings",
        "Fittings and measurements are arranged at the Saravanampatti studio. Bring the garment or fabric so the team can assess it in person.",
      ],
      [
        "Alterations",
        "Alteration options and timing depend on the garment. The studio will assess the work and discuss it with you before proceeding.",
      ],
    ],
  },
  privacy: {
    title: "Privacy",
    description: "How this website handles information.",
    sections: [
      [
        "Website forms",
        "The enquiry and booking forms on this site prepare a pre-filled WhatsApp or Instagram message directly in your browser. They do not store your details on a server.",
      ],
      [
        "Contacting the studio",
        "If you choose to message the studio on WhatsApp or Instagram, those services handle your information under their own privacy policies.",
      ],
      [
        "Questions",
        "For privacy questions about this website, please reach MYTRAS Design Studio via the WhatsApp or Instagram links in the footer.",
      ],
    ],
  },
  terms: {
    title: "Studio information",
    description: "Website details are a starting point for a conversation with MYTRAS.",
    sections: [
      [
        "Services",
        "The website describes the studio’s tailoring services. The final design, materials, fit, price, and availability are discussed directly with Sudha.",
      ],
      [
        "Hours and listings",
        "Google and Justdial currently show slightly different closing times. The studio is closed Sundays; please message ahead to confirm hours before travelling.",
      ],
      [
        "Payments",
        `The studio accepts ${studio.payments.join(" and ")}. Confirm the price and payment details with the studio before placing an order.`,
      ],
    ],
  },
} as const;

type PolicySlug = keyof typeof policies;

const POLICY_NAV: { slug: PolicySlug; label: string }[] = [
  { slug: "shipping", label: "Delivery & payments" },
  { slug: "returns", label: "Fittings & alterations" },
  { slug: "privacy", label: "Privacy" },
  { slug: "terms", label: "Studio information" },
];

export default function PolicyDetailPage({ slug }: { slug: string }) {
  if (!(slug in policies)) return <NotFoundPage />;
  const policy = policies[slug as PolicySlug];

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Client care · Studio notes"
        title={policy.title}
        description={policy.description}
        bgImage="/gallery/craft-03.jpg"
        bgVideo="/video/hero3.mp4"
      />

      <section className="section-wrap py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#2F4838]">
              Client guides
            </p>
            <nav aria-label="Studio policies" className="mt-4 flex flex-col divide-y divide-[#292522]/12 border-y border-[#292522]/12">
              {POLICY_NAV.map((item) => {
                const active = item.slug === slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/policies/${item.slug}`}
                    className={`py-4 text-[14px] transition-colors ${
                      active
                        ? "font-medium text-[#2F4838]"
                        : "text-[#5E5750] hover:text-[#292522]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 bg-[#EFE7DA] p-6">
              <p className="font-editorial text-2xl text-[#292522]">Have a quick question?</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5E5750]">
                Reach Sudha directly for timing, fabric estimates, or fitting windows.
              </p>
              <a
                href={studio.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2F4838] underline underline-offset-4 hover:text-[#292522]"
              >
                WhatsApp the studio <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>

          {/* Policy Content */}
          <article className="divide-y divide-[#292522]/15 border-t border-[#292522]/15 lg:col-span-8">
            {policy.sections.map(([heading, text], idx) => (
              <section key={heading} className="py-8 first:pt-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-editorial text-2xl text-[#2F4838] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h2 className="font-editorial text-3xl text-[#292522] sm:text-4xl">
                    {heading}
                  </h2>
                </div>
                <p className="mt-4 max-w-2xl pl-9 text-[15px] leading-[1.78] text-[#4F4943]">
                  {text}
                </p>
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
