import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin, Pause, Play } from "lucide-react";
import { ConsultationForm } from "@/components/contact-consultation-form";
import { PageHeading } from "@/components/page-heading";
import { studio } from "@/data/studio";

const phoneNumber = `+${studio.whatsapp.replace("https://wa.me/", "")}`;
const readablePhoneNumber = `${phoneNumber.slice(0, 3)} ${phoneNumber.slice(3, 8)} ${phoneNumber.slice(8)}`;
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(studio.address)}&z=15&output=embed`;

const ASSURANCES = [
  "Stitched to your measurements",
  "One-to-one with designer Sudha",
  "Alterations support",
  "Rated 5.0 from 65+ reviews",
];

function CopyInlineButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#292522]/20 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-[#5E5750] transition-colors hover:border-[#2F4838] hover:text-[#2F4838]"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-[#2F4838]" />
          <span className="text-[#2F4838]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

export default function ContactPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const studioDirectory = [
    {
      label: "Address",
      value: (
        <div className="flex flex-wrap items-start justify-between gap-3">
          <a
            href={studio.map}
            target="_blank"
            rel="noreferrer"
            className="max-w-xl hover:text-[#2F4838] hover:underline underline-offset-4"
          >
            {studio.address}
          </a>
          <CopyInlineButton value={studio.address} label="studio address" />
        </div>
      ),
    },
    {
      label: "Phone & WhatsApp",
      value: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`tel:${phoneNumber}`}
              className="font-medium tabular-nums hover:text-[#2F4838]"
            >
              {readablePhoneNumber}
            </a>
            <a
              href={studio.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2F4838] underline underline-offset-4 hover:text-[#292522]"
            >
              Message on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <CopyInlineButton value={readablePhoneNumber} label="phone number" />
        </div>
      ),
    },
    {
      label: "Hours",
      value: (
        <div className="space-y-1">
          <p>{studio.hours} · Sunday closed</p>
          <p className="text-[13px] text-[#716A63]">{studio.hoursNote}</p>
        </div>
      ),
    },
    {
      label: "Payments & Parking",
      value: (
        <div className="space-y-1">
          <p>Cash and UPI accepted.</p>
          <p className="text-[13px] text-[#716A63]">{studio.parking}</p>
        </div>
      ),
    },
    {
      label: "Channels",
      value: (
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
          <a
            href={studio.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#2F4838]"
          >
            Instagram <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={studio.justdial}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#2F4838]"
          >
            Justdial <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={studio.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#2F4838]"
          >
            YouTube <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      ),
    },
  ];

  return (
    <div className="inner-atelier bg-[#F8F5EF] text-[#292522]">
      <PageHeading
        eyebrow="MYTRAS Design Studio · Saravanampatti"
        title="Visit the Studio"
        description="Find our workroom next to KCT, confirm studio hours, or prepare a quick WhatsApp message for designer Sudha."
        bgImage="/video/stitch-poster.jpg"
        bgVideo="/video/stitch.mp4"
      />

      {/* Studio Concierge Directory */}
      <section className="section-wrap py-16 sm:py-20">
        <dl className="divide-y divide-[#292522]/15 border-y border-[#292522]/15">
          {studioDirectory.map((row) => (
            <div
              key={row.label}
              className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <dt className="text-[12px] font-medium tracking-[0.08em] text-[#2F4838] sm:col-span-3">
                {row.label}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#292522] sm:col-span-9">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Dark Espresso Consultation Form Split */}
      <section className="bg-[#1F1B18] py-16 text-[#F8F5EF] sm:py-24">
        <div className="section-wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="group relative aspect-[4/5] w-full overflow-hidden bg-[#2E2925]">
              <video
                ref={videoRef}
                src="/video/stitch.mp4"
                poster="/video/stitch-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Close-up video of fabric being stitched at MYTRAS Design Studio"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause workroom video" : "Play workroom video"}
                className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-[#1F1B18]/70 text-[#F8F5EF] backdrop-blur-sm transition-colors hover:border-[#D4B27E] hover:bg-[#2F4838]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between text-[12px] text-[#BFB6AA]">
              <span>A stitch in progress</span>
              <span>Saravanampatti, Coimbatore</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#D4B27E]">
              Start with a conversation
            </p>
            <h2 className="font-editorial mt-2 text-[clamp(2.4rem,4.4vw,3.8rem)] font-normal leading-[1.02] text-white">
              Book a consultation
            </h2>
            <p className="mt-3 max-w-xl text-[14px] leading-[1.7] text-[#CFC7BC]">
              Tell Sudha a little about what you have in mind. We’ll prepare your WhatsApp
              note right below so you can review it before sending.
            </p>

            <div className="mt-8">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Assurances Strip */}
      <section className="border-b border-[#292522]/12 bg-[#EFE7DA]">
        <div className="section-wrap grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {ASSURANCES.map((item) => (
            <p
              key={item}
              className="text-[13px] font-medium tracking-[0.02em] text-[#292522]"
            >
              {item}
            </p>
          ))}
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="section-wrap py-16 sm:py-24">
        <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#2F4838]">
              Next to KCT · Thudiyalur Road
            </p>
            <h2 className="font-editorial mt-2 text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-none text-[#292522]">
              Find your way here
            </h2>
          </div>
          <a
            href={studio.map}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#292522]/30 px-5 text-[13px] font-medium text-[#292522] hover:border-[#292522]"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="relative overflow-hidden border border-[#292522]/15 bg-[#E9DFD1]">
          <iframe
            aria-label="Map showing MYTRAS Design Studio in Saravanampatti, Coimbatore"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapEmbed}
            title="MYTRAS Design Studio location map"
            className="h-[420px] w-full border-0"
          />
          <div className="flex flex-col justify-between gap-4 bg-[#292522] p-6 text-[#F8F5EF] sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B27E]" />
              <p className="max-w-xl text-[14px] leading-relaxed text-[#E6DDD0]">
                {studio.address}
              </p>
            </div>
            <a
              href={studio.map}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[#D4B27E] underline underline-offset-4 hover:text-white"
            >
              Get directions <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
