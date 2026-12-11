"use client";

import React, { useState } from "react";
import { Cpu, Activity, Stethoscope, LineChart, Layers } from "lucide-react";
import type { ArchitectureNode } from "@/data/portfolio";

export function NeuroGuardDiagram({ nodes }: { nodes: ArchitectureNode[] }) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? "acq");
  const active = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const badgeStyle: Record<ArchitectureNode["state"], string> = {
    designed: "border-[#6C8CFF]/40 bg-[#6C8CFF]/10 text-[#6C8CFF]",
    implemented: "border-[#43D9D0]/45 bg-[#43D9D0]/12 text-[#43D9D0]",
    tested: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    planned: "border-white/20 bg-white/5 text-[#929BAD]",
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#080A0F] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F2F5FA]">
            CONCEPTUAL SYSTEM ARCHITECTURE · 11-PARAMETER PIPELINE
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#929BAD]">
          OFFLINE · CLOUD-FREE · ILLUSTRATIVE
        </span>
      </div>

      {/* Illustrative Instrumentation Trace */}
      <div className="mb-4 overflow-hidden rounded-lg border border-white/[0.06] bg-[#0B0E16] px-3 py-2">
        <svg
          viewBox="0 0 600 64"
          className="h-12 w-full"
          role="img"
          aria-label="Illustrative multiparameter physiological waveform trace"
        >
          <path
            d="M0 34 L65 34 L76 28 L84 34 L96 34 L103 10 L111 54 L119 26 L127 34 L190 34 L201 26 L211 34 L265 34 L276 28 L284 34 L296 34 L303 12 L311 52 L319 25 L327 34 L415 34 L427 27 L437 34 L485 34 L496 28 L504 34 L516 34 L523 11 L531 53 L539 27 L547 34 L600 34"
            fill="none"
            stroke="#43D9D0"
            strokeWidth="1.6"
            strokeOpacity="0.8"
          />
          <path
            d="M0 46 Q 75 40 150 47 T 300 45 T 450 47 T 600 44"
            fill="none"
            stroke="#6C8CFF"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
          />
        </svg>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid gap-2 sm:grid-cols-5" role="group" aria-label="NeuroGuard pipeline stages">
        {nodes.map((node) => {
          const isSelected = node.id === active.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              aria-pressed={isSelected}
              className={`flex min-h-[76px] flex-col justify-between rounded-lg border p-2.5 text-left transition-colors ${
                isSelected
                  ? "border-[#43D9D0]/65 bg-[#141925]"
                  : "border-white/10 bg-[#0E1119] hover:border-white/25"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span className="font-mono text-[10px] text-[#43D9D0]">{node.stage}</span>
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[9px] uppercase ${badgeStyle[node.state]}`}
                >
                  {node.state}
                </span>
              </div>
              <span className="mt-1.5 text-xs font-semibold leading-snug text-[#F2F5FA]">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="mt-3 rounded-lg border border-white/[0.08] bg-[#141925] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-semibold text-[#F2F5FA]">
              <Cpu className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
              Stage {active.stage}: {active.label}
            </span>
            <span
              className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase ${badgeStyle[active.state]}`}
            >
              Status: {active.state}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#929BAD]">{active.detail}</p>
        </div>
      )}
    </div>
  );
}

const dentalStages = [
  { id: 1, name: "Image Quality Check", detail: "Validates sharpness, framing, and lighting before inference." },
  { id: 2, name: "Tooth Detection", detail: "Localizes candidate tooth regions from phone-captured imagery." },
  { id: 3, name: "Condition Classification", detail: "Categorizes observable surface conditions across detected regions." },
  { id: 4, name: "Severity Regression", detail: "Scores relative severity levels for structured prioritization." },
  { id: 5, name: "PCA Reduction", detail: "Compresses feature space to inspect dominant variance axes." },
  { id: 6, name: "Pattern Clustering", detail: "Groups similar presentation profiles across samples." },
  { id: 7, name: "Association Rules", detail: "Identifies co-occurring patterns across dental zones." },
  { id: 8, name: "Constraint Scheduler", detail: "Orders suggested follow-up slots under practical constraints." },
];

export function DentalAIPipelineVisual() {
  const [stageIdx, setStageIdx] = useState(0);
  const [selectedTooth, setSelectedTooth] = useState("16");
  const current = dentalStages[stageIdx];

  const upperTeeth = ["18", "17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "26", "27", "28"];

  return (
    <div className="rounded-xl border border-white/10 bg-[#080A0F] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-[#6C8CFF]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F2F5FA]">
            8-STAGE ML WORKFLOW & ODONTOGRAM CONCEPT
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#929BAD]">
          ILLUSTRATIVE COURSE VISUAL
        </span>
      </div>

      {/* 8-Stage Pills */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="group" aria-label="DentalAI 8 stages">
        {dentalStages.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              aria-pressed={active}
              className={`min-h-[42px] rounded-md border px-2.5 py-1.5 text-left font-mono text-[11px] transition-colors ${
                active
                  ? "border-[#6C8CFF] bg-[#6C8CFF]/15 text-[#F2F5FA]"
                  : "border-white/10 bg-[#0E1119] text-[#929BAD] hover:border-white/25"
              }`}
            >
              <span className="text-[#43D9D0]">0{st.id}</span> · {st.name}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-white/[0.08] bg-[#141925] p-3.5">
        <p className="text-xs font-semibold text-[#F2F5FA]">
          Stage 0{current.id}: {current.name}
        </p>
        <p className="mt-1 text-xs text-[#929BAD]">{current.detail}</p>
      </div>

      {/* Illustrative Interactive Odontogram Strip */}
      <div className="mt-3 rounded-lg border border-white/[0.08] bg-[#0E1119] p-3">
        <div className="mb-2 flex items-center justify-between text-[10px] font-mono text-[#929BAD]">
          <span>INTERACTIVE ODONTOGRAM PREVIEW (UPPER ARCH · FDI)</span>
          <span className="text-[#43D9D0]">TOOTH #{selectedTooth} SELECTED</span>
        </div>
        <div className="grid grid-cols-8 gap-1 sm:grid-cols-16">
          {upperTeeth.map((tooth) => {
            const active = selectedTooth === tooth;
            return (
              <button
                key={tooth}
                type="button"
                onClick={() => setSelectedTooth(tooth)}
                aria-label={`Inspect illustrative tooth ${tooth}`}
                aria-pressed={active}
                className={`min-h-[34px] rounded border font-mono text-[10px] transition-colors ${
                  active
                    ? "border-[#43D9D0] bg-[#43D9D0]/20 text-[#F2F5FA]"
                    : "border-white/10 bg-[#141925] text-[#929BAD] hover:border-[#6C8CFF]/50"
                }`}
              >
                {tooth}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MarketPredictorVisual() {
  const [modelMode, setModelMode] = useState<"lr" | "rf">("rf");
  const [indicator, setIndicator] = useState<"rsi" | "macd">("rsi");

  return (
    <div className="rounded-xl border border-white/10 bg-[#080A0F] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <LineChart className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F2F5FA]">
            SIGNAL & MODEL PIPELINE EXPLORER
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#929BAD]">
          ILLUSTRATIVE SAMPLE TRACE · NOT FINANCIAL ADVICE
        </span>
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5" role="group" aria-label="Select model pipeline">
          <button
            type="button"
            onClick={() => setModelMode("lr")}
            aria-pressed={modelMode === "lr"}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              modelMode === "lr"
                ? "border-[#6C8CFF] bg-[#6C8CFF]/15 text-[#F2F5FA]"
                : "border-white/10 bg-[#0E1119] text-[#929BAD]"
            }`}
          >
            Linear Regression
          </button>
          <button
            type="button"
            onClick={() => setModelMode("rf")}
            aria-pressed={modelMode === "rf"}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              modelMode === "rf"
                ? "border-[#43D9D0] bg-[#43D9D0]/15 text-[#F2F5FA]"
                : "border-white/10 bg-[#0E1119] text-[#929BAD]"
            }`}
          >
            Random Forest
          </button>
        </div>

        <div className="flex gap-1.5" role="group" aria-label="Select technical indicator">
          <button
            type="button"
            onClick={() => setIndicator("rsi")}
            aria-pressed={indicator === "rsi"}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              indicator === "rsi"
                ? "border-[#43D9D0]/70 bg-[#141925] text-[#43D9D0]"
                : "border-white/10 bg-[#0E1119] text-[#929BAD]"
            }`}
          >
            RSI Feature
          </button>
          <button
            type="button"
            onClick={() => setIndicator("macd")}
            aria-pressed={indicator === "macd"}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              indicator === "macd"
                ? "border-[#43D9D0]/70 bg-[#141925] text-[#43D9D0]"
                : "border-white/10 bg-[#0E1119] text-[#929BAD]"
            }`}
          >
            MACD Feature
          </button>
        </div>
      </div>

      {/* Illustrative Time-Series Chart */}
      <div className="rounded-lg border border-white/[0.06] bg-[#0B0E16] p-3">
        <svg
          viewBox="0 0 540 120"
          className="h-28 w-full"
          role="img"
          aria-label="Illustrative equity price vs model fit curve"
        >
          <line x1="0" y1="30" x2="540" y2="30" stroke="rgba(255,255,255,0.05)" />
          <line x1="0" y1="60" x2="540" y2="60" stroke="rgba(255,255,255,0.05)" />
          <line x1="0" y1="90" x2="540" y2="90" stroke="rgba(255,255,255,0.05)" />
          {/* Observed illustrative curve */}
          <path
            d="M 10 92 L 55 82 L 95 86 L 145 64 L 195 72 L 245 50 L 295 56 L 345 40 L 395 48 L 445 30 L 495 36 L 530 24"
            fill="none"
            stroke="#929BAD"
            strokeWidth="1.6"
          />
          {/* Model conceptual curve */}
          <path
            d={
              modelMode === "lr"
                ? "M 10 90 L 530 28"
                : "M 10 90 L 55 84 L 95 83 L 145 67 L 195 69 L 245 53 L 295 54 L 345 42 L 395 45 L 445 33 L 495 34 L 530 26"
            }
            fill="none"
            stroke="#43D9D0"
            strokeWidth="2"
            strokeDasharray={modelMode === "lr" ? "6 4" : undefined}
          />
          {/* Secondary indicator trace */}
          <path
            d={
              indicator === "rsi"
                ? "M 10 105 Q 110 85 190 98 T 360 88 T 530 78"
                : "M 10 108 L 120 96 L 230 104 L 350 86 L 460 95 L 530 82"
            }
            fill="none"
            stroke="#6C8CFF"
            strokeWidth="1.4"
            strokeOpacity="0.75"
          />
        </svg>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2 font-mono text-[10px] text-[#929BAD]">
          <span>
            PIPELINE: {modelMode === "lr" ? "LINEAR BASELINE" : "RANDOM FOREST ENSEMBLE"} ·{" "}
            {indicator.toUpperCase()} + YAHOO FINANCE API
          </span>
          <span className="text-[#43D9D0]">EVALUATED VIA MAE · RMSE · R² → GOOGLE SHEETS</span>
        </div>
      </div>
    </div>
  );
}

export function GenericSystemsDiagram({
  title,
  summary,
}: {
  title: string;
  summary: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#080A0F] p-4">
      <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#43D9D0]">
        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
        SYSTEM FLOW · {title.toUpperCase()}
      </div>
      <p className="mt-2 font-mono text-xs leading-relaxed text-[#F2F5FA]/90">{summary}</p>
    </div>
  );
}
