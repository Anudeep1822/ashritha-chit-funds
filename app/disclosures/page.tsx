
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Info,
  ShieldCheck,
  Scale,
} from "lucide-react";

const disclosures = [
  {
    icon: BookOpen,
    title: "Educational purpose",
    text: "This website is designed to explain chit fund concepts, terminology and illustrative calculations. It should not be treated as financial, investment, legal or tax advice.",
  },
  {
    icon: Info,
    title: "Illustrative examples",
    text: "All example figures, ticket counts, contribution amounts, discounts and net amounts are fictional educational illustrations. They do not represent an actual scheme, guaranteed payout or offer to join.",
  },
  {
    icon: Scale,
    title: "Applicable terms and laws",
    text: "Actual chit fund arrangements are governed by their applicable agreements, disclosures and relevant laws. Visitors should independently review the applicable documents and seek qualified advice where necessary.",
  },
  {
    icon: ShieldCheck,
    title: "Verify before making a decision",
    text: "Verify the legal identity of the entity, applicable registration details, authorised representatives, scheme terms and official payment instructions through reliable official sources before making any commitment.",
  },
];

export default function DisclosuresPage() {
  return (
    <main className="min-h-screen bg-[#faf8f2]">
      <section className="bg-[#10283f] px-6 py-20 text-white md:py-28">
        <div className="container-main">
          <p className="mb-5 text-xs font-semibold tracking-[3px] text-[#d9bd7c]">
            TRANSPARENCY & INFORMATION
          </p>

          <h1 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Clarity begins
            <br />
            <span className="text-[#d9bd7c]">with disclosure.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Important information about the purpose, examples, limitations
            and publication status of this educational experience.
          </p>
        </div>
      </section>

      <section className="container-main py-16 md:py-20">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">IMPORTANT INFORMATION</p>
          <h2 className="mt-3 font-display text-3xl text-[#132c46] md:text-4xl">
            Please read before relying on any information.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#74808a]">
            The following disclosures are educational website content.
            They are not a substitute for approved company disclosures
            or scheme-specific documentation.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {disclosures.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="border border-[#e8e4da] bg-white p-7 md:p-9"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f1ed] text-[#00695f]">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs tracking-widest text-[#b68c47]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-[#132c46]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#74808a]">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f1efe8] px-6 py-16">
        <div className="container-main">
          <div className="flex items-start gap-4 border-l-2 border-[#b68c47] bg-white p-7 md:p-9">
            <FileText
              size={24}
              className="mt-1 shrink-0 text-[#b68c47]"
            />

            <div>
              <p className="text-xs font-bold tracking-[2px] text-[#9a8057]">
                PUBLICATION STATUS
              </p>

              <h2 className="mt-3 font-display text-2xl text-[#132c46]">
                Draft pending approval
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#74808a]">
                Company-specific legal identity, registration information,
                statutory disclosures, authorised contact details and
                applicable policy wording have not been independently
                verified for this project. These details must be supplied
                and approved by the company before public production use.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main py-16">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">CONTINUE EXPLORING</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46]">
              Understand the process.
            </h2>
            <p className="mt-3 text-sm text-[#74808a]">
              Explore educational explanations and fictional examples.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 bg-[#132c46] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#00695f]"
            >
              How it works
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/examples"
              className="inline-flex items-center gap-2 border border-[#b68c47] px-5 py-4 text-sm font-semibold text-[#132c46] transition hover:bg-[#b68c47] hover:text-white"
            >
              View examples
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
