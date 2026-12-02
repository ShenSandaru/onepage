import { ArrowUpRight } from "lucide-react";
import type { ContactLink } from "@/config/profile";
import { PlatformIcon } from "@/components/BrandIcons";
import { CopyButton } from "@/components/CopyButton";

interface ContactLinkCardProps {
  link: ContactLink;
}

export function ContactLinkCard({ link }: ContactLinkCardProps) {
  const isFeatured = Boolean(link.featured);
  const hasGlow = Boolean(link.glow);
  const isExternalWebLink =
    link.href.startsWith("https://") || link.href.startsWith("http://");

  return (
    <div className="group relative h-full w-full min-w-0">
      {/* Subtle outer ambient glow for highlighted cards (e.g. GitHub & Portfolio) */}
      {hasGlow && (
        <div
          className="pointer-events-none absolute -inset-[1px] -z-10 rounded-[17px] bg-[#63B3ED]/[0.13] opacity-75 blur-sm transition-all duration-300 group-hover:bg-[#63B3ED]/[0.24] group-hover:opacity-100 md:-inset-[2px] md:rounded-[18px] md:bg-[#63B3ED]/[0.14] md:blur-md"
          aria-hidden="true"
        />
      )}

      <div
        className={[
          "matte-card relative flex h-full w-full min-w-0 touch-manipulation flex-row items-center justify-between gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 transition-all duration-200 ease-out sm:p-4",
          "md:min-h-[168px] md:flex-col md:items-stretch md:justify-between md:gap-0 md:p-4 lg:p-5",
          "active:scale-[0.985] active:bg-[#171C26] md:hover:-translate-y-[2px] md:active:scale-100",
          hasGlow
            ? "border-[#63B3ED]/25 bg-[#121822] shadow-[0_0_28px_-10px_rgba(99,179,237,0.32)] hover:border-[#63B3ED]/50 hover:bg-[#161D2A] hover:shadow-[0_12px_34px_-10px_rgba(99,179,237,0.38)]"
            : isFeatured
              ? "border-white/[0.08] bg-[#11151D] hover:border-[#63B3ED]/35 hover:bg-[#151A24]"
              : "border-white/[0.07] bg-[#11151D]/80 hover:border-white/[0.16] hover:bg-[#151A24]",
        ].join(" ")}
      >
        {/* Top specular hairline for glow cards */}
        {hasGlow && (
          <div
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#63B3ED]/60 to-transparent"
            aria-hidden="true"
          />
        )}

        {/* Soft internal radial light wash */}
        {hasGlow ? (
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at 18% 0%, rgba(99, 179, 237, 0.11), transparent 72%)",
            }}
            aria-hidden="true"
          />
        ) : (
          isFeatured && (
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(240px circle at 100% 0%, rgba(99, 179, 237, 0.08), transparent 70%)",
              }}
              aria-hidden="true"
            />
          )
        )}

        {/* Top Row (Desktop) / Left Icon (Mobile) */}
        <div className="relative flex shrink-0 items-center justify-between md:w-full">
          <span
            className={[
              "flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200",
              hasGlow
                ? "border-[#63B3ED]/30 bg-[#63B3ED]/[0.1] text-[#63B3ED] group-hover:border-[#63B3ED]/50 group-hover:bg-[#63B3ED]/[0.16] group-hover:text-[#90CDF4]"
                : isFeatured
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
          <div className="relative hidden min-w-0 border-t border-white/[0.06] pt-3 md:mt-4 md:block">
            <span className="block truncate font-mono text-[11px] tracking-tight text-[#667082] transition-colors duration-200 group-hover:text-[#929BAA]">
              {link.handle}
            </span>
          </div>
        )}

        {/* Mobile Right Actions */}
        <div className="relative flex shrink-0 items-center gap-1.5 sm:gap-2 md:hidden">
          {link.copyValue && (
            <CopyButton value={link.copyValue} label={`Copy ${link.copyValue}`} />
          )}
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-[#7D8799] transition-all duration-200 group-hover:border-[#63B3ED]/30 group-hover:text-[#63B3ED]">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}
