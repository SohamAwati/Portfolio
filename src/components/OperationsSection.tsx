"use client";

import React, { useState } from "react";
import { Compass, ClipboardCheck, ArrowRight } from "lucide-react";
import { operationsStages, futureDirections } from "@/data/portfolio";

const confirmedOpsCapabilities = [
  "Implementation Coordination",
  "Client-Related Communication",
  "Structured Analysis",
  "Documentation & Requirements",
  "PRDs & Technical Specifications",
  "Workflow & Process Thinking",
];

export function OperationsSection() {
  const [activeStageId, setActiveStageId] = useState(operationsStages[0].id);
  const current =
    operationsStages.find((s) => s.id === activeStageId) ?? operationsStages[0];

  return (
    <section
      id="operations"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#080A0F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              04 // THE OPERATIONS ROOM
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              MAKING COMPLEX THINGS WORK.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              Software and AI models are only part of a successful outcome. Clear requirements,
              documentation, stakeholder communication, coordination, and structured execution turn
              ideas into dependable reality.
            </p>
          </div>
          <span className="font-mono text-xs text-[#929BAD]">
            TECHNOLOGY × EXECUTION
          </span>
        </div>

        {/* Interactive 6-Stage Execution Workflow */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#0E1119] p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF]">
              INTERACTIVE EXECUTION LOOP · SELECT A STAGE
            </span>
            <span className="font-mono text-[11px] text-[#929BAD]">
              UNDERSTAND → ALIGN → PLAN → EXECUTE → MEASURE → IMPROVE
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
            role="group"
            aria-label="Execution workflow stages"
          >
            {operationsStages.map((stage, idx) => {
              const active = stage.id === current.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  aria-pressed={active}
                  className={`relative flex min-h-[76px] flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? "border-[#43D9D0]/70 bg-[#141925]"
                      : "border-white/10 bg-[#080A0F] hover:border-white/25"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-[11px] text-[#43D9D0]">
                      {stage.step}
                    </span>
                    {idx < operationsStages.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-white/25 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="mt-2 text-sm font-semibold text-[#F2F5FA]">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stage Inspector */}
          <div className="mt-6 grid gap-5 rounded-xl border border-white/[0.08] bg-[#141925] p-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#43D9D0]">
                STAGE {current.step} · {current.title.toUpperCase()}
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-[#F2F5FA]">
                What This Stage Involves
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#929BAD]">
                {current.involves}
              </p>
            </div>

            <div className="lg:col-span-3">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                RELEVANT CAPABILITIES
              </span>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {current.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-white/10 bg-[#080A0F] px-2.5 py-1 font-mono text-[11px] text-[#F2F5FA]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 lg:col-span-4">
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#6C8CFF]">
                  SUPPORTING EXPERIENCE
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#F2F5FA]/90">
                  {current.supportingExperience}
                </p>
              </div>
              <div className="border-t border-white/[0.06] pt-2.5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#929BAD]">
                  OPERATIONAL LESSON
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#929BAD]">
                  &ldquo;{current.lesson}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmed ParentPay Experience + Where I'm Heading */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#43D9D0]">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              IMPLEMENTATION OPERATIONS · PARENTPAY
            </div>
            <h3 className="mt-2 text-xl font-bold text-[#F2F5FA]">
              Connecting Technical Understanding With Execution
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929BAD]">
              As an Implementation Operations Intern at ParentPay (expected duration ~3–6 months),
              my focus centers on four core operational pillars: coordination, structured analysis,
              clear documentation, and client-related work.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {confirmedOpsCapabilities.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/[0.08] bg-[#141925] px-3.5 py-2.5 font-mono text-xs text-[#F2F5FA]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#6C8CFF]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              WHERE I&apos;M HEADING.
            </div>
            <h3 className="mt-2 text-xl font-bold text-[#F2F5FA]">
              Exploring Roles Where Systems & People Intersect
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929BAD]">
              Alongside software and AI engineering, I&apos;m actively exploring career pathways
              where technical fluency supports structured decision-making, client outcomes, and
              cross-functional execution:
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {futureDirections.map((dir) => (
                <span
                  key={dir}
                  className="rounded-lg border border-[#6C8CFF]/30 bg-[#6C8CFF]/10 px-3.5 py-2 text-xs font-medium text-[#F2F5FA]"
                >
                  {dir}
                </span>
              ))}
            </div>

            <p className="mt-4 font-mono text-[11px] text-[#929BAD]">
              Framed strictly as professional interests and emerging directions—grounded in
              hands-on engineering and implementation operations work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
