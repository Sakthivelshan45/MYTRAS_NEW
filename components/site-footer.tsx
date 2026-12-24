import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { studio } from "@/data/studio";

const phoneNumber = `+${studio.whatsapp.replace("https://wa.me/", "")}`;
const readablePhoneNumber = `${phoneNumber.slice(0, 3)} ${phoneNumber.slice(3, 8)} ${phoneNumber.slice(8)}`;

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#252820] text-[#F2EFE7]">
      {/* Watercolor flowers, bottom right (black background disappears with mix-blend-screen) */}
      <Image
        alt="lotus and hibiscus flowers in watercolor style"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-auto w-[520px] select-none mix-blend-screen sm:w-[760px] lg:w-[1100px]"
        height={900}
        src="/images/footer.png"
        width={1800}
      />

      <div className="section-wrap grid gap-10 py-14 md:grid-cols-2 md:gap-12 md:py-16 xl:grid-cols-[1.2fr_0.9fr_0.8fr_1.3fr]">
        <div>
          <Link aria-label="MYTRAS home" className="relative block h-20 w-20" href="/">
            <Image alt="MYTRAS Design Studio" className="object-contain" fill sizes="80px" src="/logo.png" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">
            Custom stitching and occasion wear, made to measure in Saravanampatti.
          </p>
          <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E4C796] hover:text-white" href={studio.instagram} rel="noreferrer" target="_blank">
            Message us on Instagram <ArrowUpRight size={15} />
          </a>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D4B27E]">Quick links</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/products">Gallery</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/#visit">Reviews</Link>
          </div>
        </nav>


        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D4B27E]">Explore</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <Link href="/services">Services</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/products">Design lookbook</Link>
            <Link href="/customization">Custom stitching</Link>
            <Link href="/about">About Sudha</Link>
            <Link href="/book-appointment">Plan a visit</Link>
          </div>
        </div>
        
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D4B27E]">Studio details</h2>
          <div className="mt-5 grid gap-3 text-sm leading-6 text-white/70">
            <a href={studio.map} rel="noreferrer" target="_blank">{studio.shortAddress}</a>
            <Link href="/contact">{studio.hours} · confirm before visiting</Link>
            <span>Sunday · Closed</span>
            <a href={`tel:${phoneNumber}`}>Call {readablePhoneNumber}</a>
            <a href={studio.whatsapp} rel="noreferrer" target="_blank">WhatsApp the studio</a>
            <div className="flex gap-4 pt-1">
              <a className="underline underline-offset-4" href={studio.instagram} rel="noreferrer" target="_blank">Instagram</a>
              <a className="underline underline-offset-4" href={studio.youtube} rel="noreferrer" target="_blank">YouTube</a>
              <a className="underline underline-offset-4" href={studio.justdial} rel="noreferrer" target="_blank">Justdial</a>
            </div>
          </div>
        </div>
        
      </div>

      <div className="section-wrap flex flex-col gap-3 border-t border-white/15 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} MYTRAS Design Studio. All rights reserved | Designed and developed with love by Sakthivel.</span>
        <div className="flex flex-wrap gap-5">
          <Link href="/policies/shipping">Delivery & payments</Link>
          <Link href="/policies/returns">Fittings & alterations</Link>
          <Link href="/policies/privacy">Privacy</Link>
        </div>
      </div>

      {/* Empty space so the flowers show fully below the text */}
      <div aria-hidden="true" className="h-28 sm:h-40 lg:h-64" />
    </footer>
  );
}