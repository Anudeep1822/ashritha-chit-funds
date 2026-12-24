
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CircleHelp,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

const supportSections = [
  {
    icon: BookOpen,
    number: "01",
    title: "General information",
    description:
      "Understand the basic terminology, contribution structure and stages involved in a chit fund.",
    link: "/how-it-works",
    linkLabel: "Explore how it works",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Existing members",
    description:
      "Prepare questions about your agreement, contribution schedule, deductions, selection process and continuing obligations.",
    link: "/questions",
    linkLabel: "Read common questions",
  },
  {
    icon: MessageCircle,
    number: "03",
    title: "Complaints and grievances",
    description:
      "For an actual concern, use the officially verified grievance channel provided in your agreement or by an authorised company representative. Keep relevant records and request acknowledgement.",
    link: "/visit-checklist",
    linkLabel: "Prepare your questions",
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#faf8f2]">
      <section className="bg-[#10283f] px-6 py-20 text-white md:py-28">
        <div className="container-main">
          <p className="mb-5 text-xs font-semibold tracking-[3px] text-[#d9bd7c]">
            ASHRITHA CUSTOMER ASSISTANCE
          </p>

          <h1 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            The right information
            <br />
            <span className="text-[#d9bd7c]">makes a difference.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Find educational guidance, prepare questions and understand
            where to seek verified assistance.
          </p>
        </div>
      </section>

      <section className="container-main py-16 md:py-20">
        <div className="mb-12">
          <p className="eyebrow">HOW CAN WE HELP?</p>
          <h2 className="mt-3 font-display text-3xl text-[#132c46] md:text-4xl">
            Start with what you need.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {supportSections.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="flex flex-col border border-[#e8e4da] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f1ed] text-[#00695f]">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs tracking-widest text-[#b68c47]">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-[#132c46]">
                  {item.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#74808a]">
                  {item.description}
                </p>

                <Link
                  href={item.link}
                  className="mt-8 inline-flex items-center gap-2 border-t border-[#e8e4da] pt-5 text-sm font-semibold text-[#00695f] transition hover:text-[#b68c47]"
                >
                  {item.linkLabel}
                  <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f1efe8] px-6 py-16">
        <div className="container-main grid gap-12 md:grid-cols-2">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#00695f]">
              <Building2 size={22} />
            </div>

            <p className="eyebrow">BRANCH ASSISTANCE</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46]">
              Prefer an in-person conversation?
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#74808a]">
              Refer to verified company communications to identify an
              authorised branch and confirm its address and operating hours
              before visiting.
            </p>

            <Link
              href="/branches"
              className="mt-7 inline-flex items-center gap-3 bg-[#132c46] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#00695f]"
            >
              View branch directory
              <ArrowRight size={17} />
            </Link>
          </div>

          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#00695f]">
              <FileCheck2 size={22} />
            </div>

            <p className="eyebrow">BE PREPARED</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46]">
              Make every question count.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#74808a]">
              Before discussing a scheme, organise questions about the
              agreement, payment schedule, deductions, selection rules and
              applicable terms.
            </p>

            <Link
              href="/visit-checklist"
              className="mt-7 inline-flex items-center gap-3 border border-[#b68c47] px-6 py-4 text-sm font-semibold text-[#132c46] transition hover:bg-[#b68c47] hover:text-white"
            >
              Open visit checklist
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-main py-16">
        <div className="mx-auto max-w-3xl border border-[#e8e4da] bg-white p-8 text-center md:p-12">
          <CircleHelp size={30} className="mx-auto text-[#b68c47]" />

          <h2 className="mt-5 font-display text-3xl text-[#132c46]">
            Need a little more clarity?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#74808a]">
            Browse the questions section for explanations of common chit
            fund terms, processes and obligations.
          </p>

          <Link
            href="/questions"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#00695f]"
          >
            Explore frequently asked questions
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <div className="container-main pb-12 text-center">
        <p className="text-xs leading-6 text-[#9a9284]">
          Official contact information and grievance channels must be
          verified and approved before publication. This website is an
          informational experience, not an official complaint submission
          channel.
        </p>
      </div>
    </main>
  );
}
