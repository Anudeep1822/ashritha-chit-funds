
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Plus,
  Check,
  BookOpen,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

const categories = [
  "All questions",
  "General information",
  "Joining terminology",
  "Contributions",
  "Selection process",
  "Discounts and deductions",
  "Continuing obligations",
  "Documents and agreements",
  "Customer assistance",
];

const faqs = [
  {
    id: 1,
    category: "General information",
    question: "What is a chit fund?",
    answer:
      "A chit fund is a financial arrangement in which a group of subscribers contribute agreed amounts at regular intervals. The pooled amount is allocated to a subscriber according to the selection process and applicable agreement terms. The exact structure and obligations depend on the particular chit agreement.",
  },
  {
    id: 2,
    category: "General information",
    question: "How does a chit fund generally work?",
    answer:
      "Subscribers contribute periodically to a common pool. A subscriber is selected according to the applicable process, and the amount payable is determined after applicable discounts or deductions. Contributions and obligations generally continue according to the agreement.",
  },
  {
    id: 3,
    category: "General information",
    question: "Are the examples on this website actual schemes?",
    answer:
      "No. All examples on this website are fictional educational illustrations. They are not actual Ashritha schemes, offers, payout promises or customer-specific calculations.",
  },
  {
    id: 4,
    category: "Joining terminology",
    question: "What is a subscriber?",
    answer:
      "A subscriber is a person who participates in a chit arrangement and agrees to make contributions according to its terms.",
  },
  {
    id: 5,
    category: "Joining terminology",
    question: "What is a ticket?",
    answer:
      "A ticket represents a subscription position in a chit arrangement. The number of tickets, contribution per ticket and other conditions are determined by the applicable agreement.",
  },
  {
    id: 6,
    category: "Joining terminology",
    question: "Can a person hold multiple tickets?",
    answer:
      "Whether multiple tickets are permitted depends on the specific scheme terms, eligibility conditions and agreement. Confirm this with an authorised representative before making a decision.",
  },
  {
    id: 7,
    category: "Contributions",
    question: "What is a monthly contribution?",
    answer:
      "It is the periodic amount a subscriber agrees to contribute for each subscription position, according to the terms of the chit agreement.",
  },
  {
    id: 8,
    category: "Contributions",
    question: "Do contributions continue after selection?",
    answer:
      "In many chit arrangements, a subscriber's contribution obligations continue even after receiving the prized amount. The applicable agreement determines the exact obligation and schedule.",
  },
  {
    id: 9,
    category: "Contributions",
    question: "What happens if a contribution is delayed?",
    answer:
      "The agreement may specify consequences, charges or procedures for delayed contributions. Review the relevant clauses and ask the authorised office for clarification before joining.",
  },
  {
    id: 10,
    category: "Selection process",
    question: "How is a subscriber selected?",
    answer:
      "Selection follows the process stated in the chit agreement and applicable requirements. Ask for a written explanation of the selection method, timing and verification procedure.",
  },
  {
    id: 11,
    category: "Selection process",
    question: "Does selection end future contributions?",
    answer:
      "Not necessarily. Selection or receipt of the prized amount does not automatically end future obligations. The agreement determines what the selected subscriber must continue paying.",
  },
  {
    id: 12,
    category: "Discounts and deductions",
    question: "What is a discount in a chit fund?",
    answer:
      "A discount is the amount by which the gross chit amount is reduced in the process described by the agreement. Its treatment and distribution depend on the applicable terms.",
  },
  {
    id: 13,
    category: "Discounts and deductions",
    question: "What is the difference between gross and net amounts?",
    answer:
      "Gross amount refers to the total pooled amount before applicable discount or deductions. A simplified net illustration subtracts the assumed discount from the gross amount. Actual payable amounts depend on the agreement and applicable deductions.",
  },
  {
    id: 14,
    category: "Discounts and deductions",
    question: "Are the calculator results guaranteed payouts?",
    answer:
      "No. Calculator results are simplified educational illustrations only. They do not represent actual payouts, guarantees or approved scheme terms.",
  },
  {
    id: 15,
    category: "Continuing obligations",
    question: "What obligations continue after receiving the amount?",
    answer:
      "Depending on the agreement, a selected subscriber may need to continue periodic contributions and meet other contractual requirements. Ask for the complete payment schedule and obligations in writing.",
  },
  {
    id: 16,
    category: "Continuing obligations",
    question: "Where can I understand the full payment schedule?",
    answer:
      "Request the official payment schedule and agreement from an authorised representative. Check contribution dates, amounts, applicable charges and the consequences of delays.",
  },
  {
    id: 17,
    category: "Documents and agreements",
    question: "What should I read before joining?",
    answer:
      "Read the complete agreement, contribution schedule, selection procedure, discount and deduction clauses, payment obligations, applicable charges and grievance process. Ask for clarification on any clause you do not understand.",
  },
  {
    id: 18,
    category: "Documents and agreements",
    question: "Should I request copies of documents?",
    answer:
      "Yes. Request copies of the relevant agreement, receipts, payment schedule and other applicable documents. Keep records of communications and payments.",
  },
  {
    id: 19,
    category: "Customer assistance",
    question: "Where can I ask questions about a scheme?",
    answer:
      "Use verified Ashritha contact channels or visit an authorised branch. This website does not publish unverified phone numbers or branch addresses.",
  },
  {
    id: 20,
    category: "Customer assistance",
    question: "How can I prepare for a branch visit?",
    answer:
      "Prepare questions about contributions, selection, discounts, deductions, continuing obligations, documentation and complaint procedures. Use the Visit Checklist page to organise your questions.",
  },
];

const glossary = [
  {
    term: "Chit fund",
    meaning: "A group-based financial arrangement involving periodic contributions.",
  },
  {
    term: "Subscriber",
    meaning: "A person participating in the chit arrangement.",
  },
  {
    term: "Ticket",
    meaning: "A subscription position within the arrangement.",
  },
  {
    term: "Gross amount",
    meaning: "The total pooled amount before applicable discount or deductions.",
  },
  {
    term: "Discount",
    meaning: "The reduction from the gross amount as described in the agreement.",
  },
  {
    term: "Net illustration",
    meaning: "A simplified gross-minus-discount calculation for education.",
  },
  {
    term: "Prized subscriber",
    meaning: "A subscriber selected to receive the amount under the applicable process.",
  },
  {
    term: "Chit agreement",
    meaning: "The document describing the terms, rights and obligations of participants.",
  },
];

export default function QuestionsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All questions");
  const [expanded, setExpanded] = useState<number | null>(1);
  const [added, setAdded] = useState<number[]>([]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        category === "All questions" || faq.category === category;

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  function addToChecklist(faq: (typeof faqs)[number]) {
    try {
      const existing = JSON.parse(
        localStorage.getItem("ashritha-visit-checklist") || "[]"
      ) as string[];

      if (!existing.includes(faq.question)) {
        localStorage.setItem(
          "ashritha-visit-checklist",
          JSON.stringify([...existing, faq.question])
        );
      }

      setAdded((previous) =>
        previous.includes(faq.id) ? previous : [...previous, faq.id]
      );
    } catch {
      alert("Unable to save this question. Please try again.");
    }
  }

  function resetFilters() {
    setSearch("");
    setCategory("All questions");
    setExpanded(1);
  }

  return (
    <main className="min-h-screen bg-[#faf8f2] text-[#202c38]">
      <section className="bg-[#10283f] py-20 text-white md:py-24">
        <div className="container-main">
          <p className="text-[11px] font-bold tracking-[3px] text-[#d9bd7c]">
            KNOWLEDGE / QUESTIONS & ANSWERS
          </p>

          <h1 className="font-display mt-6 max-w-3xl text-5xl leading-tight md:text-7xl">
            Good questions.
            <span className="block text-[#d9bd7c]">
              Clearer understanding.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-8 text-white/60">
            Explore common chit fund terminology, contributions, selection,
            discounts and documentation. Use these answers as a starting
            point, then verify actual terms in the relevant agreement.
          </p>

          <div className="mt-10 flex max-w-2xl items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-4">
            <Search className="shrink-0 text-[#d9bd7c]" size={20} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search a question or topic..."
              aria-label="Search frequently asked questions"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
            />
          </div>

          <p className="mt-4 text-xs text-white/40">
            {filtered.length} questions available
          </p>
        </div>
      </section>

      <section className="container-main py-14 md:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">01 / EXPLORE BY TOPIC</p>
            <h2 className="font-display mt-3 text-3xl md:text-4xl">
              Browse the knowledge base.
            </h2>
          </div>

          <button
            onClick={resetFilters}
            className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-[#00695f] hover:text-[#10283f]"
          >
            <RotateCcw size={14} />
            Reset filters
          </button>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                setExpanded(null);
              }}
              className={`rounded-full border px-4 py-2.5 text-xs transition ${
                category === item
                  ? "border-[#10283f] bg-[#10283f] text-white"
                  : "border-[#e8e4da] bg-white text-[#74808a] hover:border-[#00695f] hover:text-[#00695f]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_290px]">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wide text-[#74808a]">
                {category.toUpperCase()}
              </p>
              <p className="text-xs text-[#74808a]">
                {filtered.length} results
              </p>
            </div>

            <div className="space-y-3">
              {filtered.map((faq) => {
                const isOpen = expanded === faq.id;
                const isAdded = added.includes(faq.id);

                return (
                  <article
                    key={faq.id}
                    className="overflow-hidden rounded-xl border border-[#e8e4da] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded(isOpen ? null : faq.id)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 p-6 text-left"
                    >
                      <div>
                        <p className="mb-2 text-[10px] font-bold tracking-[1.5px] text-[#00695f]">
                          {faq.category.toUpperCase()}
                        </p>
                        <h3 className="text-sm font-semibold leading-6 md:text-base">
                          {faq.question}
                        </h3>
                      </div>

                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-[#74808a] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#e8e4da] px-6 pb-6 pt-5">
                        <p className="text-sm leading-8 text-[#74808a]">
                          {faq.answer}
                        </p>

                        <button
                          type="button"
                          onClick={() => addToChecklist(faq)}
                          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#00695f]/30 px-4 py-2.5 text-xs font-semibold text-[#00695f] transition hover:bg-[#e7f1ed]"
                        >
                          {isAdded ? <Check size={14} /> : <Plus size={14} />}
                          {isAdded ? "Added to checklist" : "Add to visit checklist"}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}

              {filtered.length === 0 && (
                <div className="rounded-xl border border-dashed border-[#d8d2c6] bg-white p-10 text-center">
                  <Search className="mx-auto text-[#b68c47]" size={28} />
                  <h3 className="font-display mt-4 text-2xl">
                    No matching questions.
                  </h3>
                  <p className="mt-2 text-sm text-[#74808a]">
                    Try another search term or choose a different category.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="mt-5 text-sm font-semibold text-[#00695f]"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>

          <aside className="h-fit rounded-xl bg-[#10283f] p-7 text-white">
            <BookOpen className="text-[#d9bd7c]" size={24} />
            <p className="mt-5 text-[10px] font-bold tracking-[2px] text-[#d9bd7c]">
              PREPARE WITH PURPOSE
            </p>
            <h3 className="font-display mt-3 text-2xl">
              Take your questions with you.
            </h3>
            <p className="mt-4 text-sm leading-7 text-white/55">
              Save useful questions and organise them before speaking with
              an authorised representative.
            </p>
            <Link
              href="/visit-checklist"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#b68c47] px-5 py-3 text-xs font-semibold text-[#10283f] transition hover:bg-[#d9bd7c]"
            >
              Open visit checklist
              <ArrowRight size={15} />
            </Link>
          </aside>
        </div>
      </section>

      <section className="bg-[#f1efe8] py-16 md:py-20">
        <div className="container-main">
          <p className="eyebrow">02 / QUICK REFERENCE</p>
          <h2 className="font-display mt-3 text-3xl md:text-4xl">
            A small glossary of key terms.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#74808a]">
            Understand the language commonly used when discussing chit fund
            arrangements.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {glossary.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-[#e8e4da] bg-white p-6"
              >
                <p className="font-display text-xl">{item.term}</p>
                <p className="mt-3 text-xs leading-6 text-[#74808a]">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main py-12">
        <div className="flex flex-col justify-between gap-5 border-t border-[#e8e4da] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-xs leading-6 text-[#74808a]">
            These answers provide general educational information. Actual
            rights, obligations and procedures depend on the applicable
            agreement and relevant requirements.
          </p>
          <Link
            href="/disclosures"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#00695f]"
          >
            Read disclosures <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
