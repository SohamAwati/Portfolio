"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ArrowUpRight, ExternalLink, Github, CheckCircle2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import {
  NeuroGuardDiagram,
  DentalAIPipelineVisual,
  MarketPredictorVisual,
  GenericSystemsDiagram,
} from "./ProjectVisuals";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropPointer = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (e.target === dialog) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={handleBackdropPointer}
      className="m-auto max-h-[90svh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1119] p-0 text-[#F2F5FA] shadow-2xl"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#43D9D0]">
                <span>{project.category.toUpperCase()}</span>
                <span className="text-white/25">·</span>
                <span className="text-[#929BAD]">{project.context}</span>
                <span className="text-white/25">·</span>
                <span className="text-[#6C8CFF]">{project.status}</span>
              </div>
              <h1
                id="project-modal-title"
                className="mt-2 text-2xl font-bold text-[#F2F5FA] sm:text-3xl"
              >
                {project.title}
              </h1>
              <p className="mt-1.5 text-sm text-[#929BAD]">{project.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close project detail"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#141925] text-[#F2F5FA] transition-colors hover:border-[#43D9D0]/50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                <h2 className="font-mono text-[11px] tracking-[0.14em] text-[#43D9D0]">
                  PROBLEM & INTENDED USERS
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F2F5FA]/90">
                  {project.problem}
                </p>
                <p className="mt-2 text-xs text-[#929BAD]">
                  <strong className="text-[#F2F5FA]">Audience:</strong> {project.intendedUsers}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                <h2 className="font-mono text-[11px] tracking-[0.14em] text-[#6C8CFF]">
                  ROLE & APPROACH
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F2F5FA]/90">
                  {project.role}
                </p>
                <p className="mt-2 text-xs text-[#929BAD]">{project.approach}</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#141925] p-5">
              <h2 className="font-mono text-[11px] tracking-[0.14em] text-[#43D9D0]">
                IMPLEMENTATION & DESIGN DECISIONS
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#F2F5FA]/90">
                {project.implementationDetails.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#43D9D0]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-white/[0.08] pt-4">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                  KEY DESIGN DECISIONS & TRADE-OFFS
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#929BAD]">
                  {[...project.designDecisions, ...project.challengesAndTradeoffs].map((d, i) => (
                    <li key={i}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#080A0F] p-4">
                <h2 className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                  EVIDENCE & STATUS
                </h2>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#F2F5FA]/90">
                  {project.resultsAndEvidence.map((res, i) => (
                    <li key={i}>• {res}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#080A0F] p-4">
                <h2 className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                  WHAT WAS LEARNED
                </h2>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#F2F5FA]/90">
                  {project.whatWasLearned.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/10 bg-[#141925] px-2.5 py-1 font-mono text-[11px] text-[#929BAD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#141925] px-4 py-2 font-mono text-xs text-[#F2F5FA] hover:border-[#6C8CFF]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    SOURCE
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#43D9D0]/45 bg-[#43D9D0]/12 px-4 py-2 font-mono text-xs text-[#43D9D0]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    LIVE DEMO
                  </a>
                )}
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#6C8CFF] px-4 py-2 font-mono text-xs font-semibold text-[#080A0F] hover:bg-[#829EFF]"
                >
                  FULL CASE STUDY PAGE
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
