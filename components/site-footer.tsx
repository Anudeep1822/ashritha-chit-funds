
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "About Ashritha", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Illustrative examples", href: "/examples" },
  { label: "Common questions", href: "/questions" },
  { label: "Branch information", href: "/branches" },
  { label: "Help & support", href: "/support" },
  { label: "Visit checklist", href: "/visit-checklist" },
  { label: "Disclosures", href: "/disclosures" },
  { label: "Privacy", href: "/privacy" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#10283f] text-white">
      <div className="container-main py-16">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b68c47]/60 font-display text-xl text-[#d9bd7c]">
                A
              </div>
              <div>
                <p className="font-display text-2xl">Ashritha</p>
                <p className="text-[9px] tracking-[2.5px] text-[#c6ad78]">
                  CHIT FUNDS
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/55">
              A clearer way to understand chit funds. Explore the process,
              review illustrative examples and prepare informed questions.
            </p>

            <p className="mt-5 text-xs tracking-wide text-[#c6ad78]">
              PART OF ASHRITHA GROUP
            </p>
          </div>

          <div>
            <p className="mb-6 text-xs font-semibold tracking-[2px] text-[#d9bd7c]">
              EXPLORE
            </p>
            <div className="flex flex-col gap-4">
              {footerLinks.slice(0, 5).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-white/65 transition-colors hover:text-[#d9bd7c]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-6 text-xs font-semibold tracking-[2px] text-[#d9bd7c]">
              INFORMATION
            </p>
            <div className="flex flex-col gap-4">
              {footerLinks.slice(5).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex w-fit items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#d9bd7c]"
                >
                  {link.label}
                  <ArrowUpRight size={12} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="my-10 h-px bg-white/10" />

        <div className="flex flex-col justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <p>© 2026 Ashritha Chit Funds. All rights reserved.</p>
          <p>Educational information only · Examples are illustrative</p>
        </div>
      </div>
    </footer>
  );
}
