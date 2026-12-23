import { AlertCircle, ArrowUpRight, Check, ChevronDown, Copy, MessageCircle } from "lucide-react";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";
import { useShortlist } from "../src/context/shortlist-context";

interface AtelierInquiryFormProps {
  mode: "appointment" | "customization";
  defaultService?: string;
}

const TIME_SLOTS = [
  "10:30 am",
  "12:00 pm",
  "2:30 pm",
  "4:30 pm",
  "6:00 pm",
  "7:30 pm",
];

const FABRIC_OPTIONS = [
  "Bringing my own fabric",
  "Saree for custom blouse",
  "Need design & fabric guidance",
  "Existing garment for alteration",
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const inputBase =
  "mt-2 h-[48px] w-full rounded-[2px] border border-[#292522]/15 bg-white px-4 text-[14px] text-[#292522] placeholder:text-[#968E84] transition-colors focus:border-[#2F4838] focus:outline-none focus:ring-1 focus:ring-[#2F4838]/30";

const labelBase =
  "block text-[11px] font-semibold uppercase tracking-[0.11em] text-[#4E4842]";

export function AtelierInquiryForm({
  mode,
  defaultService = studioServices[0].name,
}: AtelierInquiryFormProps) {
  const { items: savedLooks } = useShortlist();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [fabricStatus, setFabricStatus] = useState(FABRIC_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [notes, setNotes] = useState("");
  const [includeSavedLooks, setIncludeSavedLooks] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val && new Date(`${val}T00:00:00`).getDay() === 0) {
      setDate("");
      setError("The studio is closed on Sundays. Please select Monday through Saturday.");
      return;
    }
    setError(null);
    setDate(val);
  };

  const buildMessage = () => {
    const lines = [
      mode === "appointment"
        ? "Hello MYTRAS, I would like to book a studio visit."
        : "Hello MYTRAS, I would like to enquire about custom stitching.",
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      `Service: ${service}`,
      `Fabric / Garment: ${fabricStatus}`,
      date
        ? mode === "appointment"
          ? `Preferred Visit: ${date} at ${timeSlot}`
          : `Occasion Date: ${date}`
        : "",
      includeSavedLooks && savedLooks.length > 0
        ? `Saved Looks: ${savedLooks.map((l) => l.title).join(", ")}`
        : "",
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please share your name so Sudha knows who to greet.");
      return;
    }
    if (mode === "appointment" && !date) {
      setError("Please choose a preferred date (Monday–Saturday).");
      return;
    }
    setError(null);
    setReadyMessage(buildMessage());
  };

  const handleCopy = async () => {
    if (!readyMessage) return;
    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = readyMessage
    ? `${studio.whatsapp}?text=${encodeURIComponent(readyMessage)}`
    : studio.whatsapp;

  return (
    <div className="border border-[#292522]/12 bg-[#FBF8F3] p-6 text-[#292522] shadow-[0_18px_50px_-32px_rgba(31,27,24,0.28)] sm:p-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 border-b border-[#292522]/12 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
            {mode === "appointment" ? "Private consultation" : "Custom brief"}
          </p>
          <h2 className="font-editorial mt-2 text-[2.1rem] font-normal leading-[1.08] text-[#292522] sm:text-[2.6rem]">
            {mode === "appointment"
              ? "Arrange your studio visit"
              : "Tell Sudha what you envision"}
          </h2>
        </div>
        <p className="text-[12px] text-[#716A63]">Fields marked * are required</p>
      </div>

      {readyMessage ? (
        <div className="pt-8">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2F4838] text-white">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-editorial text-3xl text-[#292522]">
                Your note is ready to send
              </h3>
              <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-[#5E5750]">
                Nothing is stored on this website. Open WhatsApp below with your details
                pre-filled, or copy the message to share on Instagram.
              </p>
            </div>
          </div>

          <div className="mt-6 border-l-2 border-[#2F4838] bg-[#F4EFE7] p-5">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4838]">
              Prepared message
            </p>
            <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-[1.7] text-[#292522]">
              {readyMessage}
            </pre>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] bg-[#2F4838] px-6 text-[13px] font-medium tracking-[0.03em] text-white transition-colors hover:bg-[#223629]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open in WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-[#292522]/25 bg-white px-5 text-[13px] font-medium text-[#292522] transition-colors hover:border-[#2F4838] hover:text-[#2F4838]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? "Copied" : "Copy note"}</span>
            </button>

            <a
              href={studio.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-[13px] font-medium text-[#2F4838] underline underline-offset-4 hover:text-[#292522]"
            >
              Instagram DM
            </a>
          </div>

          <button
            type="button"
            onClick={() => setReadyMessage(null)}
            className="mt-7 text-[13px] text-[#5E5750] underline underline-offset-4 transition-colors hover:text-[#292522]"
          >
            Edit details
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-8" noValidate>
          {/* Section 01: Contact Details */}
          <fieldset className="space-y-4">
            <legend className="flex w-full items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4838]">
              <span className="tabular-nums text-[#B18A55]">01</span>
              <span>Your details</span>
              <span className="h-px flex-1 bg-[#292522]/10" />
            </legend>

            <div className="grid gap-5 pt-1 sm:grid-cols-2">
              <div>
                <label htmlFor={`${mode}-name`} className={labelBase}>
                  Full name <span className="text-[#2F4838]">*</span>
                </label>
                <input
                  id={`${mode}-name`}
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your name"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor={`${mode}-phone`} className={labelBase}>
                  Phone or Instagram
                </label>
                <input
                  id={`${mode}-phone`}
                  type="text"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210 or @handle"
                  className={inputBase}
                />
              </div>
            </div>
          </fieldset>

          {/* Section 02: Garment & Service */}
          <fieldset className="space-y-4">
            <legend className="flex w-full items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4838]">
              <span className="tabular-nums text-[#B18A55]">02</span>
              <span>Service &amp; garment</span>
              <span className="h-px flex-1 bg-[#292522]/10" />
            </legend>

            <div className="space-y-5 pt-1">
              <div>
                <p className={labelBase}>Select service</p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {studioServices.map((item) => {
                    const active = service === item.name;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => setService(item.name)}
                        aria-pressed={active}
                        className={`flex min-h-[46px] items-center justify-between rounded-[2px] border px-4 text-left text-[13px] transition-colors ${
                          active
                            ? "border-[#2F4838] bg-[#2F4838] font-medium text-white"
                            : "border-[#292522]/15 bg-white text-[#292522] hover:border-[#2F4838]/60"
                        }`}
                      >
                        <span className="truncate pr-2">{item.name}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#E4C796]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor={`${mode}-fabric`} className={labelBase}>
                  Fabric &amp; garment stage
                </label>
                <div className="relative mt-2">
                  <select
                    id={`${mode}-fabric`}
                    value={fabricStatus}
                    onChange={(e) => setFabricStatus(e.target.value)}
                    className={`${inputBase} mt-0 appearance-none pr-10 cursor-pointer`}
                  >
                    {FABRIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5750]"
                  />
                </div>
              </div>
            </div>
          </fieldset>

          {/* Section 03: Schedule & Notes */}
          <fieldset className="space-y-4">
            <legend className="flex w-full items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4838]">
              <span className="tabular-nums text-[#B18A55]">03</span>
              <span>{mode === "appointment" ? "Preferred timing & notes" : "Occasion & notes"}</span>
              <span className="h-px flex-1 bg-[#292522]/10" />
            </legend>

            <div className="space-y-5 pt-1">
              <div className={`grid gap-5 ${mode === "appointment" ? "sm:grid-cols-2" : ""}`}>
                <div>
                  <label htmlFor={`${mode}-date`} className={labelBase}>
                    {mode === "appointment" ? (
                      <>
                        Preferred date <span className="text-[#2F4838]">*</span>
                      </>
                    ) : (
                      "Occasion date (optional)"
                    )}
                  </label>
                  <input
                    id={`${mode}-date`}
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={handleDateChange}
                    className={inputBase}
                  />
                  <p className="mt-1.5 text-[11.5px] text-[#716A63]">
                    Open Monday – Saturday · Closed Sundays
                  </p>
                </div>

                {mode === "appointment" && (
                  <div>
                    <p className={labelBase}>Preferred window</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            aria-pressed={active}
                            className={`h-[48px] rounded-[2px] border text-[12px] font-medium tabular-nums transition-colors ${
                              active
                                ? "border-[#1F1B18] bg-[#1F1B18] text-[#F8F5EF]"
                                : "border-[#292522]/15 bg-white text-[#292522] hover:border-[#2F4838]/60"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor={`${mode}-notes`} className={labelBase}>
                  Notes about silhouette, embroidery, or references
                </label>
                <textarea
                  id={`${mode}-notes`}
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share neckline preferences, saree colour, or timeline..."
                  className="mt-2 w-full resize-y rounded-[2px] border border-[#292522]/15 bg-white p-4 text-[14px] leading-relaxed text-[#292522] placeholder:text-[#968E84] transition-colors focus:border-[#2F4838] focus:outline-none focus:ring-1 focus:ring-[#2F4838]/30"
                />
              </div>

              {savedLooks.length > 0 && (
                <label className="flex cursor-pointer items-center gap-3 rounded-[2px] border border-[#2F4838]/20 bg-[#EFE7DA]/55 px-4 py-3 text-[13px] text-[#292522]">
                  <input
                    type="checkbox"
                    checked={includeSavedLooks}
                    onChange={(e) => setIncludeSavedLooks(e.target.checked)}
                    className="h-4 w-4 accent-[#2F4838]"
                  />
                  <span>
                    Include my <strong>{savedLooks.length}</strong> saved{" "}
                    {savedLooks.length === 1 ? "look" : "looks"} in this note
                  </span>
                </label>
              )}
            </div>
          </fieldset>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 border-l-2 border-[#8F6A2E] bg-[#EFE7DA]/70 px-4 py-3 text-[13px] font-medium text-[#5A421B]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6A2E]" />
              <span>{error}</span>
            </div>
          )}

          {/* Action Footer */}
          <div className="flex flex-col gap-4 border-t border-[#292522]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-[2px] bg-[#2F4838] px-8 text-[13px] font-medium tracking-[0.04em] text-white transition-colors hover:bg-[#223629]"
            >
              <span>
                {mode === "appointment" ? "Prepare Visit Request" : "Prepare Custom Brief"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href={studio.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#2F4838] underline underline-offset-4 transition-colors hover:text-[#292522]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Or chat directly on WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
