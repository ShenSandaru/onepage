"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  showLabel?: boolean;
}

export function CopyButton({
  value,
  label = "Copy email address",
  showLabel = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard permissions are unavailable
    }
  }

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied to clipboard" : label}
        title={copied ? "Copied!" : label}
        className="relative z-10 inline-flex h-11 shrink-0 touch-manipulation items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#171C26] px-4 text-xs font-medium text-[#D5DCE6] transition-all duration-200 hover:border-[#63B3ED]/40 hover:bg-[#1E2533] hover:text-[#F5F7FA] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63B3ED] sm:h-10 sm:px-3.5"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span className="text-emerald-300">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#929BAA]" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : label}
      title={copied ? "Copied!" : label}
      className="relative z-10 inline-flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-lg border border-white/[0.08] bg-[#171C26] text-[#929BAA] transition-all duration-200 hover:border-[#63B3ED]/35 hover:bg-[#1E2533] hover:text-[#F5F7FA] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63B3ED] md:h-8 md:w-8"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
