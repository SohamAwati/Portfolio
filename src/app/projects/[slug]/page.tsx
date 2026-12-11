import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, Github, AlertCircle } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { projects } from "@/data/portfolio";
import {
  NeuroGuardDiagram,
  DentalAIPipelineVisual,
  MarketPredictorVisual,
  GenericSystemsDiagram,
} from "@/components/ProjectVisuals";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-[#080A0F] text-[#F2F5FA]">
      <Navigation />

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#929BAD] transition-colors hover:text-[#43D9D0]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          BACK TO PROJECT LAB
        </Link>

        <header className="mt-6 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="rounded bg-[#6C8CFF]/15 px-2.5 py-1 text-[#6C8CFF]">
              {project.worldTag.toUpperCase()}
            </span>
            <span className="text-[#43D9D0]">{project.category.toUpperCase()}</span>
            <span className="text-white/25">·</span>
            <span className="text-[#929BAD]">{project.context}</span>
            <span className="text-white/25">·</span>
            <span className="text-[#929BAD]">{project.status}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#929BAD] sm:text-lg">
            {project.summary}
          </p>

          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#141925] px-4 py-2 font-mono text-xs text-[#F2F5FA] hover:border-[#6C8CFF]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  VIEW REPOSITORY
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6C8CFF] px-4 py-2 font-mono text-xs font-semibold text-[#080A0F]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  OPEN LIVE DEPLOYMENT
                </a>
              )}
            </div>
          )}
        </header>

        {/* Project-Specific Visualization */}
        <section className="mt-8" aria-label="System visualization">
          {project.slug === "neuroguard-edge" && project.architectureNodes && (
            <NeuroGuardDiagram nodes={project.architectureNodes} />
          )}
          {project.slug === "dental-ai" && <DentalAIPipelineVisual />}
          {project.slug === "stock-market-predictor" && <MarketPredictorVisual />}
          {!["neuroguard-edge", "dental-ai", "stock-market-predictor"].includes(project.slug) && (
            <GenericSystemsDiagram
              title={project.shortTitle}
              summary={project.architectureSummary}
            />
          )}
        </section>

        {/* Case Study Breakdown */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#43D9D0]">
              01 // THE PROBLEM
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F2F5FA]/90">
              {project.problem}
            </p>
            <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-[#929BAD]">
              <strong className="text-[#F2F5FA]">Intended Users / Context:</strong>{" "}
              {project.intendedUsers}
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF]">
              02 // ROLE & APPROACH
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F2F5FA]/90">
              {project.role}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#929BAD]">
              {project.approach}
            </p>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 sm:p-8">
          <h2 className="font-mono text-xs tracking-[0.16em] text-[#43D9D0]">
            03 // ARCHITECTURE & IMPLEMENTATION
          </h2>
          <p className="mt-3 rounded-lg border border-white/[0.08] bg-[#080A0F] p-4 font-mono text-xs leading-relaxed text-[#F2F5FA]">
            {project.architectureSummary}
          </p>

          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#F2F5FA]/90">
            {project.implementationDetails.map((detail, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#43D9D0]"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF]">
              04 // DESIGN DECISIONS & TRADE-OFFS
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#929BAD]">
              {project.designDecisions.map((d, i) => (
                <li key={`dd-${i}`} className="text-[#F2F5FA]/90">
                  • {d}
                </li>
              ))}
              {project.challengesAndTradeoffs.map((c, i) => (
                <li key={`ch-${i}`} className="flex items-start gap-2 text-[#929BAD]">
                  <AlertCircle className="mt-1 h-3.5 w-3.5 shrink-0 text-[#6C8CFF]" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#43D9D0]">
              05 // EVIDENCE & LESSONS LEARNED
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#F2F5FA]/90">
              {project.resultsAndEvidence.map((res, i) => (
                <li key={`res-${i}`}>• {res}</li>
              ))}
            </ul>
            <div className="mt-4 border-t border-white/[0.06] pt-4">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                KEY TAKEAWAYS
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#929BAD]">
                {project.whatWasLearned.map((item, i) => (
                  <li key={`learn-${i}`}>• {item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
          <h2 className="font-mono text-xs tracking-[0.16em] text-[#929BAD]">
            TECHNOLOGIES & CONCEPTS
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#141925] px-3 py-1 font-mono text-xs text-[#F2F5FA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-12 border-t border-white/[0.08] pt-8">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#929BAD]">
              MORE IN {project.category.toUpperCase()}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="rounded-xl border border-white/[0.08] bg-[#0E1119] p-5 transition-colors hover:border-[#6C8CFF]/50"
                >
                  <span className="font-mono text-[10px] text-[#43D9D0]">{rel.context}</span>
                  <div className="mt-1 text-lg font-semibold text-[#F2F5FA]">{rel.title}</div>
                  <p className="mt-1 text-xs text-[#929BAD]">{rel.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
