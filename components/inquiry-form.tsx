"use client";

import { FormEvent, useState } from "react";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";

type InquiryFormProps = {
  kind: "contact" | "customization" | "appointment";
};

const formCopy = {
  contact: {
    title: "Send an enquiry",
    submit: "Send enquiry",
    message: "This demo form is not connected. For a direct reply, send your enquiry to MYTRAS on Instagram.",
  },
  customization: {
    title: "Tell us what you have in mind",
    submit: "Prepare my enquiry",
    message: "This demo form is not connected. Please send these details to MYTRAS on Instagram to discuss your stitching request.",
  },
  appointment: {
    title: "Request a studio visit",
    submit: "Prepare visit request",
    message: "This demo form is not connected and does not reserve a time. Please message MYTRAS on Instagram to confirm your visit.",
  },
};

export function InquiryForm({ kind }: InquiryFormProps) {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const copy = formCopy[kind];

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setStatus({ type: "error", message: "Please check the required fields and try again." });
      return;
    }

    setStatus({ type: "success", message: copy.message });
    form.reset();
  }

  return (
    <form className="grid gap-5" noValidate onSubmit={submitInquiry}>
      <h2 className="font-editorial text-4xl sm:text-5xl">{copy.title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-xs font-semibold">
          Your name <span aria-hidden="true">*</span>
          <input autoComplete="name" className="field" name="name" placeholder="Name" required />
        </label>
        <label className="grid gap-2 text-xs font-semibold">
          What do you need?
          <select className="field bg-[#F2EFE7]" defaultValue="" name="service">
            <option value="">Choose a service</option>
            {studioServices.map((service) => <option key={service.slug} value={service.name}>{service.name}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-xs font-semibold">
          Phone or Instagram username
          <input autoComplete="tel" className="field" name="contact" placeholder="Optional" />
        </label>
        {kind === "contact" && (
          <label className="grid gap-2 text-xs font-semibold">
            Email address
            <input autoComplete="email" className="field" name="email" placeholder="Optional" type="email" />
          </label>
        )}
        {kind === "appointment" && (
          <>
            <label className="grid gap-2 text-xs font-semibold">
              Preferred date <span aria-hidden="true">*</span>
              <input className="field" min={new Date().toISOString().slice(0, 10)} name="date" required type="date" />
            </label>
            <label className="grid gap-2 text-xs font-semibold">
              Preferred time <span aria-hidden="true">*</span>
              <select className="field bg-[#F2EFE7]" name="time" required defaultValue="">
                <option disabled value="">Choose a preferred time</option>
                <option>10:00 am</option>
                <option>12:00 pm</option>
                <option>2:00 pm</option>
                <option>4:00 pm</option>
                <option>6:00 pm</option>
                <option>8:00 pm</option>
              </select>
            </label>
          </>
        )}
        {kind === "customization" && (
          <label className="grid gap-2 text-xs font-semibold">
            Occasion date
            <input className="field" name="occasionDate" type="date" />
          </label>
        )}
      </div>
      <label className="grid gap-2 text-xs font-semibold">
        {kind === "appointment" ? "Anything we should know before you visit?" : "A few details"} <span aria-hidden="true">*</span>
        <textarea className="field min-h-32 resize-y" name="message" placeholder="Fabric, garment, occasion, or alteration..." required />
      </label>
      <p className="text-xs leading-5 text-[#6A6B60]">
        No public phone or email is listed. This website demo does not store or send form entries. Contact the studio directly via Instagram.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button className="button-primary" type="submit">{copy.submit}</button>
        <a className="text-xs font-bold uppercase tracking-[0.06em] text-[#2F4838] underline underline-offset-4" href={studio.instagram} rel="noreferrer" target="_blank">Open Instagram DM</a>
      </div>
      {status && (
        <p aria-live="polite" className={`text-sm leading-6 ${status.type === "success" ? "text-[#44583F]" : "text-[#8F6A2E]"}`} role={status.type === "error" ? "alert" : "status"}>
          {status.message}
        </p>
      )}
    </form>
  );
}
