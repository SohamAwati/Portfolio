"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Compass, Pause, Play } from "lucide-react";
import { siteConfig, universeWorlds, type WorldNode } from "@/data/portfolio";

export function ConstellationHero() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedWorld, setSelectedWorld] = useState<WorldNode>(universeWorlds[1]);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * 16, y: ny * 16 });
  };

  // Compute node positions inside a 460x460 SVG coordinate space
  const center = 230;
  const getCoords = (world: WorldNode) => {
    const rad = (world.angleDeg * Math.PI) / 180;
    const r = (world.radiusPct / 100) * 430;
    return {
      x: center + Math.cos(rad) * r,
      y: center + Math.sin(rad) * r,
    };
  };

  return (
    <section
      id="home"
      tabIndex={-1}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#080A0F]"
    >
      {/* Subtle atmospheric lighting & grid */}
      <div
        aria-hidden="true"
        className="universe-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full opacity-55 blur-3xl transition-transform duration-300"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(108, 140, 255, 0.16), rgba(67, 217, 208, 0.05) 45%, transparent 72%)",
          transform: prefersReducedMotion
            ? undefined
            : `translate(${pointerOffset.x}px, ${pointerOffset.y}px)`,
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#F2F5FA]">
              SOHAM AWATI
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#929BAD] sm:inline-block">
              THE DIGITAL UNIVERSE
            </span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E1119] px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#43D9D0]" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#929BAD]">
              {siteConfig.statusLabel}
            </span>
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="my-auto grid items-center gap-12 py-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Identity */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-xs tracking-[0.16em] text-[#43D9D0]">
              {siteConfig.compactIdentity}
            </p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="text-4xl font-bold leading-[1.03] tracking-tight text-[#F2F5FA] sm:text-5xl md:text-6xl xl:text-[4.25rem]"
            >
              <span className="block">I BUILD THINGS.</span>
              <span className="block">I FIGURE OUT HOW</span>
              <span className="block">
                THEY{" "}
                <span className="relative inline-block text-[#6C8CFF]">
                  WORK
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#6C8CFF] to-[#43D9D0]"
                  />
                </span>
                .
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#929BAD] sm:text-lg"
            >
              I&apos;m Soham Awati, an IT engineering student exploring the intersection of
              technology, intelligent systems, product thinking, and business execution. I enjoy
              turning challenging ideas into tangible solutions and learning how those solutions
              create real-world value.
            </motion.p>

            <p className="mt-4 font-mono text-xs tracking-wide text-[#929BAD]/85">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#6C8CFF] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#080A0F] transition-colors hover:bg-[#829EFF]"
              >
                EXPLORE MY WORK
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#journey"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border border-white/15 bg-[#0E1119] px-6 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#F2F5FA] transition-colors hover:border-[#43D9D0]/50 hover:bg-[#141925]"
              >
                DISCOVER MY JOURNEY
              </a>
            </motion.div>
          </div>

          {/* Right Signature Personal Constellation */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0E1119]/90 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#929BAD]">
                    PERSONAL CONSTELLATION · EXPLORABLE
                  </span>
                </div>
                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setOrbitPaused((p) => !p)}
                    aria-label={orbitPaused ? "Play orbital motion" : "Pause orbital motion"}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-white/10 bg-[#141925] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#929BAD] transition-colors hover:border-white/25 hover:text-[#F2F5FA]"
                  >
                    {orbitPaused ? (
                      <>
                        <Play className="h-3 w-3 text-[#43D9D0]" aria-hidden="true" />
                        PLAY
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3 text-[#6C8CFF]" aria-hidden="true" />
                        PAUSE
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Desktop & Tablet SVG Constellation */}
              <div className="hidden sm:block">
                <svg
                  viewBox="0 0 460 460"
                  role="img"
                  aria-label="Interactive personal constellation connecting six worlds of Soham Awati's digital universe"
                  className="mx-auto h-auto w-full max-w-[400px]"
                >
                  {/* Orbital Rings */}
                  <g
                    className={
                      !prefersReducedMotion && !orbitPaused ? "orbit-spin-slow origin-center" : ""
                    }
                    style={{ transformOrigin: "230px 230px" }}
                  >
                    <circle
                      cx={center}
                      cy={center}
                      r={110}
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 6"
                    />
                    <circle
                      cx={center}
                      cy={center}
                      r={168}
                      fill="none"
                      stroke="rgba(108,140,255,0.18)"
                      strokeDasharray="6 8"
                    />
                  </g>

                  <circle
                    cx={center}
                    cy={center}
                    r={205}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                  />

                  {/* Connecting Mesh Between Adjacent Worlds */}
                  {universeWorlds.map((world, idx) => {
                    const nextWorld = universeWorlds[(idx + 1) % universeWorlds.length];
                    const p1 = getCoords(world);
                    const p2 = getCoords(nextWorld);
                    return (
                      <line
                        key={`mesh-${world.id}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth={1}
                      />
                    );
                  })}

                  {/* Spokes From Core */}
                  {universeWorlds.map((world) => {
                    const pos = getCoords(world);
                    const isSelected = selectedWorld.id === world.id;
                    return (
                      <line
                        key={`spoke-${world.id}`}
                        x1={center}
                        y1={center}
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isSelected ? "#43D9D0" : "rgba(108,140,255,0.28)"}
                        strokeWidth={isSelected ? 2 : 1}
                        strokeDasharray={isSelected ? undefined : "3 4"}
                      />
                    );
                  })}

                  {/* Central Core */}
                  <g>
                    <circle
                      cx={center}
                      cy={center}
                      r={36}
                      fill="#141925"
                      stroke="rgba(108,140,255,0.55)"
                      strokeWidth={1.5}
                    />
                    <circle
                      cx={center}
                      cy={center}
                      r={11}
                      fill="#6C8CFF"
                      className={!prefersReducedMotion && !orbitPaused ? "pulse-beacon" : ""}
                      style={{ transformOrigin: "230px 230px" }}
                    />
                    <text
                      x={center}
                      y={center + 54}
                      textAnchor="middle"
                      fill="#929BAD"
                      fontSize="10"
                      fontFamily="var(--font-jetbrains-mono)"
                      letterSpacing="2"
                    >
                      SOHAM // CORE
                    </text>
                  </g>

                  {/* Interactive World Nodes */}
                  {universeWorlds.map((world) => {
                    const pos = getCoords(world);
                    const isSelected = selectedWorld.id === world.id;
                    return (
                      <g
                        key={world.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${world.worldName}: ${world.tagline}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedWorld(world)}
                        onMouseEnter={() => setSelectedWorld(world)}
                        onFocus={() => setSelectedWorld(world)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedWorld(world);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={isSelected ? 24 : 20}
                          fill={isSelected ? "rgba(67, 217, 208, 0.14)" : "#141925"}
                          stroke={isSelected ? "#43D9D0" : "rgba(255,255,255,0.22)"}
                          strokeWidth={isSelected ? 2 : 1.2}
                        />
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={5}
                          fill={isSelected ? "#43D9D0" : "#6C8CFF"}
                        />
                        <text
                          x={pos.x}
                          y={pos.y + (pos.y > center ? 35 : -27)}
                          textAnchor="middle"
                          fill={isSelected ? "#F2F5FA" : "#929BAD"}
                          fontSize="10.5"
                          fontWeight={isSelected ? "600" : "500"}
                          fontFamily="var(--font-jetbrains-mono)"
                          letterSpacing="1.2"
                        >
                          {world.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile Compact Touch-Friendly Node Selector */}
              <div className="grid grid-cols-2 gap-2 sm:hidden" role="group" aria-label="Universe worlds">
                {universeWorlds.map((world) => {
                  const isSelected = selectedWorld.id === world.id;
                  return (
                    <button
                      key={world.id}
                      type="button"
                      onClick={() => setSelectedWorld(world)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[48px] flex-col items-start justify-center rounded-lg border px-3 py-2 text-left transition-colors ${
                        isSelected
                          ? "border-[#43D9D0]/60 bg-[#141925] text-[#F2F5FA]"
                          : "border-white/10 bg-[#080A0F] text-[#929BAD]"
                      }`}
                    >
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#43D9D0]">
                        {world.coordinates}
                      </span>
                      <span className="text-xs font-semibold text-[#F2F5FA]">
                        {world.worldName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active World Readout */}
              <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#141925] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#43D9D0]">
                    {selectedWorld.coordinates}
                  </span>
                  <span className="font-mono text-[11px] text-[#929BAD]">
                    {selectedWorld.tagline}
                  </span>
                </div>
                <h2 className="mt-1.5 text-lg font-semibold text-[#F2F5FA]">
                  {selectedWorld.worldName}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#929BAD]">
                  {selectedWorld.description}
                </p>
                <div className="mt-3">
                  <a
                    href={`#${selectedWorld.sectionId}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium tracking-[0.12em] text-[#6C8CFF] hover:text-[#43D9D0]"
                  >
                    ENTER {selectedWorld.worldName.toUpperCase()}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-[#929BAD]">
          <span className="font-mono text-[11px] tracking-[0.14em]">
            6 CONNECTED WORLDS · SCROLL OR SELECT A NODE
          </span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#929BAD] transition-colors hover:text-[#F2F5FA]"
          >
            DESCEND TO CORE
            <ArrowDown className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
