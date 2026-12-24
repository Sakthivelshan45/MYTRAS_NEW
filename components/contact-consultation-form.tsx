import { AlertCircle, ArrowUpRight, Check, ChevronDown, Copy, MessageCircle } from "lucide-react";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { studio } from "@/data/studio";

const services = [
  "Designer saree blouse",
  "Bridal and festive wear",
  "Lehenga or gown",
  "Salwar and chudidar",
  "Kids' occasion wear",
  "Alterations",
  "Other",
];

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const fieldClasses =
  "mt-2 h-[48px] w-full rounded-[2px] border border-[#F8F5EF]/18 bg-[#1B1815] px-4 text-[14px] text-[#F8F5EF] placeholder:text-[#8E857B] transition-colors focus:border-[#D4B27E] focus:outline-none focus:ring-1 focus:ring-[#D4B27E]/35";

const labelClasses =
  "block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D8CEC1]";

export function ConsultationForm() {
  const [status, setStatus] = useState<{ type: "error" | "ready"; text: string } | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleDateChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.currentTarget.value;
    if (value && new Date(`${value}T00:00:00`).getDay() === 0) {
      event.currentTarget.value = "";
      setStatus({
        type: "error",
        text: "The studio is closed on Sundays. Please choose Monday through Saturday.",
      });
      return;
    }
    setStatus(null);
  }

  function submitConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nameField = form.elements.namedItem("name");
    const phoneField = form.elements.namedItem("phone");
    const serviceField = form.elements.namedItem("service");
    const dateField = form.elements.namedItem("date");

    if (
      !(nameField instanceof HTMLInputElement) ||
      !(phoneField instanceof HTMLInputElement) ||
      !(serviceField instanceof HTMLSelectElement) ||
      !(dateField instanceof HTMLInputElement)
    ) {
      setStatus({
        type: "error",
        text: "We couldn’t read the form details. Please try again.",
      });
      return;
    }

    if (!nameField.value.trim()) {
      setStatus({
        type: "error",
        text: "Please enter your full name.",
      });
      nameField.focus();
      return;
    }

    const rawPhoneNumber = phoneField.value.trim();
    const enteredDigits = rawPhoneNumber.replace(/\D/g, "");
    const nationalNumber =
      enteredDigits.length === 12 && enteredDigits.startsWith("91")
        ? enteredDigits.slice(2)
        : enteredDigits;

    if (!/^(?:\+?91 ?)?[6-9]\d{4} ?\d{5}$/.test(rawPhoneNumber)) {
      setStatus({
        type: "error",
        text: "Please enter a valid 10-digit Indian mobile number (with or without +91).",
      });
      phoneField.focus();
      return;
    }

    if (!serviceField.value) {
      setStatus({
        type: "error",
        text: "Please select the service you are enquiring about.",
      });
      serviceField.focus();
      return;
    }

    if (!dateField.value) {
      setStatus({
        type: "error",
        text: "Please choose a preferred date (Monday–Saturday).",
      });
      dateField.focus();
      return;
    }

    if (new Date(`${dateField.value}T00:00:00`).getDay() === 0) {
      dateField.value = "";
      setStatus({
        type: "error",
        text: "The studio is closed on Sundays. Please choose another date.",
      });
      return;
    }

    const values = new FormData(form);
    const message = [
      "Hello MYTRAS, I’d like to book a consultation.",
      `Name: ${String(values.get("name") || "").trim()}`,
      `Phone: +91 ${nationalNumber}`,
      `Service: ${values.get("service")}`,
      `Preferred date: ${values.get("date")}`,
      String(values.get("message") || "").trim()
        ? `Message: ${String(values.get("message") || "").trim()}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    setPreparedMessage(message);
    setStatus({
      type: "ready",
      text: "Your message is ready below. Open WhatsApp or copy it to send.",
    });
  }

  async function handleCopy() {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const whatsappUrl = preparedMessage
    ? `${studio.whatsapp}?text=${encodeURIComponent(preparedMessage)}`
    : studio.whatsapp;

  return (
    <div className="border border-[#D4B27E]/20 bg-[#25211D] p-6 sm:p-9">
      <form className="space-y-6" onSubmit={submitConsultation} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClasses} htmlFor="consultation-name">
              Full name <span className="text-[#D4B27E]">*</span>
            </label>
            <input
              autoComplete="name"
              className={fieldClasses}
              id="consultation-name"
              name="name"
              placeholder="Your full name"
              required
              onChange={() => status?.type === "error" && setStatus(null)}
            />
          </div>

          <div>
            <label className={labelClasses} htmlFor="consultation-phone">
              Mobile number <span className="text-[#D4B27E]">*</span>
            </label>
            <input
              autoComplete="tel"
              className={fieldClasses}
              id="consultation-phone"
              inputMode="tel"
              name="phone"
              placeholder="+91 98765 43210"
              required
              type="tel"
              onChange={() => status?.type === "error" && setStatus(null)}
            />
          </div>

          <div>
            <label className={labelClasses} htmlFor="consultation-service">
              Service <span className="text-[#D4B27E]">*</span>
            </label>
            <div className="relative mt-2">
              <select
                className={`${fieldClasses} mt-0 cursor-pointer appearance-none pr-10`}
                defaultValue=""
                id="consultation-service"
                name="service"
                required
                onChange={() => status?.type === "error" && setStatus(null)}
              >
                <option disabled value="">
                  Choose a service
                </option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A99F94]"
              />
            </div>
          </div>

          <div>
            <label className={labelClasses} htmlFor="consultation-date">
              Preferred date <span className="text-[#D4B27E]">*</span>
            </label>
            <input
              className={`${fieldClasses} [color-scheme:dark]`}
              id="consultation-date"
              min={getLocalDate()}
              name="date"
              onChange={handleDateChange}
              required
              type="date"
            />
            <p className="mt-1.5 text-[11px] text-[#A99F94]">Monday – Saturday · Closed Sundays</p>
          </div>
        </div>

        <div>
          <label className={labelClasses} htmlFor="consultation-message">
            Notes <span className="font-normal normal-case tracking-normal text-[#968E84]">(optional)</span>
          </label>
          <textarea
            className="mt-2 w-full resize-y rounded-[2px] border border-[#F8F5EF]/18 bg-[#1B1815] p-4 text-[14px] leading-relaxed text-[#F8F5EF] placeholder:text-[#8E857B] transition-colors focus:border-[#D4B27E] focus:outline-none focus:ring-1 focus:ring-[#D4B27E]/35"
            id="consultation-message"
            name="message"
            placeholder="Share a little about the garment, occasion, or fit you have in mind"
            rows={3}
          />
        </div>

        {status && (
          <div
            aria-live="polite"
            role="status"
            className={`flex items-start gap-2.5 border-l-2 px-4 py-3 text-[13px] ${
              status.type === "error"
                ? "border-[#E4C796] bg-[#1B1815] text-[#E4C796]"
                : "border-[#D4B27E] bg-[#1B1815] text-[#D4B27E]"
            }`}
          >
            {status.type === "error" ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F8F5EF]/12 pt-5">
          <button
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] bg-[#D4B27E] px-7 text-[13px] font-medium tracking-[0.04em] text-[#1E1A17] transition-colors hover:bg-[#E4C796]"
            type="submit"
          >
            <span>Prepare WhatsApp Message</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <span className="text-[12px] text-[#968E84]">No details stored online</span>
        </div>
      </form>

      {preparedMessage && (
        <div className="mt-7 border-l-2 border-[#D4B27E] bg-[#181512] p-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D4B27E]">
            Ready to send
          </p>
          <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-[1.7] text-[#E9DFD1]">
            {preparedMessage}
          </pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#2F4838] px-5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#223629]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open in WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#F8F5EF]/25 px-4 text-[12.5px] font-medium text-[#F8F5EF] transition-colors hover:border-[#D4B27E] hover:text-[#D4B27E]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied" : "Copy text"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
