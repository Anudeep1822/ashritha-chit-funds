
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  SlidersHorizontal,
  Calculator,
  ShieldCheck,
} from "lucide-react";

type Example = {
  id: string;
  name: string;
  tickets: number;
  months: number;
  contribution: number;
  gross: number;
  discount: number;
  net: number;
};

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ExampleDetail({ example }: { example: Example }) {
  const [discount, setDiscount] = useState(example.discount);

  const net = example.gross - discount;
  const alternativeDiscount = example.discount / 2;
  const alternativeNet = example.gross - alternativeDiscount;

  function reset() {
    setDiscount(example.discount);
  }

  return (
    <main className="min-h-screen bg-[#faf8f2] text-[#202c38]">
      <section className="bg-[#10283f] pb-16 pt-12 text-white">
        <div className="container-main">
          <Link
            href="/examples"
            className="mb-12 inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-[#d9bd7c]"
          >
            <ArrowLeft size={16} />
            Back to all examples
          </Link>

          <p className="text-[11px] font-bold tracking-[3px] text-[#d9bd7c]">
            THE CLARITY LEDGER / {example.name.toUpperCase()}
          </p>

          <h1 className="font-display mt-5 max-w-3xl text-5xl leading-tight md:text-7xl">
            A closer look at
            <span className="block text-[#d9bd7c]">
              the numbers.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/60">
            Explore this fictional illustration, adjust its discount and
            understand how the example changes. These figures are not actual
            scheme terms or promised payouts.
          </p>
        </div>
      </section>

      <section className="container-main py-14 md:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Tickets", value: String(example.tickets) },
            { label: "Duration", value: `${example.months} months` },
            { label: "Monthly contribution / ticket", value: money(example.contribution) },
            { label: "Gross illustration", value: money(example.gross) },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#e8e4da] bg-white p-6"
            >
              <p className="text-xs leading-5 text-[#74808a]">{item.label}</p>
              <p className="font-display mt-4 text-2xl">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#10283f] py-16 text-white md:py-20">
        <div className="container-main grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[3px] text-[#d9bd7c]">
              INTERACTIVE BREAKDOWN
            </p>
            <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
              Your ledger.
              <span className="block text-[#d9bd7c]">Your perspective.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
              The discount is adjustable for educational purposes. The
              calculation below shows how changing it affects the simplified
              net illustration.
            </p>

            <div className="mt-9 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5">
              <ShieldCheck className="mt-1 shrink-0 text-[#d9bd7c]" size={20} />
              <p className="text-xs leading-6 text-white/55">
                This is a fictional calculation. Actual scheme terms,
                deductions and customer obligations may differ and must be
                verified from approved documents.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#193650] p-6 md:p-9">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Calculator className="text-[#d9bd7c]" size={20} />
                <p className="text-sm font-semibold">Discount simulator</p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-2 text-xs text-white/60 hover:text-white"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <div className="mt-10">
              <p className="text-xs tracking-wide text-white/45">GROSS AMOUNT</p>
              <p className="font-display mt-2 text-4xl">{money(example.gross)}</p>
            </div>

            <div className="my-8 h-px bg-white/10" />

            <div className="flex items-center justify-between gap-3">
              <label htmlFor="detail-discount" className="text-sm text-white/65">
                Illustrative discount
              </label>
              <span className="font-semibold text-[#d9bd7c]">
                {money(discount)}
              </span>
            </div>

            <input
              id="detail-discount"
              type="range"
              min={0}
              max={example.gross * 0.4}
              step={500}
              value={discount}
              onChange={(event) => setDiscount(Number(event.target.value))}
              className="mt-6 w-full accent-[#d9bd7c]"
            />

            <div className="mt-2 flex justify-between text-xs text-white/40">
              <span>₹0</span>
              <span>{money(example.gross * 0.4)}</span>
            </div>

            <div className="my-9 h-px bg-white/10" />

            <p className="text-xs tracking-wide text-white/45">
              CURRENT NET ILLUSTRATION
            </p>
            <p className="font-display mt-3 text-4xl text-[#d9bd7c] md:text-5xl">
              {money(net)}
            </p>
            <p className="mt-3 text-xs text-white/45">
              Gross − adjustable illustrative discount
            </p>

            <button
              type="button"
              onClick={() => setDiscount(alternativeDiscount)}
              className="mt-9 flex w-full items-center justify-between rounded-lg border border-[#d9bd7c]/35 px-5 py-4 text-left transition hover:bg-white/5"
            >
              <span>
                <span className="block text-xs text-white/50">
                  ALTERNATIVE / HALF ORIGINAL DISCOUNT
                </span>
                <span className="mt-2 block text-sm font-semibold">
                  {money(alternativeDiscount)} discount
                </span>
              </span>
              <ArrowRight size={18} className="text-[#d9bd7c]" />
            </button>
          </div>
        </div>
      </section>

      <section className="container-main py-16 md:py-20">
        <div className="mb-9 flex items-center gap-3">
          <SlidersHorizontal className="text-[#00695f]" />
          <div>
            <p className="eyebrow">THE LEDGER VIEW</p>
            <h2 className="font-display mt-2 text-3xl">Understand each figure.</h2>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#e8e4da] bg-white">
          <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#e8e4da] p-5 text-xs font-bold tracking-wide text-[#74808a]">
            <span>COMPONENT</span>
            <span>AMOUNT</span>
          </div>

          {[
            ["Gross illustration", example.gross],
            ["Original illustrative discount", example.discount],
            ["Current adjustable discount", discount],
            ["Current net illustration", net],
            ["Half-discount alternative net", alternativeNet],
          ].map(([label, amount], index) => (
            <div
              key={label}
              className={`grid grid-cols-[1fr_auto] items-center gap-4 p-5 text-sm ${
                index === 3 ? "bg-[#e7f1ed] font-semibold text-[#00695f]" : ""
              }`}
            >
              <span>{label}</span>
              <span className="number font-semibold">{money(Number(amount))}</span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs leading-6 text-[#74808a]">
          The half-discount alternative is calculated from the original
          illustrative discount. It is a comparison only; it does not imply
          that such a discount is available in any actual scheme.
        </p>
      </section>

      <section className="bg-[#e7f1ed] py-14">
        <div className="container-main flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">NEXT STEP</p>
            <h2 className="font-display mt-3 text-3xl">
              Explore the other illustrations.
            </h2>
          </div>
          <Link
            href="/examples"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#10283f] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#00695f]"
          >
            All examples
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
