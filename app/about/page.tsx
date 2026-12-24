
import Link from "next/link";
import { ArrowRight, ShieldCheck, BookOpen, Compass } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-[var(--paper)]">
      <section className="bg-[var(--navy)] py-24 text-white">
        <div className="container-main">
          <p className="eyebrow !text-[#d9bd7c]">ABOUT ASHRITHA</p>
          <h1 className="font-display mt-6 max-w-3xl text-5xl leading-tight sm:text-6xl">
            Clarity begins with
            <span className="block italic text-[#d9bd7c]">understanding.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">
            An introduction to Ashritha Chit Funds, its educational
            approach and the information visitors should understand
            before exploring a chit fund arrangement.
          </p>
          <p className="mt-10 text-xs tracking-[2px] text-[#d9bd7c]">
            PART OF ASHRITHA GROUP
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">OUR INTRODUCTION</p>
            <h2 className="font-display mt-5 text-4xl leading-tight text-[var(--navy)] sm:text-5xl">
              Information that puts understanding first.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-8 text-[var(--muted)]">
            <p>
              Ashritha Chit Funds is presented as part of Ashritha Group.
              This website is designed to introduce visitors to key chit
              fund concepts through accessible explanations and
              illustrative financial examples.
            </p>
            <p>
              Our website focuses on helping visitors understand the
              terminology, contribution structure, selection process,
              deductions and continuing responsibilities commonly
              associated with chit fund arrangements.
            </p>
            <p>
              Visitors should review the relevant scheme documents,
              agreements and verified company information before
              making any financial decision.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f0eee7] py-20">
        <div className="container-main">
          <div className="max-w-2xl">
            <p className="eyebrow">WHAT THIS WEBSITE OFFERS</p>
            <h2 className="font-display mt-5 text-4xl text-[var(--navy)] sm:text-5xl">
              A structured way to explore.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Clear explanations",
                text: "Understand common terminology and the stages involved in a chit fund arrangement.",
              },
              {
                icon: Compass,
                title: "Illustrative examples",
                text: "Explore fictional numerical examples and see how gross amounts, discounts and net illustrations relate.",
              },
              {
                icon: ShieldCheck,
                title: "Informed questions",
                text: "Prepare questions about agreements, obligations, disclosures and verified information.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-[var(--line)] bg-white p-8">
                  <Icon size={25} className="text-[var(--teal)]" />
                  <h3 className="font-display mt-7 text-2xl text-[var(--navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="rounded-3xl bg-[var(--navy)] p-8 text-white sm:p-12">
            <p className="eyebrow !text-[#d9bd7c]">IMPORTANT INFORMATION</p>
            <h2 className="font-display mt-5 text-3xl sm:text-4xl">
              Understand the details before proceeding.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60">
              Company registration details, statutory disclosures,
              official contact information and scheme-specific terms
              must be verified and approved before publication.
              This page does not make claims about registrations,
              approvals, awards or operating history.
            </p>

            <Link
              href="/disclosures"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#b68c47] px-6 py-4 text-sm font-semibold text-[#132c46]"
            >
              View disclosures
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
