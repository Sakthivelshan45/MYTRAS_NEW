import { Check } from "lucide-react";
import { useState } from "react";
import { AtelierInquiryForm } from "@/components/atelier-inquiry-form";
import { CampaignReelPlayer } from "@/components/campaign-reel-player";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { useShortlist } from "../context/shortlist-context";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "Bring your inspiration",
    body: "Share your saree, yardage, or reference photos—even a loose sketch or colour direction is enough to begin.",
  },
  {
    number: "02",
    title: "Design together with Sudha",
    body: "Talk through necklines, sleeves, embroidery balance, inner lining, and realistic timelines suited to your occasion.",
  },
  {
    number: "03",
    title: "Measurements & trial",
    body: "In-studio measurements and careful trials ensure the silhouette sits smoothly on your shoulders and waist.",
  },
  {
    number: "04",
    title: "Final finish & collection",
    body: "Every hem and fastening is inspected at the worktable before handover or agreed local delivery.",
  },
];

const BRING_CHECKLIST = [
  "The saree, unstitched yardage, or garment needing alteration",
  "Any saved photos or neckline/back references you love",
  "The footwear height you plan to wear (helpful for lehengas & gowns)",
  "Your event date so Sudha can confirm an honest schedule",
];

const REFERENCE_PICKER = [
<<<<<<< HEAD
  {
    id: "ref-navy",
    title: "Mint tulle party dress",
    image: "/images/new (1).jpeg",
    imageAlt: "A mint-green tulle party dress displayed on a dress form",
  },
  {
    id: "ref-bridal",
    title: "Lavender silk saree",
    image: "/images/new (4).jpg",
    imageAlt: "A woman wearing a lavender silk saree with a gold border",
  },
  {
    id: "ref-crimson",
    title: "Emerald and rose lehenga",
    image: "/images/new (8).jpeg",
    imageAlt: "A woman wearing a green and rose lehenga",
  },
  {
    id: "ref-trio",
    title: "Crimson silk saree",
    image: "/images/new (9).jpeg",
    imageAlt: "A woman wearing a red silk saree with gold details",
  },
=======
  { id: "ref-navy", title: "Royal Navy Blouse", image: "/gallery/img1 (2).png" },
  { id: "ref-bridal", title: "Ivory Bridal Gown", image: "/gallery/img1 (3).png" },
  { id: "ref-crimson", title: "Crimson Silk & Gold", image: "/gallery/img1 (5).png" },
  { id: "ref-trio", title: "Festive Ensemble", image: "/gallery/img1 (1).png" },
>>>>>>> origin/main
];

export default function CustomizationPage() {
  const [selectedRef, setSelectedRef] = useState<string>("Designer blouses");
  const { toggleItem, isSaved } = useShortlist();

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="Made to measure · Process & brief"
        title="Custom Tailoring"
        description="From a single bridal blouse to a complete festive wardrobe—discover how every piece moves from fabric to finished fit."
        bgImage="/video/stitch-poster.jpg"
        bgVideo="/video/stitch.mp4"
      />

      {/* 4-Stage Process Grid */}
      <section className="section-wrap py-16 sm:py-24">
        <div className="border-b border-[#292522]/15 pb-7">
          <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
            How it works
          </p>
          <h2 className="font-editorial mt-2 text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.04]">
            Four calm stages to a personal fit
          </h2>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage) => (
            <div key={stage.number} className="border-t border-[#292522]/15 pt-6">
              <span className="font-editorial text-5xl text-[#2F4838] tabular-nums">
                {stage.number}
              </span>
              <h3 className="font-editorial mt-4 text-3xl leading-tight text-[#292522]">
                {stage.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.75] text-[#5E5750]">{stage.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workroom Film Band */}
      <section className="bg-[#1F1B18] py-20 text-[#F8F5EF] sm:py-24">
        <div className="section-wrap">
          <CampaignReelPlayer
            eyebrow="At the worktable"
            heading="Crafted in real time"
            initialIndex={3}
          />

          <div className="mt-14 border-t border-white/15 pt-10">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#D4B27E]">
              Before your visit
            </p>
            <h3 className="font-editorial mt-2 text-3xl text-white sm:text-4xl">
              What to bring to your consultation
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {BRING_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-[#E6DDD0]"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#D4B27E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reference Picker + Custom Brief */}
      <section className="section-wrap py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
              Quick visual reference
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.04]">
              Pin a style to your brief
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-[1.75] text-[#5E5750]">
              Tap any silhouette below to save it to your consultation shortlist and
              pre-select it for your enquiry.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {REFERENCE_PICKER.map((ref) => {
                const active = isSaved(ref.id);
                return (
                  <button
                    key={ref.id}
                    type="button"
                    onClick={() => {
                      toggleItem({
                        id: ref.id,
                        title: ref.title,
                        category: "Style Reference",
                        image: ref.image,
                      });
                      setSelectedRef(ref.title);
                    }}
                    className={`group text-left transition-all ${
                      active ? "ring-2 ring-[#2F4838] ring-offset-2 ring-offset-[#F8F5EF]" : ""
                    }`}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#E9DFD1]">
                      <StudioImage
                        src={ref.image}
<<<<<<< HEAD
                        alt={ref.imageAlt}
=======
                        alt={ref.title}
>>>>>>> origin/main
                        className="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2 flex items-center justify-between text-[12px] font-medium text-[#292522]">
                      <span>{ref.title}</span>
                      {active && <Check className="h-3.5 w-3.5 text-[#2F4838]" />}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <AtelierInquiryForm mode="customization" key={selectedRef} />
          </div>
        </div>
      </section>
    </div>
  );
}
