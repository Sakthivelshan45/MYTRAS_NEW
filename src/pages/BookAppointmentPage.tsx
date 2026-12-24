import { ArrowUpRight, Bookmark, Clock3, CreditCard, MapPin, ParkingCircle } from "lucide-react";
import { AtelierInquiryForm } from "@/components/atelier-inquiry-form";
import { PageHeading } from "@/components/page-heading";
import { StudioImage } from "@/components/studio-image";
import { studio } from "@/data/studio";
import { useShortlist } from "../context/shortlist-context";

const phoneNumber = `+${studio.whatsapp.replace("https://wa.me/", "")}`;
const readablePhone = `${phoneNumber.slice(0, 3)} ${phoneNumber.slice(3, 8)} ${phoneNumber.slice(8)}`;

const STUDIO_SCENES = [
  { src: "/gallery/craft-02.jpg", alt: "Tailoring table inside MYTRAS" },
  { src: "/gallery/craft-05.jpg", alt: "Garment finishing detail" },
  { src: "/images/img (4).png", alt: "MYTRAS editorial silhouette" },
];

export default function BookAppointmentPage() {
  const { items, openDrawer } = useShortlist();

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="One-to-one consultations · Saravanampatti"
        title="Book a Visit"
        description="Meet designer Sudha in person to talk through your fabric, measurements, and fitting timeline at an unhurried pace."
        bgImage="/gallery/craft-06.jpg"
        bgVideo="/video/hero_main2.mp4"
      />

      {/* Saved Shortlist Banner (if items saved) */}
      {items.length > 0 && (
        <div className="border-b border-[#292522]/12 bg-[#EFE7DA]">
          <div className="section-wrap flex flex-wrap items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-2.5 text-[13px] text-[#292522]">
              <Bookmark className="h-4 w-4 fill-[#2F4838] text-[#2F4838]" />
              <span>
                You have <strong className="tabular-nums">{items.length}</strong> saved{" "}
                {items.length === 1 ? "look" : "looks"} ready to share with Sudha.
              </span>
            </div>
            <button
              type="button"
              onClick={openDrawer}
              className="text-[13px] font-medium text-[#2F4838] underline underline-offset-4 hover:text-[#292522]"
            >
              Review &amp; send shortlist
            </button>
          </div>
        </div>
      )}

      <section className="section-wrap py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-7">
            <AtelierInquiryForm mode="appointment" />
          </div>

          <aside className="space-y-8 bg-[#1F1B18] p-7 text-[#F8F5EF] sm:p-10 lg:col-span-5">
            <div className="border-b border-white/15 pb-5">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#D4B27E]">
                Before you travel
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-normal text-white">
                Visit details
              </h2>
            </div>

            <div className="space-y-6 text-[14px]">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B27E]" />
                <div>
                  <p className="font-medium text-white">Studio Address</p>
                  <p className="mt-1 leading-relaxed text-[#CFC7BC]">{studio.address}</p>
                  <a
                    href={studio.map}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D4B27E] underline underline-offset-4 hover:text-white"
                  >
                    Open Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/10 pt-6">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B27E]" />
                <div>
                  <p className="font-medium text-white">Studio Hours</p>
                  <p className="mt-1 text-[#CFC7BC]">{studio.hours}</p>
                  <p className="mt-0.5 text-[#CFC7BC]">Sunday · Closed</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-[#A8A095]">
                    {studio.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/10 pt-6">
                <ParkingCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B27E]" />
                <div>
                  <p className="font-medium text-white">Parking</p>
                  <p className="mt-1 leading-relaxed text-[#CFC7BC]">{studio.parking}</p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/10 pt-6">
                <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B27E]" />
                <div>
                  <p className="font-medium text-white">Accepted Payments</p>
                  <p className="mt-1 text-[#CFC7BC]">{studio.payments.join(" · ")}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/15 pt-6">
              <p className="text-[12px] text-[#CFC7BC]">Prefer to speak directly?</p>
              <div className="mt-3 flex flex-wrap gap-4 text-[13px] font-medium">
                <a
                  href={`tel:${phoneNumber}`}
                  className="text-white underline underline-offset-4 hover:text-[#D4B27E]"
                >
                  Call {readablePhone}
                </a>
                <a
                  href={studio.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#D4B27E] underline underline-offset-4 hover:text-white"
                >
                  Instagram DM
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Studio Atmosphere Strip */}
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {STUDIO_SCENES.map((scene) => (
            <div key={scene.src} className="relative aspect-[4/3] overflow-hidden bg-[#E9DFD1]">
              <StudioImage src={scene.src} alt={scene.alt} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
