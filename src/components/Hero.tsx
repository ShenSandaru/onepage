import { Avatar } from "@/components/Avatar";
import type { ProfileConfig } from "@/config/profile";

interface HeroProps {
  profile: Pick<
    ProfileConfig,
    "name" | "initials" | "role" | "bio" | "avatarUrl" | "availability"
  >;
}

function AvailabilityBadge({ label }: { label: string }) {
  return (
    <div
      className="inline-flex max-w-full shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-[#11151D] px-3 py-1.5 text-[11px] font-medium text-[#D5DCE6] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] sm:px-3.5 sm:text-xs"
      role="status"
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/75 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span className="truncate">{label}</span>
    </div>
  );
}

export function Hero({ profile }: HeroProps) {
  const roleParts = profile.role.split("|").map((part) => part.trim());

  return (
    <header className="relative">
      {/* Soft localized ambient glow behind the profile section */}
      <div
        className="pointer-events-none absolute -top-14 left-1/2 -z-10 h-48 w-[85vw] max-w-[460px] -translate-x-1/2 rounded-full bg-[#63B3ED]/[0.07] blur-3xl sm:-top-16 sm:-left-10 sm:h-56 sm:translate-x-0"
        aria-hidden="true"
      />

      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:text-left">
        {/* Identity block: centered vertical stack on mobile, horizontal editorial layout on sm+ */}
        <div className="flex w-full min-w-0 flex-col items-center gap-4 sm:w-auto sm:flex-1 sm:flex-row sm:items-center sm:gap-6">
          <Avatar
            name={profile.name}
            initials={profile.initials}
            avatarUrl={profile.avatarUrl}
          />

          {/* Mobile availability badge directly below avatar */}
          {profile.availability.show && (
            <div className="sm:hidden">
              <AvailabilityBadge label={profile.availability.label} />
            </div>
          )}

          <div className="w-full min-w-0">
            <h1 className="bg-gradient-to-b from-[#F5F7FA] to-[#C8D1DF] bg-clip-text text-[26px] leading-[1.15] font-semibold tracking-[-0.03em] break-words text-transparent min-[375px]:text-[30px] sm:text-[36px] sm:leading-[1.12]">
              {profile.name}
            </h1>

            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] font-medium min-[375px]:text-sm sm:justify-start sm:gap-x-2.5 sm:text-[15px]">
              {roleParts.length === 2 ? (
                <>
                  <span className="text-[#63B3ED]">{roleParts[0]}</span>
                  <span className="text-white/20 select-none" aria-hidden="true">
                    /
                  </span>
                  <span className="text-[#C8D1DF]">{roleParts[1]}</span>
                </>
              ) : (
                <span className="text-[#63B3ED]">{profile.role}</span>
              )}
            </p>

            <p className="mx-auto mt-3 max-w-[38ch] text-[13.5px] leading-[1.65] text-[#929BAA] min-[375px]:text-sm sm:mx-0 sm:max-w-[54ch] sm:text-[15px]">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Desktop & tablet availability pill */}
        {profile.availability.show && (
          <div className="hidden shrink-0 pt-1 sm:block">
            <AvailabilityBadge label={profile.availability.label} />
          </div>
        )}
      </div>
    </header>
  );
}
