"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Network } from "lucide-react";
import { projects, skillNodes, type SkillNode } from "@/data/portfolio";

const categories: SkillNode["category"][] = [
  "Programming",
  "Web & Backend",
  "ML & Data",
  "Embedded & Edge AI",
  "Databases & Infrastructure",
  "Product & Execution",
];

export function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>("python");
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const [skillQuery, setSkillQuery] = useState("");

  const activeSkill =
    skillNodes.find((s) => s.id === selectedSkillId) ?? skillNodes[0];

  const highlightedSkillIds = useMemo(() => {
    if (selectedProjectSlug) {
      return new Set(
        skillNodes
          .filter((s) => s.projectSlugs.includes(selectedProjectSlug))
          .map((s) => s.id)
      );
    }
    return new Set([activeSkill.id]);
  }, [selectedProjectSlug, activeSkill]);

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    if (!q) return skillNodes;
    return skillNodes.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.contextNote.toLowerCase().includes(q)
    );
  }, [skillQuery]);

  const linkedProjects = useMemo(() => {
    if (selectedProjectSlug) {
      const p = projects.find((proj) => proj.slug === selectedProjectSlug);
      return p ? [p] : [];
    }
    return projects.filter((p) => activeSkill.projectSlugs.includes(p.slug));
  }, [selectedProjectSlug, activeSkill]);

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#0E1119]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              05 // THE ARCHIVE · CAPABILITY MAP
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              CONNECTED CAPABILITIES.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              Select a capability to trace the real projects where it was applied—or select a
              project to highlight its underlying stack. No arbitrary percentage bars.
            </p>
          </div>

          <search className="w-full sm:w-72">
            <form onSubmit={(e) => e.preventDefault()} className="relative" aria-label="Search capabilities">
              <label htmlFor="skill-search" className="visually-hidden">
                Search skills and technologies
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929BAD]"
                aria-hidden="true"
              />
              <input
                id="skill-search"
                type="search"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                placeholder="Filter skills (e.g. STM32, PRD)..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="min-h-[42px] w-full rounded-lg border border-white/15 bg-[#080A0F] pl-9 pr-3 text-sm text-[#F2F5FA] placeholder:text-[#929BAD]/70"
              />
            </form>
          </search>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Skill Matrix */}
          <div className="space-y-5 lg:col-span-7">
            {categories.map((category) => {
              const items = filteredSkills.filter((s) => s.category === category);
              if (items.length === 0) return null;

              return (
                <div
                  key={category}
                  className="rounded-2xl border border-white/[0.08] bg-[#080A0F] p-5"
                >
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-[#6C8CFF]">
                    {category.toUpperCase()}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const isHighlighted = highlightedSkillIds.has(skill.id);
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => {
                            setSelectedProjectSlug(null);
                            setSelectedSkillId(skill.id);
                          }}
                          aria-pressed={isHighlighted}
                          className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            isHighlighted
                              ? "border-[#43D9D0] bg-[#43D9D0]/15 text-[#F2F5FA]"
                              : "border-white/10 bg-[#141925] text-[#929BAD] hover:border-white/25 hover:text-[#F2F5FA]"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Connected Relationship Graph & Project Selector */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-white/[0.09] bg-[#080A0F] p-6">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2">
                  <Network className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#F2F5FA]">
                    CAPABILITY ↔ PROJECT GRAPH
                  </span>
                </div>
                {selectedProjectSlug && (
                  <button
                    type="button"
                    onClick={() => setSelectedProjectSlug(null)}
                    className="font-mono text-[10px] text-[#43D9D0] underline underline-offset-4"
                  >
                    CLEAR PROJECT FILTER
                  </button>
                )}
              </div>

              {/* Project-to-Skill Reverse Highlight Bar */}
              <div className="mt-4">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#929BAD]">
                  OR INSPECT BY PROJECT
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {projects.slice(0, 6).map((p) => {
                    const active = selectedProjectSlug === p.slug;
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() =>
                          setSelectedProjectSlug(active ? null : p.slug)
                        }
                        aria-pressed={active}
                        className={`rounded border px-2 py-1 font-mono text-[10px] transition-colors ${
                          active
                            ? "border-[#6C8CFF] bg-[#6C8CFF]/20 text-[#F2F5FA]"
                            : "border-white/10 bg-[#141925] text-[#929BAD] hover:text-[#F2F5FA]"
                        }`}
                      >
                        {p.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Detail */}
              <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                {selectedProjectSlug ? (
                  <>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#6C8CFF]">
                      HIGHLIGHTED STACK FOR PROJECT
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#F2F5FA]">
                      {linkedProjects[0]?.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#929BAD]">
                      {highlightedSkillIds.size} connected capability groups highlighted on the
                      left.
                    </p>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#43D9D0]">
                      {activeSkill.category.toUpperCase()}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#F2F5FA]">
                      {activeSkill.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#929BAD]">
                      {activeSkill.contextNote}
                    </p>
                  </>
                )}
              </div>

              {/* Linked Projects List */}
              <div className="mt-4">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#929BAD]">
                  APPLIED IN ({linkedProjects.length})
                </span>
                <div className="mt-2 space-y-2">
                  {linkedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-[#141925] px-3.5 py-2.5 text-xs transition-colors hover:border-[#43D9D0]/50"
                    >
                      <div>
                        <div className="font-semibold text-[#F2F5FA]">{proj.shortTitle}</div>
                        <div className="font-mono text-[10px] text-[#929BAD]">
                          {proj.context}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
