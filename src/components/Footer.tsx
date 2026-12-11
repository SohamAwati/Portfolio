import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#080A0F] py-10 text-xs text-[#929BAD]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-mono tracking-[0.16em] text-[#F2F5FA]">
            SOHAM AWATI — THE DIGITAL UNIVERSE
          </p>
          <p className="mt-1">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
          <Link href="/#about" className="hover:text-[#F2F5FA]">
            ABOUT
          </Link>
          <Link href="/#projects" className="hover:text-[#F2F5FA]">
            PROJECTS
          </Link>
          <Link href="/#operations" className="hover:text-[#F2F5FA]">
            OPERATIONS
          </Link>
          <Link href="/resume" className="hover:text-[#43D9D0]">
            RESUME
          </Link>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F2F5FA]"
          >
            GITHUB
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F2F5FA]"
          >
            LINKEDIN
          </a>
        </nav>
      </div>
    </footer>
  );
}
