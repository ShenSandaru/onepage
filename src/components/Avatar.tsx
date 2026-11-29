import Image from "next/image";

interface AvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
}

export function Avatar({ name, initials, avatarUrl }: AvatarProps) {
  return (
    <div className="relative inline-flex shrink-0">
      {/* Subtle soft gradient halo */}
      <div
        className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-tr from-sky-500/40 via-indigo-400/30 to-emerald-400/40 opacity-80 blur-[2px]"
        aria-hidden="true"
      />
      <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#161B22] shadow-lg sm:h-22 sm:w-22">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={name}
            fill
            sizes="88px"
            priority
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1C2333] via-[#141923] to-[#0D1117]"
            role="img"
            aria-label={`${name} avatar`}
          >
            <span className="font-mono text-xl font-semibold tracking-wider text-slate-100 select-none sm:text-2xl">
              {initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
