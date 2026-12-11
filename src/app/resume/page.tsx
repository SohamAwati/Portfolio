import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import {
  siteConfig,
  timelineEntries,
  projects,
  credentials,
  spokenLanguages,
  skillNodes,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume Summary",
  description:
    "Structured, printable resume summary for Soham Awati — Information Technology student at PCCOE Pune.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const experience = timelineEntries.filter((t) => t.type !== "education");
  const education = timelineEntries.filter((t) => t.type === "education");
  const featured = projects.slice(0, 5);
  const categories = Array.from(new Set(skillNodes.map((s) => s.category)));

  return (
    <div className="min-h-screen bg-[#080A0F] text-[#F2F5FA] print:bg-white print:text-neutral-900">
      <div className="no-print">
        <Navigation />
      </div>

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#contact"
            className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#929BAD] hover:text-[#43D9D0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO PORTFOLIO
          </Link>

          <div className="flex flex-wrap gap-2.5">
            <PrintResumeButton />
            {siteConfig.resumePdfUrl && (
              <a
                href={siteConfig.resumePdfUrl}
                download
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#141925] px-4 py-2 font-mono text-xs text-[#F2F5FA]"
              >
                <Download className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
                DOWNLOAD PDF
              </a>
            )}
          </div>
        </div>

        <article className="rounded-2xl border border-white/10 bg-[#0E1119] p-6 sm:p-10 print:border-0 print:bg-white print:p-0">
          <header className="border-b border-white/10 pb-6 print:border-neutral-300">
            <h1 className="text-3xl font-bold text-[#F2F5FA] print:text-neutral-900">
              {siteConfig.name}
            </h1>
            <p className="mt-1 text-sm text-[#43D9D0] print:text-neutral-700">
              {siteConfig.compactIdentity}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#929BAD] print:text-neutral-600">
              <span>{siteConfig.email}</span>
              <span>{siteConfig.location}</span>
              <span>{siteConfig.githubUrl}</span>
              <span>{siteConfig.linkedinUrl}</span>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF] print:text-neutral-800">
              EDUCATION
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mt-2.5">
                <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                  <span>
                    {edu.organization} — {edu.role}
                  </span>
                  <span className="font-mono text-xs text-[#929BAD] print:text-neutral-600">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#929BAD] print:text-neutral-700">{edu.summary}</p>
              </div>
            ))}
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF] print:text-neutral-800">
              EXPERIENCE & LEADERSHIP
            </h2>
            <div className="mt-3 space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                    <span>
                      {exp.role} · {exp.organization}
                    </span>
                    <span className="font-mono text-xs text-[#929BAD] print:text-neutral-600">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#929BAD] print:text-neutral-700">
                    {exp.contributions.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF] print:text-neutral-800">
              SELECTED PROJECTS
            </h2>
            <div className="mt-3 space-y-3">
              {featured.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                    <span>{p.title}</span>
                    <span className="font-mono text-xs text-[#929BAD] print:text-neutral-600">
                      {p.context}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#929BAD] print:text-neutral-700">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF] print:text-neutral-800">
              SKILLS
            </h2>
            <div className="mt-2.5 space-y-1.5 text-xs text-[#929BAD] print:text-neutral-700">
              {categories.map((cat) => (
                <p key={cat}>
                  <strong className="text-[#F2F5FA] print:text-neutral-900">{cat}:</strong>{" "}
                  {skillNodes
                    .filter((s) => s.category === cat)
                    .map((s) => s.name)
                    .join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF] print:text-neutral-800">
                ACHIEVEMENTS & CERTIFICATIONS
              </h2>
              <ul className="mt-2 space-y-1 text-xs text-[#929BAD] print:text-neutral-700">
                {credentials.map((c) => (
                  <li key={c.id}>
                    • {c.title} ({c.issuer}
                    {c.date ? `, ${c.date}` : ""})
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF] print:text-neutral-800">
                LANGUAGES
              </h2>
              <ul className="mt-2 space-y-1 text-xs text-[#929BAD] print:text-neutral-700">
                {spokenLanguages.map((l) => (
                  <li key={l.name}>
                    • {l.name} — {l.level}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
