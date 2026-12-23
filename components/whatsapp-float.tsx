"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { studio } from "@/data/studio";

export function WhatsAppFloat() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <a
      aria-label="Chat with MYTRAS Design Studio on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-colors hover:bg-[#1DA851] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b2f2a] sm:bottom-7 sm:right-7"
      href={studio.whatsapp}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle aria-hidden="true" size={26} />
    </a>
  );
}
