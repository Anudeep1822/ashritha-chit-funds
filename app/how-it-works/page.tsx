
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Users,
  Wallet,
  Scale,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Subscribers and tickets",
    icon: Users,
    heading: "Understand the group structure.",
    description:
      "A chit fund arrangement involves a group of subscribers participating according to an agreed structure. A ticket represents a subscriber's participation in that arrangement.",
    points: [
      "Understand the total number of tickets.",
      "Review the duration and agreed schedule.",
      "Read the subscriber's rights and responsibilities.",
    ],
  },
  {
    number: "02",
    title: "Monthly contributions",
    icon: Wallet,
    heading: "Contributions form the gross amount.",
    description:
      "Subscribers make contributions according to the applicable agreement and schedule. The combined contributions form the gross amount for a particular instalment.",
    points: [
      "Understand the contribution per ticket.",
      "Check the due dates and payment terms.",
      "Review applicable late-payment provisions.",
    ],
  },
  {
    number: "03",
    title: "Selection and distribution",
    icon: Scale,
    heading: "Understand the selection process.",
    description:
      "A subscriber may be selected according to the process and conditions defined in the agreement. Discounts or deductions may affect the amount distributed.",
    points: [
      "Understand the applicable selection method.",
      "Review how discounts are determined.",
      "Check all deductions and distribution conditions.",
    ],
  },
  {
    number: "04",
    title: "Continuing obligations",
    icon: RefreshCw,
    heading: "Responsibilities continue.",
    description:
      "Selection does not automatically end every obligation. Continuing contributions and other responsibilities depend on the applicable agreement and rules.",
    points: [
      "Understand future contribution obligations.",
      "Review the agreement after selection.",
      "Keep records of payments and communications.",
    ],
  },
];

export default function HowItWorksPage() {
  const [active, setActive] = useState(0);
  const current = stages[active];
  const Icon = current.icon;

  const next = () => setActive((value) => Math.min(value + 1, stages.length - 1));
  const previous = () => setActive((value) => Math.max(value - 1, 0));

  return (
    <main className="bg-[var(--paper)]">
      <section className="bg-[var(--navy)] py-24 text-white">
        <div className="container-main">
          <p className="eyebrow !text-[#d9bd7c]">THE PROCESS</p>
          <h1 className="font-display mt-6 max-w-3xl text-5xl leading-tight sm:text-6xl">
            How chit funds
            <span className="block italic text-[#d9bd7c]">work.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">
            Explore the key stages of a typical chit fund structure.
            Move through each stage to understand the concepts and
            questions worth reviewing.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">INTERACTIVE WALKTHROUGH</p>
              <h2 className="font-display mt-3 text-3xl text-[var(--navy)]">
                Explore the four stages
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActive(0)}
              className="flex items-center gap-2 text-xs font-semibold text-[var(--teal)]"
            >
              <RotateCcw size={15} />
              Reset walkthrough
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
            <div className="space-y-3">
              {stages.map((stage, index) => {
                const StageIcon = stage.icon;
                const selected = active === index;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={selected ? "step" : undefined}
                    className={`flex w-full items-center gap-4 border p-5 text-left transition ${
                      selected
                        ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                        : "border-[var(--line)] bg-white text-[var(--ink)] hover:border-[#b68c47]"
                    }`}
                  >
                    <span className={`font-display text-2xl ${
                      selected ? "text-[#d9bd7c]" : "text-[#b68c47]"
                    }`}>
                      {stage.number}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold">
                        {stage.title}
                      </span>
                      <span className={`mt-1 block text-xs ${
                        selected ? "text-white/50" : "text-[var(--muted)]"
                      }`}>
                        Stage {index + 1} of 4
                      </span>
                    </span>
                    <StageIcon size={19} />
                  </button>
                );
              })}
            </div>

            <div className="border border-[var(--line)] bg-white p-7 sm:p-10 lg:p-12">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[2px] text-[var(--teal)]">
                  STAGE {current.number}
                </span>
                <span className="text-xs text-[var(--muted)]">
                  {active + 1} / 4
                </span>
              </div>

              <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#e7f1ed] text-[var(--teal)]">
                <Icon size={27} />
              </div>

              <h2 className="font-display mt-7 text-3xl leading-tight text-[var(--navy)] sm:text-4xl">
                {current.heading}
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)]">
                {current.description}
              </p>

              <div className="mt-9 border-t border-[var(--line)] pt-7">
                <p className="text-xs font-semibold tracking-[1.5px] text-[var(--navy)]">
                  WHAT TO UNDERSTAND
                </p>
                <div className="mt-5 space-y-4">
                  {current.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[var(--teal)]" />
                      <p className="text-sm text-[var(--muted)]">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[var(--line)] pt-7">
                <button
                  type="button"
                  onClick={previous}
                  disabled={active === 0}
                  className="flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-xs font-semibold text-[var(--navy)] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowLeft size={15} />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={next}
                  disabled={active === stages.length - 1}
                  className="flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next stage
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f0eee7] py-20">
        <div className="container-main">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">IMPORTANT DISTINCTION</p>
            <h2 className="font-display mt-5 text-3xl text-[var(--navy)] sm:text-4xl">
              Gross amount is not the same as net amount.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
              The gross amount represents the combined contributions.
              A net illustration subtracts an assumed discount from
              that gross amount. Actual distributions, deductions,
              payment obligations and eligibility depend on the
              applicable agreement and verified terms.
            </p>
            <Link
              href="/examples"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--navy)] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[var(--teal)]"
            >
              Explore numerical examples
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
