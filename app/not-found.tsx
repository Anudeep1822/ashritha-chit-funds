
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#faf8f2] px-6 py-20">
      <div className="container-main text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#b68c47]/50 text-[#b68c47]">
          <Compass size={28} />
        </div>

        <p className="mt-9 text-xs font-bold tracking-[4px] text-[#00695f]">
          ASHRITHA · PAGE NOT FOUND
        </p>

        <h1 className="mt-5 font-display text-7xl text-[#132c46] md:text-9xl">
          404
        </h1>

        <div className="gold-line mx-auto mt-7 max-w-xs" />

        <h2 className="mt-8 font-display text-3xl text-[#132c46] md:text-4xl">
          This page isn't on our ledger.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#74808a]">
          The page you are looking for may have moved, or the address
          may be incorrect. Let's help you find the right information.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#132c46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#00695f]"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <Link
            href="/support"
            className="inline-flex items-center justify-center gap-2 border border-[#b68c47] px-7 py-4 text-sm font-semibold text-[#132c46] transition hover:bg-[#b68c47] hover:text-white"
          >
            Find assistance
            <ArrowRight size={16} />
          </Link>
        </div>

        <p className="mt-14 text-[10px] tracking-[2px] text-[#9a9284]">
          FINANCIAL CLARITY, BY DESIGN.
        </p>
      </div>
    </main>
  );
}
