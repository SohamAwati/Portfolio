"use client";

import React, { useState } from "react";
import { workingPrinciples } from "@/data/portfolio";

interface KeywordNote {
  key: string;
  label: string;
  note: string;
}

const keywordNotes: KeywordNote[] = [
  {
    key: "technology",
    label: "underlying technology",
    note: "From STM32 edge NPU pipelines and FastAPI services to MERN web apps and layered Python CLIs.",
  },
  {
    key: "systems",
    label: "manageable parts",
    note: "Breaking problems into clear data schemas, interfaces, and modular responsibilities.",
  },
  {
    key: "people",
    label: "people and processes",
    note: "Aligning engineering work with client communication, documentation, and implementation workflows.",
  },
];

const approachSteps = [
  { step: "01", label: "Frame", detail: "Clarify constraints & user goal" },
  { step: "02", label: "Model", detail: "Map architecture & interfaces" },
  { step: "03", label: "Build", detail: "Ship clean modular components" },
  { step: "04", label: "Verify", detail: "Document, test & iterate" },
];

export function AboutSection() {
  const [activeKeyword, setActiveKeyword] = useState<KeywordNote>(keywordNotes[0]);

  return (
    <section
      id="about"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#080A0F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              01 // THE CORE
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              MORE THAN A TECH STACK.
            </h2>
          </div>
          <span className="font-mono text-xs text-[#929BAD]">
            PERSPECTIVE · SYSTEMS + EXECUTION
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* First-person editorial narrative */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[#F2F5FA]/90 sm:text-lg">
                <p>
                  I&apos;m an Information Technology engineering student who enjoys working at the
                  intersection of technology, problem-solving, and execution.
                </p>
                <p className="text-[#929BAD]">
                  My experience spans software development, applied AI, embedded systems,
                  collaborative engineering projects, and implementation operations. These
                  experiences have taught me to approach problems from different angles:
                  understanding the{" "}
                  <button
                    type="button"
                    onClick={() => setActiveKeyword(keywordNotes[0])}
                    onMouseEnter={() => setActiveKeyword(keywordNotes[0])}
                    className={`rounded px-1 font-medium underline decoration-[#6C8CFF]/60 underline-offset-4 transition-colors ${
                      activeKeyword.key === "technology"
                        ? "bg-[#6C8CFF]/20 text-[#F2F5FA]"
                        : "text-[#F2F5FA] hover:text-[#43D9D0]"
                    }`}
                  >
                    underlying technology
                  </button>
                  , breaking complex ideas into{" "}
                  <button
                    type="button"
                    onClick={() => setActiveKeyword(keywordNotes[1])}
                    onMouseEnter={() => setActiveKeyword(keywordNotes[1])}
                    className={`rounded px-1 font-medium underline decoration-[#6C8CFF]/60 underline-offset-4 transition-colors ${
                      activeKeyword.key === "systems"
                        ? "bg-[#6C8CFF]/20 text-[#F2F5FA]"
                        : "text-[#F2F5FA] hover:text-[#43D9D0]"
                    }`}
                  >
                    manageable parts
                  </button>
                  , and thinking about the{" "}
                  <button
                    type="button"
                    onClick={() => setActiveKeyword(keywordNotes[2])}
                    onMouseEnter={() => setActiveKeyword(keywordNotes[2])}
                    className={`rounded px-1 font-medium underline decoration-[#6C8CFF]/60 underline-offset-4 transition-colors ${
                      activeKeyword.key === "people"
                        ? "bg-[#6C8CFF]/20 text-[#F2F5FA]"
                        : "text-[#F2F5FA] hover:text-[#43D9D0]"
                    }`}
                  >
                    people and processes
                  </button>{" "}
                  involved in making solutions work.
                </p>
                <p className="text-[#929BAD]">
                  I&apos;m particularly interested in how technical understanding, structured
                  execution, and clear communication can come together to create better products
                  and outcomes.
                </p>
              </div>

              {/* Interactive Annotation Box */}
              <div className="mt-6 rounded-xl border border-[#6C8CFF]/25 bg-[#141925] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#43D9D0]">
                    FIELD ANNOTATION · {activeKeyword.label.toUpperCase()}
                  </span>
                  <span className="font-mono text-[10px] text-[#929BAD]">
                    CLICK / HOVER KEYWORDS
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#F2F5FA]/90">{activeKeyword.note}</p>
              </div>
            </div>

            {/* Compact How I Approach Problems visualization */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.16em] text-[#929BAD]">
                  HOW I APPROACH PROBLEMS
                </h3>
                <span className="font-mono text-[11px] text-[#6C8CFF]">
                  END-TO-END THREAD
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-4">
                {approachSteps.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative rounded-xl border border-white/[0.08] bg-[#141925] p-3.5"
                  >
                    <span className="font-mono text-[11px] text-[#43D9D0]">{item.step}</span>
                    <div className="mt-1 text-sm font-semibold text-[#F2F5FA]">{item.label}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#929BAD]">{item.detail}</p>
                    {idx < approachSteps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden font-mono text-xs text-[#6C8CFF]/60 sm:absolute sm:-right-2.5 sm:top-1/2 sm:block sm:-translate-y-1/2"
                      >
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Four Personal Working Principles */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 sm:p-7">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#43D9D0]">
                PERSONAL WORKING PRINCIPLES
              </h3>
              <p className="mt-2 text-sm text-[#929BAD]">
                Guiding habits that shape how I explore unfamiliar systems and collaborate with
                teams.
              </p>

              <ol className="mt-6 space-y-4">
                {workingPrinciples.map((principle) => (
                  <li
                    key={principle.index}
                    className="rounded-xl border border-white/[0.08] bg-[#141925] p-4 transition-colors hover:border-[#6C8CFF]/40"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 rounded bg-[#6C8CFF]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#6C8CFF]">
                        {principle.index}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-[#F2F5FA]">
                          {principle.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#929BAD]">
                          {principle.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
