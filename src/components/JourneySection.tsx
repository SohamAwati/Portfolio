"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Briefcase, GraduationCap, Users, ArrowUpRight } from "lucide-react";
import { projects, timelineEntries, type TimelineEntry } from "@/data/portfolio";

type FilterType = "all" | "experience" | "leadership" | "education";

export function JourneySection() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedId, setExpandedId] = useState<string>(timelineEntries[0].id);

  const filtered = timelineEntries.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  const getTypeIcon = (type: TimelineEntry["type"]) => {
    switch (type) {
      case "education":
        return <GraduationCap className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />;
      case "leadership":
        return <Users className="h-4 w-4 text-[#6C8CFF]" aria-hidden="true" />;
      default:
        return <Briefcase className="h-4 w-4 text-[#6C8CFF]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="journey"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#0E1119]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              05 // THE ARCHIVE · CHRONOLOGY
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              THE JOURNEY SO FAR.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              An evolving path from foundational IT engineering and web development into modular
              Python systems, student technical leadership, and implementation operations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter timeline entries">
            {(
              [
                { id: "all", label: "ALL" },
                { id: "experience", label: "EXPERIENCE" },
                { id: "leadership", label: "LEADERSHIP" },
                { id: "education", label: "EDUCATION" },
              ] as const
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    setFilter(btn.id);
                    const nextFirst = timelineEntries.find((e) =>
                      btn.id === "all" ? true : e.type === btn.id
                    );
                    if (nextFirst) setExpandedId(nextFirst.id);
                  }}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                    active
                      ? "border-[#43D9D0]/60 bg-[#43D9D0]/12 text-[#F2F5FA]"
                      : "border-white/10 bg-[#080A0F] text-[#929BAD] hover:border-white/25 hover:text-[#F2F5FA]"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#43D9D0]/60 via-[#6C8CFF]/40 to-white/10 sm:left-3"
          />

          <div className="space-y-4">
            {filtered.map((entry) => {
              const isOpen = expandedId === entry.id;
              const linkedProjects = projects.filter((p) =>
                entry.relatedProjectSlugs.includes(p.slug)
              );

              return (
                <article
                  key={entry.id}
                  className={`relative rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#6C8CFF]/45 bg-[#141925]"
                      : "border-white/[0.08] bg-[#080A0F]/80 hover:border-white/20"
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 sm:-left-[27px] ${
                      isOpen
                        ? "border-[#43D9D0] bg-[#43D9D0]"
                        : "border-[#6C8CFF]/60 bg-[#080A0F]"
                    }`}
                  />

                  <h3>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? "" : entry.id)}
                      aria-expanded={isOpen}
                      aria-controls={`timeline-panel-${entry.id}`}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-[#43D9D0]">
                            {getTypeIcon(entry.type)}
                            {entry.type.toUpperCase()}
                          </span>
                          <span className="font-mono text-xs text-[#929BAD]">
                            {entry.period}
                          </span>
                        </div>
                        <div className="mt-2 text-lg font-semibold text-[#F2F5FA] sm:text-xl">
                          {entry.role}{" "}
                          <span className="font-normal text-[#929BAD]">
                            · {entry.organization}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-[#929BAD]">{entry.summary}</p>
                      </div>

                      <span
                        className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0E1119] text-[#929BAD] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#43D9D0]" : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`timeline-panel-${entry.id}`}
                      className="border-t border-white/[0.08] px-5 pb-6 pt-5 sm:px-6"
                    >
                      <div className="grid gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                          <p className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                            DOCUMENTED CONTRIBUTIONS
                          </p>
                          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#F2F5FA]/90">
                            {entry.contributions.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#43D9D0]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          {entry.note && (
                            <p className="mt-4 rounded-lg border border-white/[0.08] bg-[#0E1119] px-3.5 py-2.5 font-mono text-[11px] text-[#929BAD]">
                              Note: {entry.note}
                            </p>
                          )}
                        </div>

                        <div className="space-y-4 lg:col-span-5">
                          <div>
                            <p className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                              FOCUS AREAS & TOOLS
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {entry.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-white/10 bg-[#0E1119] px-2.5 py-1 font-mono text-[11px] text-[#F2F5FA]/90"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {linkedProjects.length > 0 && (
                            <div>
                              <p className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                                RELATED BUILDS
                              </p>
                              <div className="mt-2 flex flex-col gap-2">
                                {linkedProjects.map((proj) => (
                                  <Link
                                    key={proj.slug}
                                    href={`/projects/${proj.slug}`}
                                    className="inline-flex items-center justify-between rounded-lg border border-[#6C8CFF]/30 bg-[#0E1119] px-3.5 py-2 text-xs font-medium text-[#F2F5FA] transition-colors hover:border-[#43D9D0]/60"
                                  >
                                    <span>{proj.shortTitle}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
