import { ArrowUpRight } from "lucide-react";
import type { ContactLink } from "@/config/profile";
import { PlatformIcon } from "@/components/BrandIcons";
import { CopyButton } from "@/components/CopyButton";

interface ContactLinkCardProps {
  link: ContactLink;
}

export function ContactLinkCard({ link }: ContactLinkCardProps) {
  const isFeatured = Boolean(link.featured);
  const isExternalWebLink =
    link.href.startsWith("https://") || link.href.startsWith("http://");

  return (
    <div
      className={[
        "matte-card group relative flex h-full w-full min-w-0 touch-manipulation flex-row items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all duration-200 ease-out sm:gap-3.5 sm:p-4",
        "md:min-h-[168px] md:flex-col md:items-stretch md:justify-between md:gap-0 md:p-4 lg:p-5",
        "active:scale-[0.99] active:bg-[#171C26] md:hover:-translate-y-[2px] md:active:scale-100",
        isFeatured
          ? "border-white/[0.08] bg-[#11151D] hover:border-[#63B3ED]/35 hover:bg-[#151A24]"
          : "border-white/[0.07] bg-[#11151D]/80 hover:border-white/[0.16] hover:bg-[#151A24]",
      ].join(" ")}
    >
      {/* Subtle top-right hover glow for primary cards */}
      {isFeatured && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(240px circle at 100% 0%, rgba(99, 179, 237, 0.08), transparent 70%)",
          }}
          aria-hidden="true"
        />
      )}

      {/* Top Row (Desktop) / Left Icon (Mobile) */}
      <div className="flex shrink-0 items-center justify-between md:w-full">
        <span
          className={[
            "flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200",
            isFeatured
              ? "border-white/[0.08] bg-[#171C26] text-[#F5F7FA] group-hover:border-[#63B3ED]/35 group-hover:bg-[#1A2230] group-hover:text-[#63B3ED]"
              : "border-white/[0.08] bg-[#171C26]/90 text-[#B8C0CE] group-hover:border-white/[0.16] group-hover:bg-[#1B212E] group-hover:text-[#F5F7FA]",
          ].join(" ")}
        >
          <PlatformIcon name={link.icon} className="h-[18px] w-[18px]" />
        </span>

        {/* Desktop top-right actions */}
        <div className="hidden items-center gap-2 md:flex">
          {link.copyValue && (
            <CopyButton value={link.copyValue} label={`Copy ${link.copyValue}`} />
          )}
          <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[#687283] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#63B3ED]">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Main Content (Title + Description) */}
      <div className="min-w-0 flex-1 md:mt-4">
        <a
          href={link.href}
          target={isExternalWebLink ? "_blank" : undefined}
          rel={isExternalWebLink ? "noopener noreferrer" : undefined}
          aria-label={`${link.name} — ${link.description}`}
          className="inline-flex max-w-full items-center gap-1.5 rounded-sm text-[14.5px] font-medium tracking-[-0.01em] text-[#F5F7FA] transition-colors duration-200 group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#63B3ED] after:absolute after:inset-0 after:rounded-2xl sm:text-[15px]"
        >
          <span className="truncate">{link.name}</span>
        </a>
        <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-[1.45] break-words text-[#929BAA] transition-colors duration-200 group-hover:text-[#A9B2C0] sm:mt-1 sm:text-[13px] sm:leading-[1.5]">
          {link.description}
        </p>
      </div>

      {/* Desktop Footer Handle */}
      {link.handle && (
        <div className="hidden min-w-0 border-t border-white/[0.06] pt-3 md:mt-4 md:block">
          <span className="block truncate font-mono text-[11px] tracking-tight text-[#667082] transition-colors duration-200 group-hover:text-[#929BAA]">
            {link.handle}
          </span>
        </div>
      )}

      {/* Mobile Right Actions */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:hidden">
        {link.copyValue && (
          <CopyButton value={link.copyValue} label={`Copy ${link.copyValue}`} />
        )}
        <span className="flex h-8 w-6 items-center justify-center text-[#687283] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#63B3ED]">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
