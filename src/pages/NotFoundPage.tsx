import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="inner-atelier flex min-h-[78svh] items-center justify-center bg-[#F8F5EF] px-6 pt-24 text-center text-[#292522]">
      <div className="max-w-xl">
        <p className="text-[12px] font-medium tracking-[0.14em] text-[#2F4838]">
          Page not found
        </p>
        <h1 className="font-editorial mt-3 text-[clamp(3.2rem,7vw,5.5rem)] font-normal leading-[0.95]">
          This thread ended here.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#5E5750]">
          The page you looked for may have moved. Return to the studio home or explore our
          tailoring services below.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#292522] px-6 text-[13px] font-medium text-[#F8F5EF] hover:bg-[#2F4838]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[46px] items-center gap-2 border border-[#292522]/30 px-6 text-[13px] font-medium text-[#292522] hover:border-[#292522]"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
