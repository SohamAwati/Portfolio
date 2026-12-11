"use client";

import React, { useState } from "react";
import { Sparkles, Hammer, Telescope } from "lucide-react";
import { frontierItems, type FrontierItem } from "@/data/portfolio";

type FrontierFilter = "All" | FrontierItem["state"];

export function FrontierSection() {
  const [filter, setFilter] = useState<FrontierFilter>("All");

  const visible = frontierItems.filter((item) =>
    filter === "All" ? true : item.state === filter
  );

  const stateBadge = (state: FrontierItem["state"]) => {
    switch (state) {
      case "Building":
        return {
          cls: "border-[#43D9D0]/45 bg-[#43D9D0]/12 text-[#43D9D0]",
          icon: <Hammer className="h-3 w-3" aria-hidden="true" />,
        };
      case "Exploring":
        return {
          cls: "border-[#6C8CFF]/45 bg-[#6C8CFF]/12 text-[#6C8CFF]",
          icon: <Sparkles className="h-3 w-3" aria-hidden="true" />,
        };
      default:
        return {
          cls: "border-white/20 bg-white/5 text-[#929BAD]",
          icon: <Telescope className="h-3 w-3" aria-hidden="true" />,
        };
    }
  };

  return (
    <section
      id="frontier"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#080A0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              06 // THE NEXT FRONTIER · ROADMAP
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              WHAT I&apos;M EXPLORING NEXT.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              A living roadmap distinguishing active builds from early explorations and long-term
              concepts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter roadmap state">
            {(["All", "Building", "Exploring", "On the horizon"] as const).map((state) => {
              const active = filter === state;
              return (
                <button
                  key={state}
                  type="button"
                  onClick={() => setFilter(state)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] transition-colors ${
                    active
                      ? "border-[#43D9D0]/65 bg-[#43D9D0]/12 text-[#F2F5FA]"
                      : "border-white/10 bg-[#0E1119] text-[#929BAD] hover:border-white/25 hover:text-[#F2F5FA]"
                  }`}
                >
                  {state.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => {
            const badge = stateBadge(item.state);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#929BAD]">
                      {item.theme.toUpperCase()}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${badge.cls}`}
                    >
                      {badge.icon}
                      {item.state.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#F2F5FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#929BAD]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
