"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Maximize2, RotateCcw } from "lucide-react";
import {
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import {
  NeuroGuardDiagram,
  DentalAIPipelineVisual,
  MarketPredictorVisual,
} from "./ProjectVisuals";
import { ProjectDetailModal } from "./ProjectDetailModal";

const categories: ProjectCategory[] = [
  "All",
  "Edge AI & Embedded",
  "Applied ML & Vision",
  "Full-Stack & Systems",
  "Data & Analytics",
];

export function ProjectLabSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), []);

  const filteredArchive = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.context,
        project.category,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#080A0F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              02 // THE LAB
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              FEATURED ENGINEERING SYSTEMS.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              Deep-dive builds across on-device edge AI, multi-stage computer vision, and
              automated analytical pipelines—with interactive architectural breakdowns.
            </p>
          </div>
          <span className="font-mono text-xs text-[#929BAD]">
            {projects.length} DOCUMENTED BUILDS
          </span>
        </div>

        {/* Featured Project Showcases (Distinct Visual Identities) */}
        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="rounded-2xl border border-white/[0.09] bg-[#0E1119] p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left Narrative Column */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="rounded bg-[#6C8CFF]/15 px-2 py-0.5 text-[#6C8CFF]">
                        FEATURED 0{idx + 1}
                      </span>
                      <span className="text-[#43D9D0]">{project.category.toUpperCase()}</span>
                      <span className="text-white/20">·</span>
                      <span className="text-[#929BAD]">{project.context}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold text-[#F2F5FA]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#929BAD]">
                      {project.summary}
                    </p>

                    <div className="mt-5 space-y-3 rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#43D9D0]">
                          SOHAM&apos;S ROLE
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-[#F2F5FA]/90">
                          {project.role}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#929BAD]">
                          STATUS
                        </span>
                        <p className="mt-0.5 text-xs text-[#F2F5FA]">{project.status}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 7).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-[#080A0F] px-2.5 py-1 font-mono text-[11px] text-[#929BAD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6C8CFF] px-4 py-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#080A0F] transition-colors hover:bg-[#829EFF]"
                    >
                      OPEN CASE STUDY
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#141925] px-4 py-2 font-mono text-xs text-[#F2F5FA] transition-colors hover:border-[#43D9D0]/50"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
                      QUICK INSPECT
                    </button>
                  </div>
                </div>

                {/* Right Project-Specific Interactive Visualization */}
                <div className="lg:col-span-7">
                  {project.slug === "neuroguard-edge" && project.architectureNodes && (
                    <NeuroGuardDiagram nodes={project.architectureNodes} />
                  )}
                  {project.slug === "dental-ai" && <DentalAIPipelineVisual />}
                  {project.slug === "stock-market-predictor" && <MarketPredictorVisual />}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Searchable Project Archive */}
        <div id="project-archive" className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF]">
                SEARCHABLE PROJECT ARCHIVE
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#F2F5FA]">
                ALL VERIFIED SYSTEMS & PROTOTYPES
              </h3>
            </div>

            {/* Semantic <search> landmark per MWG Forms guide */}
            <search className="w-full sm:w-80">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative"
                aria-label="Filter projects"
              >
                <label htmlFor="project-search" className="visually-hidden">
                  Search projects by title or technology
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929BAD]"
                  aria-hidden="true"
                />
                <input
                  id="project-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Python, STM32, FastAPI, ERP..."
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#080A0F] pl-10 pr-4 text-sm text-[#F2F5FA] placeholder:text-[#929BAD]/70 focus:border-[#43D9D0]"
                />
              </form>
            </search>
          </div>

          {/* Category Filter Chips */}
          <div
            className="mt-5 flex flex-wrap gap-2"
            role="group"
            aria-label="Project categories"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] transition-colors ${
                    active
                      ? "border-[#43D9D0]/65 bg-[#43D9D0]/12 text-[#F2F5FA]"
                      : "border-white/10 bg-[#080A0F] text-[#929BAD] hover:border-white/25 hover:text-[#F2F5FA]"
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Results Grid or Empty State */}
          {filteredArchive.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-white/15 bg-[#080A0F] p-8 text-center">
              <p className="text-sm text-[#929BAD]">
                No archived projects matched &ldquo;{query}&rdquo; in {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#141925] px-4 py-2 font-mono text-xs text-[#F2F5FA]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredArchive.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#141925] p-5 transition-colors hover:border-[#6C8CFF]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
                      <span className="text-[#43D9D0]">{project.category.toUpperCase()}</span>
                      <span className="text-[#929BAD]">{project.year}</span>
                    </div>
                    <h4 className="mt-2 text-lg font-semibold text-[#F2F5FA]">
                      {project.shortTitle}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] text-[#6C8CFF]">
                      {project.context}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#929BAD]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06]">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-[#080A0F] px-2 py-0.5 font-mono text-[10px] text-[#929BAD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="font-mono text-[11px] text-[#929BAD] underline decoration-white/20 underline-offset-4 hover:text-[#F2F5FA]"
                      >
                        Quick Inspect
                      </button>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#43D9D0] hover:text-[#F2F5FA]"
                      >
                        CASE STUDY
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
