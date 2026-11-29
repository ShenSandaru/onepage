import { ArrowUpRight } from "lucide-react";
import type { ContactLink } from "@/config/profile";
import { PlatformIcon } from "@/components/BrandIcons";
import { CopyButton } from "@/components/CopyButton";

interface ContactLinkCardProps {
  link: ContactLink;
}

export function ContactLinkCard({ link }: ContactLinkCardProps) {
  const isFeatured = Boolean(link.featured);

  return (
    <div
      className={[
        "group relative flex items-center justify-between gap-3 rounded-xl border transition-all duration-200 ease-out",
        "hover:-translate-y-[1px]",
        isFeatured
          ? "border-white/[0.11] bg-[#161B22]/90 hover:border-sky-400/35 hover:bg-[#19202B] hover:shadow-[0_8px_28px_-12px_rgba(56,189,248,0.22)]"
          : "border-white/[0.07] bg-[#131820]/75 hover:border-white/[0.18] hover:bg-[#171D26] hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]",
      ].join(" ")}
    >
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${link.name} — ${link.description}`}
        className="flex min-h-[64px] flex-1 items-center gap-3.5 rounded-xl px-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        {/* Consistent platform icon badge */}
        <span
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200",
            isFeatured
              ? "border-white/[0.1] bg-white/[0.05] text-slate-100 group-hover:border-sky-400/30 group-hover:bg-sky-400/10 group-hover:text-sky-300"
              : "border-white/[0.08] bg-white/[0.03] text-slate-300 group-hover:border-white/15 group-hover:bg-white/[0.07] group-hover:text-slate-100",
          ].join(" ")}
        >
          <PlatformIcon name={link.icon} className="h-5 w-5" />
        </span>

        {/* Platform name and short description */}
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-medium tracking-[-0.01em] text-slate-100 transition-colors duration-200 group-hover:text-white">
            {link.name}
          </span>
          <span className="mt-0.5 block truncate text-xs text-slate-400 transition-colors duration-200 group-hover:text-slate-300 sm:text-[13px]">
            {link.description}
          </span>
        </span>

        {/* Subtle external arrow indicator */}
        {!link.copyValue && (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-200"
            aria-hidden="true"
          />
        )}
      </a>

      {/* Optional quick-copy button + arrow for Email */}
      {link.copyValue && (
        <div className="flex shrink-0 items-center gap-2 pr-3.5">
          <CopyButton value={link.copyValue} label={`Copy ${link.copyValue}`} />
          <ArrowUpRight
            className="pointer-events-none h-4 w-4 shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-200"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
