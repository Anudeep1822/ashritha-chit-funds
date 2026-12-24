
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  RotateCcw,
  Scale,
  Sparkles,
} from "lucide-react";

const examples = [
  {
    id: "a",
    name: "Example A",
    tickets: 20,
    months: 20,
    contribution: 5000,
    gross: 100000,
    discount: 12000,
    net: 88000,
    description: "A 20-ticket illustration with a ₹5,000 monthly contribution per ticket.",
  },
  {
    id: "b",
    name: "Example B",
    tickets: 25,
    months: 25,
    contribution: 4000,
    gross: 100000,
    discount: 10000,
    net: 90000,
    description: "A 25-ticket illustration with a ₹4,000 monthly contribution per ticket.",
  },
  {
    id: "c",
    name: "Example C",
    tickets: 20,
    months: 20,
    contribution: 10000,
    gross: 200000,
    discount: 24000,
    net: 176000,
    description: "A larger 20-ticket illustration with a ₹10,000 monthly contribution per ticket.",
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ExamplesPage() {
  const [selected, setSelected] = useState("a");
  const [discount, setDiscount] = useState(12000);
  const [compare, setCompare] = useState("b");

  const active = examples.find((item) => item.id === selected) ?? examples[0];
  const comparison = examples.find((item) => item.id === compare) ?? examples[1];

  const net = active.gross - discount;

  function chooseExample(id: string) {
    const item = examples.find((example) => example.id === id);
    if (!item) return;
    setSelected(id);
    setDiscount(item.discount);
  }

  function reset() {
    setDiscount(active.discount);
  }

  return (
    <main className="min-h-screen bg-[#faf8f2] text-[#202c38]">
      <section className="bg-[#10283f] pb-20 pt-20 text-white">
        <div className="container-main">
          <p className="mb-5 text-[11px] font-bold tracking-[3px] text-[#d9bd7c]">
            THE CLARITY LEDGER / ILLUSTRATIVE EXAMPLES
          </p>

          <h1 className="font-display max-w-3xl text-5xl leading-[1.12] md:text-7xl">
            Understand the numbers.
            <span className="block text-[#d9bd7c]">
              Before making decisions.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/65">
            Explore three fictional financial illustrations. Change the
            discount and see how the illustrative net amount changes.
            These figures do not represent an actual chit scheme or promised payout.
          </p>

          <div className="mt-10 flex items-center gap-3 text-xs text-white/55">
            <Sparkles size={16} className="text-[#d9bd7c]" />
            Interactive financial education
          </div>
        </div>
      </section>

      <section className="container-main py-16 md:py-24">
        <div className="mb-10">
          <p className="eyebrow">01 / SELECT AN ILLUSTRATION</p>
          <h2 className="font-display mt-3 text-3xl md:text-4xl">
            Three ways to explore the ledger.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {examples.map((item) => (
            <button
              key={item.id}
              onClick={() => chooseExample(item.id)}
              className={`rounded-xl border p-7 text-left transition-all ${
                selected === item.id
                  ? "border-[#00695f] bg-[#e7f1ed] shadow-lg shadow-[#00695f]/5"
                  : "border-[#e8e4da] bg-white hover:border-[#b68c47]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[2px] text-[#00695f]">
                  {item.name.toUpperCase()}
                </span>
                {selected === item.id && (
                  <Check size={18} className="text-[#00695f]" />
                )}
              </div>

              <p className="font-display mt-7 text-3xl">
                {money(item.gross)}
              </p>

              <p className="mt-2 text-xs text-[#74808a]">
                Illustrative gross amount
              </p>

              <div className="my-6 h-px bg-[#e8e4da]" />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#74808a]">Tickets</p>
                  <p className="mt-1 font-semibold">{item.tickets}</p>
                </div>
                <div>
                  <p className="text-xs text-[#74808a]">Months</p>
                  <p className="mt-1 font-semibold">{item.months}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-[#74808a]">Monthly contribution per ticket</p>
                  <p className="mt-1 font-semibold">{money(item.contribution)}</p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-6 text-[#74808a]">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-[#10283f] py-16 text-white md:py-24">
        <div className="container-main">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-[11px] font-bold tracking-[3px] text-[#d9bd7c]">
                02 / LIVE LEDGER
              </p>

              <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
                Change one number.
                <span className="block text-[#d9bd7c]">
                  See the difference.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
                Adjust the illustrative discount to understand its
                relationship with the gross and net illustration.
              </p>

              <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs tracking-wider text-white/45">
                  CURRENT ILLUSTRATION
                </p>
                <p className="font-display mt-2 text-3xl">{active.name}</p>
                <p className="mt-2 text-sm text-white/55">
                  {active.tickets} tickets · {active.months} months
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#193650] p-6 md:p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calculator className="text-[#d9bd7c]" />
                  <p className="text-sm font-semibold">Discount simulator</p>
                </div>

                <button
                  onClick={reset}
                  className="flex items-center gap-2 text-xs text-white/55 hover:text-white"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              </div>

              <div className="mt-10">
                <p className="text-xs text-white/50">ILLUSTRATIVE GROSS</p>
                <p className="font-display mt-2 text-3xl md:text-4xl">
                  {money(active.gross)}
                </p>
              </div>

              <div className="mt-10">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="discount" className="text-sm text-white/70">
                    Illustrative discount
                  </label>
                  <span className="font-semibold text-[#d9bd7c]">
                    {money(discount)}
                  </span>
                </div>

                <input
                  id="discount"
                  type="range"
                  min={0}
                  max={active.gross * 0.4}
                  step={500}
                  value={discount}
                  onChange={(event) => setDiscount(Number(event.target.value))}
                  className="mt-6 w-full accent-[#d9bd7c]"
                />

                <div className="mt-2 flex justify-between text-xs text-white/40">
                  <span>₹0</span>
                  <span>{money(active.gross * 0.4)}</span>
                </div>
              </div>

              <div className="my-10 h-px bg-white/10" />

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-white/50">
                    NET ILLUSTRATION
                  </p>
                  <p className="font-display mt-2 text-4xl text-[#d9bd7c] md:text-5xl">
                    {money(net)}
                  </p>
                </div>
                <div className="rounded-full border border-[#d9bd7c]/30 p-4">
                  <Scale className="text-[#d9bd7c]" size={25} />
                </div>
              </div>

              <p className="mt-7 text-xs leading-6 text-white/45">
                Net illustration = gross amount − illustrative discount.
                This is a simplified educational calculation, not an actual
                payout or a statement of customer payment obligations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main py-16 md:py-24">
        <div className="mb-10">
          <p className="eyebrow">03 / COMPARE</p>
          <h2 className="font-display mt-3 text-3xl md:text-4xl">
            Put two illustrations side by side.
          </h2>
        </div>

        <div className="max-w-xl">
          <label htmlFor="compare" className="mb-3 block text-sm font-semibold">
            Compare {active.name} with
          </label>
          <select
            id="compare"
            value={compare}
            onChange={(event) => setCompare(event.target.value)}
            className="w-full rounded-lg border border-[#e8e4da] bg-white px-4 py-4 text-sm outline-none focus:border-[#00695f]"
          >
            {examples
              .filter((item) => item.id !== selected)
              .map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
          </select>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[active, comparison].map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#e8e4da] bg-white p-7"
            >
              <p className="eyebrow">{item.name}</p>
              <p className="font-display mt-5 text-3xl">
                {money(item.gross)}
              </p>
              <p className="mt-2 text-xs text-[#74808a]">Gross illustration</p>

              <div className="my-6 h-px bg-[#e8e4da]" />

              <div className="flex justify-between py-2 text-sm">
                <span className="text-[#74808a]">Illustrative discount</span>
                <strong>{money(item.discount)}</strong>
              </div>
              <div className="flex justify-between py-2 text-sm">
                <span className="text-[#74808a]">Net illustration</span>
                <strong className="text-[#00695f]">{money(item.net)}</strong>
              </div>
              <div className="flex justify-between py-2 text-sm">
                <span className="text-[#74808a]">Monthly contribution</span>
                <strong>{money(item.contribution)}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-[#f1efe8] p-6">
          <p className="text-sm font-semibold">A note on these comparisons</p>
          <p className="mt-2 text-sm leading-7 text-[#74808a]">
            The comparison uses the original illustrative figures for each
            example. The editable simulator above changes only the selected
            illustration. All figures are fictional and are not offers,
            guarantees, or actual scheme terms.
          </p>
        </div>
      </section>

      <section className="bg-[#e7f1ed] py-16">
        <div className="container-main flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">CONTINUE EXPLORING</p>
            <h2 className="font-display mt-3 text-3xl">
              Understand the process behind the numbers.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#74808a]">
              Explore how contributions, selection and continuing obligations
              fit into a chit fund structure.
            </p>
          </div>

          <Link
            href="/how-it-works"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#10283f] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#00695f]"
          >
            How it works
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="container-main py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e8e4da] pt-7 text-xs text-[#74808a]">
          <p>Educational examples only · Not actual scheme terms</p>
          <Link href="/disclosures" className="inline-flex items-center gap-2 hover:text-[#00695f]">
            Read disclosures <ArrowUpRight size={13} />
          </Link>
        </div>
      </section>
    </main>
  );
}
