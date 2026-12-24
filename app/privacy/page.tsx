
import Link from "next/link";
import {
  ArrowRight,
  Database,
  Eye,
  FileText,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

const privacyItems = [
  {
    icon: Database,
    title: "No account or registration",
    text: "This educational website does not provide visitor accounts, login facilities or customer registration through its pages.",
  },
  {
    icon: LockKeyhole,
    title: "Local checklist storage",
    text: "The visit checklist uses your browser's local storage to retain questions on the same device and browser. This information is not submitted to an Ashritha server by the checklist feature. Clearing browser site data may remove it.",
  },
  {
    icon: Eye,
    title: "No customer-data forms",
    text: "This project does not include enquiry forms, payment collection, KYC uploads, document submission or customer account management.",
  },
  {
    icon: ShieldCheck,
    title: "External website resources",
    text: "The website may request external resources, such as fonts, from third-party providers. Those providers may receive technical information such as your IP address when your browser makes a request. Their own privacy policies apply.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#faf8f2]">
      <section className="bg-[#10283f] px-6 py-20 text-white md:py-28">
        <div className="container-main">
          <p className="mb-5 text-xs font-semibold tracking-[3px] text-[#d9bd7c]">
            PRIVACY & WEBSITE INFORMATION
          </p>

          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            Simple interactions.
            <br />
            <span className="text-[#d9bd7c]">Clear boundaries.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Understand what this educational website does, what it does
            not collect through its features and how local interactions
            work.
          </p>
        </div>
      </section>

      <section className="container-main py-16 md:py-20">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">PRIVACY OVERVIEW</p>
          <h2 className="mt-3 font-display text-3xl text-[#132c46] md:text-4xl">
            Your browsing experience, explained.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#74808a]">
            The following describes the intended functionality of this
            project. It is a draft website privacy statement and should
            be reviewed before publication.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {privacyItems.map((item, index) => {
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
        <div className="container-main grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">YOUR CONTROL</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46]">
              Managing local information
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#74808a]">
              You can remove locally stored checklist information by
              clearing this website's browser storage or site data.
              This may also remove other locally saved website settings.
            </p>
          </div>

          <div>
            <p className="eyebrow">IMPORTANT NOTE</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46]">
              Third-party services
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#74808a]">
              Hosting infrastructure and external resources may process
              technical request information. Review the applicable
              provider policies for details about their handling of data.
            </p>
          </div>
        </div>
      </section>

      <section className="container-main py-16">
        <div className="mx-auto max-w-3xl border border-[#e8e4da] bg-white p-8 md:p-10">
          <FileText size={25} className="text-[#b68c47]" />

          <p className="mt-6 text-xs font-bold tracking-[2px] text-[#9a8057]">
            PUBLICATION STATUS
          </p>

          <h2 className="mt-3 font-display text-3xl text-[#132c46]">
            Draft pending approval
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#74808a]">
            This privacy content is a project draft, not an approved
            legal privacy policy. The company must review the final
            wording, hosting arrangements, external resources and
            applicable privacy requirements before publication.
          </p>

          <Link
            href="/disclosures"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#00695f]"
          >
            Read website disclosures
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
