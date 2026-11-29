import Image from "next/image";

interface AvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
}

export function Avatar({ name, initials, avatarUrl }: AvatarProps) {
  return (
    <div className="relative inline-flex shrink-0">
      {/* Subtle ambient backlight behind avatar */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-full bg-[#63B3ED]/[0.12] blur-xl"
        aria-hidden="true"
      />

      {/* Refined 1.5px gradient border ring */}
      <div className="relative rounded-full bg-gradient-to-b from-white/30 via-[#63B3ED]/40 to-white/[0.07] p-[1.5px] shadow-[0_12px_32px_-10px_rgba(0,0,0,0.85)]">
        <div className="relative flex h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-full bg-[#11151D] sm:h-[84px] sm:w-[84px]">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={name}
              fill
              sizes="(max-width: 640px) 72px, 84px"
              priority
              className="object-cover"
            />
          ) : (
            <div
              className="relative flex h-full w-full items-center justify-center"
              style={{
                background:
                  "radial-gradient(circle at 30% 20%, rgba(99, 179, 237, 0.16), transparent 60%), linear-gradient(160deg, #171C26 0%, #11151D 55%, #0C0F16 100%)",
              }}
              role="img"
              aria-label={`${name} avatar`}
            >
              {/* Subtle inner specular ring */}
              <div
                className="pointer-events-none absolute inset-[3px] rounded-full border border-white/[0.06]"
                aria-hidden="true"
              />
              <span className="font-mono text-lg font-semibold tracking-[0.08em] text-[#F5F7FA] select-none sm:text-xl">
                {initials}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
