import { ArrowUpRight } from "lucide-react";
import type { ContactLink } from "@/config/profile";
import { PlatformIcon } from "@/components/BrandIcons";
import { CopyButton } from "@/components/CopyButton";

interface EmailHighlightCardProps {
  link: ContactLink;
}

export function EmailHighlightCard({ link }: EmailHighlightCardProps) {
  return (
    <div className="matte-card group relative overflow-hidden rounded-2xl border border-[#63B3ED]/25 bg-gradient-to-r from-[#131B28] via-[#11151D] to-[#11151D] p-4 transition-all duration-200 ease-out hover:border-[#63B3ED]/45 sm:p-5">
      {/* Soft top-left accent glow */}
      <div
        className="pointer-events-none absolute -top-12 -left-12 h-36 w-52 rounded-full bg-[#63B3ED]/[0.1] blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Icon + Email Details */}
        <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#63B3ED]/30 bg-[#63B3ED]/[0.1] text-[#63B3ED] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors duration-200 group-hover:border-[#63B3ED]/50 group-hover:bg-[#63B3ED]/[0.16]">
            <PlatformIcon name={link.icon} className="h-5 w-5" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#F5F7FA]">
                {link.name}
              </span>
              <span className="rounded-full border border-[#63B3ED]/25 bg-[#63B3ED]/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide text-[#63B3ED]">
                Direct
              </span>
            </div>
            {link.handle && (
              <p className="mt-0.5 truncate font-mono text-xs text-[#C8D1DF] sm:text-[13px]">
                {link.handle}
              </p>
            )}
            <p className="mt-0.5 text-xs text-[#929BAA]">{link.description}</p>
          </div>
        </div>

        {/* Right: Copy + Send Email CTA */}
        <div className="grid w-full shrink-0 grid-cols-[auto_1fr] items-center gap-2.5 sm:flex sm:w-auto">
          {link.copyValue && (
            <CopyButton
              value={link.copyValue}
              label={`Copy ${link.copyValue}`}
              showLabel
            />
          )}

          <a
            href={link.href}
            aria-label={`${link.name} — ${link.description}`}
            className="inline-flex h-11 flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-xl border border-[#63B3ED]/40 bg-[#63B3ED]/[0.14] px-4 text-[13px] font-semibold text-[#F5F7FA] transition-all duration-200 hover:border-[#63B3ED]/70 hover:bg-[#63B3ED]/[0.22] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63B3ED] sm:h-10 sm:flex-initial"
          >
            <span>Send Email</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#63B3ED] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
