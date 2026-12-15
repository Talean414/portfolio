"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface Props {
  value: string;
  label: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyChip({
  value,
  label,
  copiedLabel = "Copied!",
  className = "inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-lime-400 bg-white/[0.04] border border-white/10 hover:border-lime-400/40 rounded-full px-3.5 py-2 transition cursor-pointer",
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {copied ? (
        <Check className="w-3.5 h-3.5 text-lime-400 shrink-0" />
      ) : (
        <Copy className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
