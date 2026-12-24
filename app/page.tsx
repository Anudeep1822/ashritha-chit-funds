
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const stages = [
  {
    number: "01",
    title: "Subscribers & tickets",
    description:
      "A chit group consists of subscribers who participate through agreed tickets and terms.",
  },
  {
    number: "02",
    title: "Monthly contributions",
    description:
      "Each subscriber contributes the agreed amount according to the scheme's schedule.",
  },
  {
    number: "03",
    title: "Selection & distribution",
    description:
      "The selection process and applicable discount determine the illustrative distribution.",
  },
  {
    number: "04",
    title: "Continuing obligations",
    description:
      "Participation continues according to the agreement and applicable obligations.",
  },
];

const questions = [
  {
    q: "What is a chit fund?",
    a: "A chit is a financial arrangement in which a group of subscribers contribute periodically and a subscriber receives the pooled amount according to the agreed process and applicable rules.",
  },
  {
    q: "What does gross amount mean?",
    a: "The gross amount is the total illustrated pool before considering any discount or applicable deductions.",
  },
  {
    q: "Is the Live Ledger an actual scheme?",
    a: "No. The Live Ledger is an educational calculator using fictional numbers. It does not represent an actual scheme or guaranteed payout.",
  },
];

export default function HomePage() {
  const [discount, setDiscount] = useState(12000);
  const gross = 100000;
  const net = gross - discount;
  const percentage = (discount / gross) * 100;

  function resetLedger() {
    setDiscount(12000);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf8f2] text-[#202c38]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#10283f] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-[#b68c47]/70 to-transparent" />

        <div className="container-main relative grid min-h-[650px] items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <div className="animate-fade-up">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#b68c47]" />
              <span className="text-[10px] font-semibold tracking-[2.5px] text-white/75">
                PART OF ASHRITHA GROUP
              </span>
            </div>

            <p className="eyebrow !text-[#d9bd7c]">
              FINANCIAL CLARITY, BY DESIGN
            </p>

            <h1 className="font-display mt-6 max-w-3xl text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
              Your numbers.
              <span className="block text-[#d9bd7c]">
                Your understanding.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg">
              Financial decisions deserve clarity. Explore the fundamentals
              of chit funds, understand how contributions and distributions
              work, and learn to read the numbers with confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-3 rounded-md bg-[#d9bd7c] px-7 py-4 text-sm font-bold text-[#10283f] transition hover:bg-white"
              >
                Understand how it works
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/examples"
                className="inline-flex items-center gap-3 rounded-md border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore examples
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/15 pt-7">
              <div>
                <p className="font-display text-2xl text-[#d9bd7c]">01</p>
                <p className="mt-1 text-xs text-white/55">Understand</p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#d9bd7c]">02</p>
                <p className="mt-1 text-xs text-white/55">Explore</p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#d9bd7c]">03</p>
                <p className="mt-1 text-xs text-white/55">Make informed decisions</p>
              </div>
            </div>
          </div>

          {/* HERO LEDGER PREVIEW */}
          <div className="relative mx-auto w-full max-w-[490px] animate-fade-up">
            <div className="absolute -inset-5 rounded-3xl bg-[#b68c47]/10 blur-3xl" />
            <div className="relative rounded-2xl border border-white/15 bg-[#18364f] p-6 shadow-2xl sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-[10px] font-bold tracking-[2.5px] text-[#d9bd7c]">
                    THE CLARITY LEDGER
                  </p>
                  <p className="mt-2 text-sm text-white/55">
                    Illustrative financial overview
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <Calculator className="text-[#d9bd7c]" size={22} />
                </div>
              </div>

              <div className="py-9">
                <p className="text-xs text-white/55">
                  Illustrative gross amount
                </p>
                <p className="font-display mt-3 text-4xl text-white sm:text-5xl">
                  ₹1,00,000
                </p>

                <div className="my-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/15" />
                  <ArrowDown className="text-[#d9bd7c]" size={17} />
                  <div className="h-px flex-1 bg-white/15" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/[.04] p-4">
                    <p className="text-[10px] tracking-wider text-white/50">
                      DISCOUNT
                    </p>
                    <p className="mt-3 text-xl font-semibold text-[#d9bd7c]">
                      ₹12,000
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#d9bd7c]/30 bg-[#d9bd7c]/10 p-4">
                    <p className="text-[10px] tracking-wider text-white/50">
                      NET ILLUSTRATION
                    </p>
                    <p className="mt-3 text-xl font-semibold text-white">
                      ₹88,000
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-white/50">
                  Educational example only
                </span>
                <span className="flex items-center gap-2 text-xs text-[#d9bd7c]">
                  <Sparkles size={14} />
                  Live Ledger
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-padding">
        <div className="container-main grid gap-12 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">01 / THE ASHRITHA APPROACH</p>
            <h2 className="font-display mt-5 text-4xl leading-tight md:text-5xl">
              Clarity comes before confidence.
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="text-lg leading-9 text-[#56616b]">
              Understanding a financial arrangement should never feel
              complicated. We present the fundamentals in a structured,
              approachable way so that the terminology, calculations and
              responsibilities are easier to understand.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#00695f]"
            >
              Discover Ashritha
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* LIVE LEDGER */}
      <section className="bg-[#10283f] py-20 text-white md:py-28">
        <div className="container-main">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow !text-[#d9bd7c]">
                02 / INTERACTIVE EXPERIENCE
              </p>
              <h2 className="font-display mt-4 text-4xl md:text-5xl">
                The Live Ledger.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-white/55">
                Change the illustrative discount and see how the numbers
                respond in real time.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-[#d9bd7c]">
              <TrendingUp size={15} />
              Interactive calculator
            </div>
          </div>

          <div className="grid overflow-hidden rounded-2xl border border-white/15 bg-[#18364f] lg:grid-cols-[1.05fr_.95fr]">
            <div className="p-7 sm:p-10 md:p-12">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold tracking-[2px] text-[#d9bd7c]">
                  ADJUST YOUR ILLUSTRATION
                </p>
                <Calculator size={20} className="text-white/45" />
              </div>

              <div className="mt-10">
                <p className="text-sm text-white/55">
                  Illustrative gross amount
                </p>
                <p className="font-display mt-3 text-4xl sm:text-5xl">
                  {money(gross)}
                </p>
              </div>

              <div className="mt-12">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="discount-slider"
                    className="text-sm text-white/70"
                  >
                    Illustrative discount
                  </label>
                  <span className="number text-lg font-semibold text-[#d9bd7c]">
                    {money(discount)}
                  </span>
                </div>

                <input
                  id="discount-slider"
                  type="range"
                  min="0"
                  max="40000"
                  step="500"
                  value={discount}
                  onChange={(event) => setDiscount(Number(event.target.value))}
                  className="mt-7 w-full cursor-pointer accent-[#d9bd7c]"
                />

                <div className="mt-3 flex justify-between text-xs text-white/40">
                  <span>₹0</span>
                  <span>₹40,000</span>
                </div>
              </div>

              <div className="mt-10 rounded-xl border border-white/10 bg-white/[.04] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/55">
                    Discount percentage
                  </span>
                  <span className="font-semibold text-[#d9bd7c]">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#b68c47] transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              <button
                onClick={resetLedger}
                className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-white/55 transition hover:text-[#d9bd7c]"
              >
                <RotateCcw size={14} />
                Reset illustration
              </button>
            </div>

            <div className="flex flex-col justify-center border-t border-white/10 bg-[#0c2237] p-7 sm:p-10 md:p-12 lg:border-l lg:border-t-0">
              <p className="text-[10px] font-bold tracking-[2px] text-[#d9bd7c]">
                YOUR ILLUSTRATIVE BREAKDOWN
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/55">Gross amount</span>
                  <span className="number font-semibold">{money(gross)}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/55">
                    Illustrative discount
                  </span>
                  <span className="number font-semibold text-[#d9bd7c]">
                    − {money(discount)}
                  </span>
                </div>
                <div className="gold-line" />
                <div>
                  <p className="text-xs text-white/50">
                    Net illustrative amount
                  </p>
                  <p className="font-display number mt-3 text-5xl text-[#d9bd7c] sm:text-6xl">
                    {money(net)}
                  </p>
                </div>
              </div>

              <div className="mt-10 rounded-xl border border-[#d9bd7c]/20 bg-[#d9bd7c]/[.06] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-1 shrink-0 text-[#d9bd7c]"
                    size={19}
                  />
                  <p className="text-xs leading-6 text-white/60">
                    This is a fictional educational calculation, not an actual
                    customer payment, scheme quote or promised payout.
                    Applicable terms and deductions may differ.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs text-white/40">
            Formula: Gross amount − illustrative discount = net illustration.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-padding">
        <div className="container-main">
          <div className="max-w-2xl">
            <p className="eyebrow">03 / THE PROCESS</p>
            <h2 className="font-display mt-4 text-4xl md:text-5xl">
              Four stages. A clearer picture.
            </h2>
            <p className="mt-5 leading-8 text-[#74808a]">
              Start with the fundamentals and understand how the different
              parts of a chit arrangement connect.
            </p>
          </div>

          <div className="mt-14 grid gap-0 md:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, index) => (
              <div
                key={stage.number}
                className="border-t border-[#dcd6ca] py-8 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[#b68c47]">
                    {stage.number}
                  </span>
                  {index < 3 && (
                    <ArrowRight
                      size={17}
                      className="hidden text-[#b68c47] lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-8 text-lg font-semibold">{stage.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#74808a]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/how-it-works"
            className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-[#00695f]"
          >
            Explore the complete walkthrough
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="border-y border-[#e8e4da] bg-[#f1efe8] py-20 md:py-24">
        <div className="container-main">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">04 / LEARN THROUGH EXAMPLES</p>
              <h2 className="font-display mt-4 text-4xl md:text-5xl">
                Numbers made understandable.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#74808a]">
                Explore three fictional examples and compare their
                contributions, gross amounts and illustrative discounts.
              </p>
            </div>
            <Link
              href="/examples"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#00695f]"
            >
              All examples
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { name: "Example A", gross: "₹1,00,000", discount: "₹12,000", href: "/examples/example-a" },
              { name: "Example B", gross: "₹1,00,000", discount: "₹10,000", href: "/examples/example-b" },
              { name: "Example C", gross: "₹2,00,000", discount: "₹24,000", href: "/examples/example-c" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group rounded-xl border border-[#e3ded2] bg-white p-7 transition hover:-translate-y-1 hover:border-[#b68c47] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[2px] text-[#00695f]">
                    {item.name.toUpperCase()}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-[#b68c47] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
                <p className="font-display mt-9 text-3xl">{item.gross}</p>
                <p className="mt-2 text-xs text-[#74808a]">
                  Illustrative gross amount
                </p>
                <div className="my-6 h-px bg-[#e8e4da]" />
                <div className="flex justify-between text-sm">
                  <span className="text-[#74808a]">Discount</span>
                  <span className="font-semibold">{item.discount}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#8b9297]">
            All examples are fictional and are not representations of actual
            customer schemes or guaranteed returns.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-main grid gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">05 / COMMON QUESTIONS</p>
            <h2 className="font-display mt-4 text-4xl md:text-5xl">
              Start with a question.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#74808a]">
              Explore straightforward explanations of the terms and concepts
              behind chit funds.
            </p>
            <Link
              href="/questions"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#00695f]"
            >
              Browse all questions
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="divide-y divide-[#e8e4da] border-y border-[#e8e4da]">
            {questions.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold">
                  {item.q}
                  <ChevronRight
                    size={18}
                    className="shrink-0 text-[#b68c47] transition group-open:rotate-90"
                  />
                </summary>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#74808a]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT CTA */}
      <section className="container-main pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-[#00695f] px-7 py-14 text-white sm:px-12 md:py-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10" />

          <div className="relative flex flex-wrap items-center justify-between gap-9">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[2.5px] text-white/60">
                ASHRITHA / CUSTOMER ASSISTANCE
              </p>
              <h2 className="font-display mt-5 text-4xl md:text-5xl">
                Clarity starts with the right conversation.
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/70">
                Find useful questions to ask, explore branch information and
                prepare for an informed conversation.
              </p>
            </div>

            <Link
              href="/support"
              className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#faf8f2] px-7 py-4 text-sm font-bold text-[#10283f] transition hover:bg-[#d9bd7c]"
            >
              Visit support
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* DISCLOSURE */}
      <section className="border-t border-[#e8e4da] py-8">
        <div className="container-main flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#74808a]">
            <CheckCircle2 size={16} className="text-[#00695f]" />
            Educational content. Verify official terms before making decisions.
          </div>
          <Link
            href="/disclosures"
            className="text-xs font-semibold text-[#00695f] hover:underline"
          >
            Read disclosures →
          </Link>
        </div>
      </section>
    </main>
  );
}
