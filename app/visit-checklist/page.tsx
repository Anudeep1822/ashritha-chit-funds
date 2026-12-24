
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clipboard,
  Copy,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
} from "lucide-react";

const STORAGE_KEY = "ashritha-visit-checklist";

const defaultQuestions = [
  "What is the total duration of this chit group?",
  "What is the monthly contribution for each ticket?",
  "What are the eligibility requirements for joining?",
  "How does the selection process work?",
  "How is the discount determined?",
  "What deductions may apply before the net amount is paid?",
  "What is the payment schedule and accepted payment method?",
  "What happens if a contribution is delayed?",
  "What obligations continue after a member is selected?",
  "What documents and agreements should I review?",
  "What are the terms for withdrawal or transfer?",
  "How can I raise a complaint or grievance?",
];

export default function VisitChecklistPage() {
  const [questions, setQuestions] = useState<string[]>(defaultQuestions);
  const [selected, setSelected] = useState<string[]>(defaultQuestions);
  const [newQuestion, setNewQuestion] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const imported = JSON.parse(saved);

        if (Array.isArray(imported)) {
          const validQuestions = imported.filter(
            (item): item is string => typeof item === "string"
          );

          const combined = Array.from(
            new Set([...defaultQuestions, ...validQuestions])
          );

          setQuestions(combined);
          setSelected(combined);
        }
      }
    } catch {
      // Continue with the default checklist if stored data is invalid.
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
    }
  }, [questions, hydrated]);

  function toggleQuestion(question: string) {
    setSelected((current) =>
      current.includes(question)
        ? current.filter((item) => item !== question)
        : [...current, question]
    );
  }

  function addQuestion() {
    const value = newQuestion.trim();

    if (!value || questions.includes(value)) return;

    setQuestions((current) => [...current, value]);
    setSelected((current) => [...current, value]);
    setNewQuestion("");
  }

  function removeQuestion(question: string) {
    setQuestions((current) =>
      current.filter((item) => item !== question)
    );

    setSelected((current) =>
      current.filter((item) => item !== question)
    );
  }

  function clearChecklist() {
    setSelected([]);
  }

  function resetChecklist() {
    setQuestions(defaultQuestions);
    setSelected(defaultQuestions);
    setNewQuestion("");
  }

  async function copyChecklist() {
    const text = [
      "ASHRITHA CHIT FUNDS — VISIT CHECKLIST",
      "",
      ...selected.map((question, index) => `${index + 1}. ${question}`),
      "",
      "Questions prepared for an informational discussion.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your checklist:", text);
    }
  }

  return (
    <main className="min-h-screen bg-[#faf8f2]">
      <section className="bg-[#10283f] px-6 py-20 text-white md:py-24">
        <div className="container-main">
          <Link
            href="/support"
            className="mb-9 inline-flex items-center gap-2 text-xs text-white/60 transition hover:text-[#d9bd7c]"
          >
            <ArrowLeft size={15} />
            Back to support
          </Link>

          <p className="mb-5 text-xs font-semibold tracking-[3px] text-[#d9bd7c]">
            YOUR PREPARATION TOOL
          </p>

          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            Ask better
            <br />
            <span className="text-[#d9bd7c]">questions.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Create a personal list of questions to discuss with an
            authorised representative before making an informed decision.
          </p>

          <div className="mt-9 flex items-center gap-3 text-sm text-white/60">
            <Clipboard size={18} className="text-[#d9bd7c]" />
            <span>{selected.length} questions selected</span>
          </div>
        </div>
      </section>

      <section className="container-main py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="mb-8">
              <p className="eyebrow">YOUR QUESTIONS</p>
              <h2 className="mt-3 font-display text-3xl text-[#132c46]">
                Build your checklist
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#74808a]">
                Select the questions you want to discuss. You can also
                add your own or remove any item.
              </p>
            </div>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row">
              <input
                value={newQuestion}
                onChange={(event) => setNewQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addQuestion();
                }}
                placeholder="Write your own question..."
                aria-label="Add your own question"
                className="h-14 flex-1 border border-[#e8e4da] bg-white px-5 text-sm outline-none focus:border-[#00695f]"
              />

              <button
                type="button"
                onClick={addQuestion}
                disabled={!newQuestion.trim()}
                className="inline-flex h-14 items-center justify-center gap-2 bg-[#132c46] px-6 text-sm font-semibold text-white transition hover:bg-[#00695f] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus size={17} />
                Add question
              </button>
            </div>

            <div className="overflow-hidden border border-[#e8e4da] bg-white">
              {questions.map((question, index) => {
                const isSelected = selected.includes(question);

                return (
                  <div
                    key={`${question}-${index}`}
                    className="flex items-start gap-4 border-b border-[#e8e4da] p-5 last:border-b-0 md:p-6"
                  >
                    <button
                      type="button"
                      onClick={() => toggleQuestion(question)}
                      aria-label={`${isSelected ? "Deselect" : "Select"}: ${question}`}
                      aria-pressed={isSelected}
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border transition ${
                        isSelected
                          ? "border-[#00695f] bg-[#00695f] text-white"
                          : "border-[#d8d2c5] bg-white text-transparent"
                      }`}
                    >
                      <Check size={15} />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm leading-7 ${
                          isSelected
                            ? "text-[#202c38]"
                            : "text-[#9a9284]"
                        }`}
                      >
                        {question}
                      </p>
                      <span className="mt-1 block text-[10px] tracking-widest text-[#b68c47]">
                        QUESTION {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeQuestion(question)}
                      aria-label={`Remove question: ${question}`}
                      className="rounded-full p-2 text-[#a39b8e] transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}

              {questions.length === 0 && (
                <p className="p-10 text-center text-sm text-[#74808a]">
                  Your checklist is empty. Add a question to begin.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelected(questions)}
                className="text-xs font-semibold text-[#00695f] underline underline-offset-4"
              >
                Select all
              </button>

              <button
                type="button"
                onClick={clearChecklist}
                className="text-xs font-semibold text-[#74808a] underline underline-offset-4"
              >
                Deselect all
              </button>

              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#74808a] underline underline-offset-4"
              >
                <RotateCcw size={12} />
                Reset defaults
              </button>
            </div>
          </div>

          <aside className="h-fit border border-[#e8e4da] bg-white p-7 lg:sticky lg:top-28">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e7f1ed] text-[#00695f]">
              <CheckCircle2 size={21} />
            </div>

            <p className="mt-6 text-xs font-bold tracking-[2px] text-[#00695f]">
              YOUR SUMMARY
            </p>

            <h3 className="mt-2 font-display text-3xl text-[#132c46]">
              {selected.length}
            </h3>

            <p className="mt-1 text-sm text-[#74808a]">
              questions selected
            </p>

            <div className="my-7 h-px bg-[#e8e4da]" />

            <button
              type="button"
              onClick={copyChecklist}
              disabled={selected.length === 0}
              className="flex h-12 w-full items-center justify-center gap-2 bg-[#132c46] text-sm font-semibold text-white transition hover:bg-[#00695f] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? "Copied!" : "Copy checklist"}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              disabled={selected.length === 0}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 border border-[#d8d2c5] text-sm font-semibold text-[#132c46] transition hover:border-[#00695f] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Printer size={17} />
              Print checklist
            </button>

            <p className="mt-6 text-xs leading-6 text-[#9a9284]">
              Your checklist is stored locally in this browser. It is
              not submitted to Ashritha or transmitted through this page.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-[#f1efe8] px-6 py-14">
        <div className="container-main flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">KEEP LEARNING</p>
            <h2 className="mt-3 font-display text-2xl text-[#132c46]">
              Understand the terms before the conversation.
            </h2>
          </div>

          <Link
            href="/questions"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#00695f]"
          >
            Browse common questions
            <ArrowLeft size={16} className="rotate-180" />
          </Link>
        </div>
      </section>

      <style jsx global>{`
        @media print {
          header,
          footer,
          aside,
          section.bg-\\[\\#f1efe8\\],
          button,
          input {
            display: none !important;
          }

          body {
            background: white !important;
          }

          main {
            min-height: auto !important;
          }

          main section {
            padding: 12px !important;
            background: white !important;
            color: black !important;
          }

          main section:first-child {
            padding: 12px !important;
          }

          main section:first-child p,
          main section:first-child h1 {
            color: black !important;
          }

          main section:nth-child(2) > div {
            display: block !important;
          }

          main section:nth-child(2) article {
            border: 0 !important;
          }

          main section:nth-child(2) article > div {
            display: flex !important;
          }
        }
      `}</style>
    </main>
  );
}
