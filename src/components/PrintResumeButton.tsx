"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#6C8CFF] px-4 py-2 font-mono text-xs font-semibold text-[#080A0F] hover:bg-[#829EFF]"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      PRINT / SAVE AS PDF
    </button>
  );
}
