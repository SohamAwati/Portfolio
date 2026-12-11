"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { siteConfig, universeWorlds } from "@/data/portfolio";

const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "journey", label: "JOURNEY" },
  { id: "projects", label: "PROJECTS" },
  { id: "missions", label: "MISSIONS" },
  { id: "operations", label: "OPERATIONS" },
  { id: "contact", label: "CONTACT" },
];

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = navItems.map((n) => n.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    // Light dismiss when clicking outside inner panel
    const target = e.target as HTMLElement;
    if (target === dialog || (e.clientX < rect.left || e.clientX > rect.right)) {
      closeDrawer();
    }
  };

  const getHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#141925] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F2F5FA] focus:ring-2 focus:ring-[#43D9D0]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080A0F]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href={isHome ? "#home" : "/"}
            className="group flex items-center gap-3 text-sm font-semibold tracking-wider text-[#F2F5FA]"
          >
            <span
              className="relative flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0E1119]"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-[#6C8CFF] transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#43D9D0]" />
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-[#F2F5FA]">
              SOHAM AWATI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="scrollspy-nav hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={getHref(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                    isActive
                      ? "target-current border-[#43D9D0]/45 bg-[#6C8CFF]/12 text-[#F2F5FA]"
                      : "border-transparent text-[#929BAD] hover:border-white/10 hover:text-[#F2F5FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/resume"
              className={`ml-2 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                pathname === "/resume"
                  ? "border-[#43D9D0]/60 bg-[#43D9D0]/12 text-[#43D9D0]"
                  : "border-white/15 bg-[#141925] text-[#F2F5FA] hover:border-[#6C8CFF]/50"
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
              RESUME
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/resume"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#141925] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#F2F5FA]"
            >
              <FileText className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
              RESUME
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-[#0E1119] text-[#F2F5FA] transition-colors hover:border-[#6C8CFF]/50"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Constellation Section Rail */}
      {isHome && (
        <aside
          aria-label="Universe world index"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
        >
          {universeWorlds.map((world) => {
            const isWorldActive =
              activeId === world.sectionId ||
              (world.id === "frontier" && (activeId === "contact" || activeId === "frontier"));
            return (
              <a
                key={world.id}
                href={`#${world.sectionId}`}
                className="group flex items-center gap-2.5 rounded-full py-1 pl-2 pr-1 text-right transition-colors"
              >
                <span
                  className={`font-mono text-[10px] tracking-[0.14em] transition-opacity ${
                    isWorldActive
                      ? "text-[#43D9D0] opacity-100"
                      : "text-[#929BAD] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {world.worldName.toUpperCase()}
                </span>
                <span
                  className={`block h-2 w-2 rounded-full border transition-all ${
                    isWorldActive
                      ? "scale-125 border-[#43D9D0] bg-[#43D9D0]"
                      : "border-white/30 bg-[#0E1119] group-hover:border-[#6C8CFF]"
                  }`}
                />
              </a>
            );
          })}
        </aside>
      )}

      {/* Native <dialog> Mobile Navigation Drawer (MWG accessible pattern) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Site navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={handleDialogClick}
        className="ml-auto mr-0 my-0 h-[100dvh] max-h-none w-full max-w-xs border-l border-white/10 bg-[#0E1119] p-0 text-[#F2F5FA]"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <span className="font-mono text-xs tracking-[0.18em] text-[#929BAD]">
                DIGITAL UNIVERSE
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-[#141925] text-[#F2F5FA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1.5">
              {navItems.map((item, idx) => (
                <Link
                  key={item.id}
                  href={getHref(item.id)}
                  onClick={closeDrawer}
                  className="flex min-h-[48px] items-center justify-between rounded-lg border border-transparent px-3.5 py-2.5 text-sm font-medium text-[#F2F5FA] transition-colors hover:border-white/10 hover:bg-[#141925]"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[#6C8CFF]">
                      0{idx + 1}
                    </span>
                    <span className="tracking-wide">{item.label}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#929BAD]" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-3 border-t border-white/[0.08] pt-5">
            <Link
              href="/resume"
              onClick={closeDrawer}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#6C8CFF] px-4 py-2.5 text-sm font-semibold text-[#080A0F]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Resume Summary
            </Link>
            <p className="text-center font-mono text-[11px] text-[#929BAD]">
              {siteConfig.compactIdentity}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
