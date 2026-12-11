import React from "react";
import { interests, type InterestItem } from "@/data/portfolio";

function InterestArtwork({ pattern, alt }: { pattern: InterestItem["visualPattern"]; alt: string }) {
  if (pattern === "topography") {
    return (
      <svg viewBox="0 0 320 130" className="h-32 w-full" role="img" aria-label={alt}>
        <path d="M0 105 Q 80 70 160 92 T 320 75" fill="none" stroke="#43D9D0" strokeOpacity="0.5" strokeWidth="1.4" />
        <path d="M0 84 Q 95 45 175 70 T 320 52" fill="none" stroke="#6C8CFF" strokeOpacity="0.6" strokeWidth="1.4" />
        <path d="M0 62 Q 105 22 190 48 T 320 28" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
        <circle cx="192" cy="48" r="3.5" fill="#43D9D0" />
      </svg>
    );
  }
  if (pattern === "aperture") {
    return (
      <svg viewBox="0 0 320 130" className="h-32 w-full" role="img" aria-label={alt}>
        <rect x="44" y="20" width="232" height="90" rx="6" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <line x1="121" y1="20" x2="121" y2="110" stroke="rgba(255,255,255,0.08)" />
        <line x1="199" y1="20" x2="199" y2="110" stroke="rgba(255,255,255,0.08)" />
        <line x1="44" y1="50" x2="276" y2="50" stroke="rgba(255,255,255,0.08)" />
        <line x1="44" y1="80" x2="276" y2="80" stroke="rgba(255,255,255,0.08)" />
        <circle cx="160" cy="65" r="24" fill="none" stroke="#6C8CFF" strokeWidth="1.5" />
        <circle cx="160" cy="65" r="7" fill="none" stroke="#43D9D0" strokeWidth="1.5" />
      </svg>
    );
  }
  if (pattern === "blueprint") {
    return (
      <svg viewBox="0 0 320 130" className="h-32 w-full" role="img" aria-label={alt}>
        <rect x="34" y="28" width="76" height="44" rx="6" fill="#141925" stroke="#6C8CFF" strokeOpacity="0.55" />
        <rect x="136" y="56" width="84" height="44" rx="6" fill="#141925" stroke="#43D9D0" strokeOpacity="0.65" />
        <rect x="234" y="24" width="54" height="36" rx="6" fill="#141925" stroke="rgba(255,255,255,0.2)" />
        <path d="M110 50 L136 76 M220 76 L234 42" fill="none" stroke="#43D9D0" strokeOpacity="0.6" strokeDasharray="3 3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 130" className="h-32 w-full" role="img" aria-label={alt}>
      <ellipse cx="160" cy="65" rx="95" ry="34" fill="none" stroke="#6C8CFF" strokeOpacity="0.45" />
      <ellipse cx="160" cy="65" rx="54" ry="20" fill="none" stroke="rgba(255,255,255,0.16)" strokeDasharray="3 4" />
      <circle cx="160" cy="65" r="6" fill="#6C8CFF" />
      <circle cx="242" cy="49" r="4" fill="#43D9D0" />
    </svg>
  );
}

export function InterestsSection() {
  return (
    <section
      id="interests"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#0E1119]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              06 // THE NEXT FRONTIER · BEYOND WORK
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              CURIOSITY DOESN&apos;T END AT THE SCREEN.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929BAD] sm:text-base">
              Personal explorations, outdoor perspective, and ongoing curiosity outside formal
              engineering deliverables.
            </p>
          </div>
          <span className="font-mono text-xs text-[#929BAD]">
            ILLUSTRATIVE FIELD NOTES
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080A0F] p-5"
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0E16]">
                  {item.imageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="h-32 w-full object-cover"
                    />
                  ) : (
                    <div className="relative">
                      <InterestArtwork pattern={item.visualPattern} alt={item.imageAlt} />
                      <span className="absolute bottom-2 right-2 rounded bg-[#080A0F]/90 px-1.5 py-0.5 font-mono text-[9px] text-[#929BAD]">
                        ILLUSTRATIVE ARTWORK
                      </span>
                    </div>
                  )}
                </div>

                <span className="font-mono text-[10px] tracking-[0.16em] text-[#43D9D0]">
                  {item.tag}
                </span>
                <h3 className="mt-1.5 text-base font-semibold text-[#F2F5FA]">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#6C8CFF]">
                  {item.subtitle}
                </p>
              </div>

              <p className="mt-3 border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-[#929BAD]">
                {item.reflection}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
