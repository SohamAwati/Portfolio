import React from "react";
import { Award, BadgeCheck, Languages, ExternalLink } from "lucide-react";
import { credentials, spokenLanguages } from "@/data/portfolio";

export function CredentialsSection() {
  const achievements = credentials.filter((c) => c.kind === "achievement");
  const certifications = credentials.filter((c) => c.kind === "certification");

  return (
    <section
      id="credentials"
      tabIndex={-1}
      className="border-b border-white/[0.08] bg-[#080A0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
              05 // THE ARCHIVE · CREDENTIALS
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              ACHIEVEMENTS, CERTIFICATIONS & LANGUAGES.
            </h2>
          </div>
          <span className="font-mono text-xs text-[#929BAD]">
            VERIFIED RESUME RECORD
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Achievements */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#43D9D0]">
              <Award className="h-4 w-4" aria-hidden="true" />
              ACHIEVEMENTS
            </div>
            <ul className="mt-4 space-y-3">
              {achievements.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-[#141925] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#F2F5FA]">{item.title}</h3>
                    {item.date && (
                      <span className="font-mono text-[11px] text-[#6C8CFF]">{item.date}</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#929BAD]">{item.issuer}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#6C8CFF]">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              CERTIFICATIONS
            </div>
            <ul className="mt-4 space-y-2.5">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#141925] px-4 py-3"
                >
                  <div>
                    <h3 className="text-sm font-medium text-[#F2F5FA]">{cert.title}</h3>
                    <p className="mt-0.5 text-xs text-[#929BAD]">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Verify ${cert.title}`}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-white/15 text-[#43D9D0]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 lg:col-span-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#43D9D0]">
              <Languages className="h-4 w-4" aria-hidden="true" />
              LANGUAGES
            </div>
            <ul className="mt-4 space-y-2.5">
              {spokenLanguages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#141925] px-4 py-3"
                >
                  <span className="text-sm font-medium text-[#F2F5FA]">{lang.name}</span>
                  <span className="font-mono text-[11px] text-[#929BAD]">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
