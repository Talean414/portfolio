"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition cursor-pointer"
    >
      <Printer className="w-4 h-4" /> Print / Save as PDF
    </button>
  );
}
