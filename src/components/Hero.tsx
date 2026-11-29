import { Avatar } from "@/components/Avatar";
import type { ProfileConfig } from "@/config/profile";

interface HeroProps {
  profile: Pick<
    ProfileConfig,
    "name" | "initials" | "role" | "bio" | "avatarUrl" | "availability"
  >;
}

export function Hero({ profile }: HeroProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Avatar
        name={profile.name}
        initials={profile.initials}
        avatarUrl={profile.avatarUrl}
      />

      {profile.availability.show && (
        <div
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-xs font-medium text-emerald-300"
          role="status"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span>{profile.availability.label}</span>
        </div>
      )}

      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
        {profile.name}
      </h1>

      <p className="mt-1.5 text-sm font-medium text-sky-300/90 sm:text-[15px]">
        {profile.role}
      </p>

      <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-slate-400">
        {profile.bio}
      </p>
    </header>
  );
}
