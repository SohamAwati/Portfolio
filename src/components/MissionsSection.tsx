"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Radio, Navigation as NavIcon, Cpu, Award, ArrowUpRight } from "lucide-react";
import { missions } from "@/data/portfolio";

const roverWaypoints = [
  {
    id: "wp1",
    label: "WP-01",
    zone: "Perimeter Entry",
    x: 70,
    y: 125,
    sensors: "ESP32 Link Active · GPS Lock",
    capture: "Baseline ambient humidity & temperature sample",
  },
  {
    id: "wp2",
    label: "WP-02",
    zone: "Soil Sector A",
    x: 185,
    y: 72,
    sensors: "Soil & Environmental Array",
    capture: "Moisture + microclimate telemetry logged",
  },
  {
    id: "wp3",
    label: "WP-03",
    zone: "Canopy Scan",
    x: 315,
    y: 112,
    sensors: "Camera + Servo Gimbal",
    capture: "Leaf capture routed to crop-related AI pipeline",
  },
  {
    id: "wp4",
    label: "WP-04",
    zone: "Web Telemetry Sync",
    x: 425,
    y: 58,
    sensors: "Web Interface Uplift",
    capture: "Field summary surfaced on web monitoring view",
  },
];

function RoverMissionVisualization() {
  const [selectedWp, setSelectedWp] = useState(roverWaypoints[2]);

  return (
    <div className="rounded-xl border border-white/10 bg-[#080A0F] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F2F5FA]">
            TEAM TRINETRA · ROVER WAYPOINT & DATA-FLOW MAP
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#929BAD]">
          CONCEPTUAL RECREATION · NOT LIVE HARDWARE TELEMETRY
        </span>
      </div>

      <div className="rounded-lg border border-white/[0.06] bg-[#0B0E16] p-3">
        <svg
          viewBox="0 0 500 175"
          className="h-44 w-full"
          role="img"
          aria-label="Conceptual GPS waypoint path for Team Trinetra ESP32 agricultural monitoring rover"
        >
          {/* Field grid */}
          <line x1="0" y1="45" x2="500" y2="45" stroke="rgba(255,255,255,0.04)" />
          <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(255,255,255,0.04)" />
          <line x1="0" y1="135" x2="500" y2="135" stroke="rgba(255,255,255,0.04)" />
          <line x1="125" y1="0" x2="125" y2="175" stroke="rgba(255,255,255,0.04)" />
          <line x1="250" y1="0" x2="250" y2="175" stroke="rgba(255,255,255,0.04)" />
          <line x1="375" y1="0" x2="375" y2="175" stroke="rgba(255,255,255,0.04)" />

          {/* Waypoint Path */}
          <path
            d="M 70 125 L 185 72 L 315 112 L 425 58"
            fill="none"
            stroke="#6C8CFF"
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Interactive Waypoints */}
          {roverWaypoints.map((wp) => {
            const active = selectedWp.id === wp.id;
            return (
              <g
                key={wp.id}
                role="button"
                tabIndex={0}
                aria-label={`Select waypoint ${wp.label}: ${wp.zone}`}
                onClick={() => setSelectedWp(wp)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedWp(wp);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={active ? 18 : 13}
                  fill={active ? "rgba(67,217,208,0.16)" : "#141925"}
                  stroke={active ? "#43D9D0" : "#6C8CFF"}
                  strokeWidth={active ? 2 : 1.2}
                />
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={4.5}
                  fill={active ? "#43D9D0" : "#F2F5FA"}
                />
                <text
                  x={wp.x}
                  y={wp.y + 28}
                  textAnchor="middle"
                  fill={active ? "#F2F5FA" : "#929BAD"}
                  fontSize="10"
                  fontFamily="var(--font-jetbrains-mono)"
                >
                  {wp.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Waypoint Controls + Readout */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Rover waypoints">
        {roverWaypoints.map((wp) => {
          const active = selectedWp.id === wp.id;
          return (
            <button
              key={wp.id}
              type="button"
              onClick={() => setSelectedWp(wp)}
              aria-pressed={active}
              className={`min-h-[42px] rounded-md border px-2.5 py-1.5 text-left font-mono text-[11px] transition-colors ${
                active
                  ? "border-[#43D9D0]/65 bg-[#141925] text-[#F2F5FA]"
                  : "border-white/10 bg-[#0E1119] text-[#929BAD] hover:border-white/25"
              }`}
            >
              <span className="text-[#43D9D0]">{wp.label}</span> · {wp.zone}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#141925] px-4 py-3 text-xs">
        <div>
          <span className="font-mono text-[11px] text-[#43D9D0]">{selectedWp.sensors}</span>
          <p className="mt-0.5 text-[#F2F5FA]/90">{selectedWp.capture}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#929BAD]">
          <NavIcon className="h-3.5 w-3.5 text-[#6C8CFF]" aria-hidden="true" />
          ESP32 → CROP AI → WEB VIEW
        </span>
      </div>
    </div>
  );
}

export function MissionsSection() {
  return (
    <section
      id="missions"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#0E1119]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              03 // THE MISSIONS
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              MISSIONS THAT PUSHED ME FURTHER.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              Multidisciplinary hackathons and engineering competitions treated as real-world
              systems challenges—balancing technical architecture, hardware limits, and teamwork.
            </p>
          </div>
          <span className="font-mono text-xs text-[#929BAD]">
            COMPETITION & TEAM ARCHIVE
          </span>
        </div>

        <div className="space-y-8">
          {missions.map((mission, index) => (
            <article
              key={mission.id}
              className="rounded-2xl border border-white/[0.09] bg-[#080A0F] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="rounded bg-[#6C8CFF]/15 px-2 py-0.5 text-[#6C8CFF]">
                      MISSION 0{index + 1}
                    </span>
                    <span className="text-[#43D9D0]">{mission.year}</span>
                    <span className="text-white/20">·</span>
                    <span className="text-[#929BAD]">{mission.event}</span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold text-[#F2F5FA]">
                    {mission.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#929BAD]">
                    {mission.teamContext}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-lg border border-[#43D9D0]/35 bg-[#43D9D0]/10 px-3 py-1.5 font-mono text-xs text-[#43D9D0]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {mission.status}
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                      PROBLEM STATEMENT
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F2F5FA]/90">
                      {mission.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#43D9D0]">
                      CONTRIBUTIONS
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#929BAD]">
                      {mission.contributions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#43D9D0]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-6">
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#6C8CFF]">
                      TECHNICAL & EXECUTION CHALLENGES
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#929BAD]">
                      {mission.challenges.map((ch, idx) => (
                        <li key={idx}>• {ch}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                    <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                      OUTCOME
                    </h4>
                    <p className="mt-1 text-sm text-[#F2F5FA]">{mission.outcome}</p>
                    {mission.note && (
                      <p className="mt-2 font-mono text-[11px] text-[#929BAD]">
                        {mission.note}
                      </p>
                    )}
                  </div>

                  {mission.projectSlug && (
                    <Link
                      href={`/projects/${mission.projectSlug}`}
                      className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs font-medium text-[#43D9D0] hover:text-[#F2F5FA]"
                    >
                      VIEW TECHNICAL CASE STUDY
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>

              {mission.hasRoverVisualization && (
                <div className="mt-6">
                  <RoverMissionVisualization />
                </div>
              )}

              {mission.hasArchitectureVisualization && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                  <div className="flex items-center gap-3">
                    <Cpu className="h-5 w-5 text-[#43D9D0]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#F2F5FA]">
                        Interactive Edge-AI Architecture Available in The Lab
                      </p>
                      <p className="text-xs text-[#929BAD]">
                        Inspect the 5-stage STM32N6570-DK & μT-Kernel 3.0 RTOS data pipeline.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/projects/neuroguard-edge"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#43D9D0]/45 bg-[#080A0F] px-3.5 py-2 font-mono text-xs text-[#43D9D0]"
                  >
                    INSPECT ARCHITECTURE
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
