
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";

const branches = [
  {
    id: "north",
    name: "Ashritha Sample Branch — North",
    area: "North sample area",
    description:
      "A fictional example showing how branch information may be presented.",
    services: ["General information", "Chit fund process guidance", "Customer questions"],
  },
  {
    id: "south",
    name: "Ashritha Sample Branch — South",
    area: "South sample area",
    description:
      "A fictional example for demonstrating branch discovery and filtering.",
    services: ["General information", "Document checklist guidance", "Customer assistance"],
  },
];

export default function BranchesPage() {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All areas");

  const areas = ["All areas", ...branches.map((branch) => branch.area)];

  const filteredBranches = useMemo(() => {
    return branches.filter((branch) => {
      const matchesArea = area === "All areas" || branch.area === area;
      const searchText =
        `${branch.name} ${branch.area} ${branch.description} ${branch.services.join(" ")}`.toLowerCase();

      return matchesArea && searchText.includes(search.toLowerCase().trim());
    });
  }, [search, area]);

  return (
    <main className="min-h-screen bg-[#faf8f2]">
      <section className="bg-[#10283f] px-6 py-20 text-white md:py-28">
        <div className="container-main">
          <p className="mb-5 text-xs font-semibold tracking-[3px] text-[#d9bd7c]">
            FIND ASSISTANCE
          </p>

          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            A place to begin
            <br />
            <span className="text-[#d9bd7c]">a conversation.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Explore the sample branch directory and understand the type of
            information to verify before visiting an official location.
          </p>

          <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
            <MapPin size={18} className="text-[#d9bd7c]" />
            Branch information and customer assistance
          </div>
        </div>
      </section>

      <section className="container-main py-16 md:py-20">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">BRANCH DIRECTORY</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46] md:text-4xl">
              Explore sample locations
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#74808a]">
              These entries are fictional design samples, not verified
              operating branches.
            </p>
          </div>

          <span className="w-fit border border-[#b68c47]/50 px-4 py-2 text-[10px] font-bold tracking-[1.5px] text-[#8d6b35]">
            FICTIONAL SAMPLE DATA
          </span>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_260px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#74808a]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by branch name, area or service..."
              aria-label="Search branches"
              className="h-14 w-full border border-[#e8e4da] bg-white pl-12 pr-4 text-sm outline-none transition focus:border-[#00695f]"
            />
          </div>

          <select
            value={area}
            onChange={(event) => setArea(event.target.value)}
            aria-label="Filter branches by area"
            className="h-14 border border-[#e8e4da] bg-white px-4 text-sm outline-none focus:border-[#00695f]"
          >
            {areas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredBranches.map((branch, index) => (
            <article
              key={branch.id}
              className="border border-[#e8e4da] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#b68c47]/60 hover:shadow-lg md:p-9"
            >
              <div className="mb-8 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f1ed] text-[#00695f]">
                  <Building2 size={22} />
                </div>
                <span className="text-xs tracking-widest text-[#b68c47]">
                  0{index + 1}
                </span>
              </div>

              <p className="eyebrow">{branch.area}</p>

              <h3 className="mt-3 font-display text-2xl text-[#132c46]">
                {branch.name}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#74808a]">
                {branch.description}
              </p>

              <div className="my-7 h-px bg-[#e8e4da]" />

              <p className="mb-4 text-xs font-bold tracking-[1.5px] text-[#132c46]">
                SAMPLE ASSISTANCE
              </p>

              <div className="flex flex-col gap-3">
                {branch.services.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 text-sm text-[#52606c]"
                  >
                    <ShieldCheck size={16} className="text-[#00695f]" />
                    {service}
                  </div>
                ))}
              </div>

              <p className="mt-8 border-t border-[#e8e4da] pt-5 text-xs leading-6 text-[#9a8057]">
                Sample entry only. No real address or contact information is
                provided.
              </p>
            </article>
          ))}
        </div>

        {filteredBranches.length === 0 && (
          <div className="border border-dashed border-[#d8d2c5] py-16 text-center">
            <MapPin size={28} className="mx-auto text-[#b68c47]" />
            <h3 className="mt-5 font-display text-2xl text-[#132c46]">
              No matching branches
            </h3>
            <p className="mt-3 text-sm text-[#74808a]">
              Try another search term or select a different area.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setArea("All areas");
              }}
              className="mt-6 text-sm font-semibold text-[#00695f] underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="bg-[#f1efe8] px-6 py-16">
        <div className="container-main flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">BEFORE YOU VISIT</p>
            <h2 className="mt-3 font-display text-3xl text-[#132c46]">
              Prepare the right questions.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#74808a]">
              Use a simple checklist to organise the information you want to
              verify with an authorised representative.
            </p>
          </div>

          <Link
            href="/visit-checklist"
            className="inline-flex w-fit items-center gap-3 bg-[#132c46] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#00695f]"
          >
            Open visit checklist
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
