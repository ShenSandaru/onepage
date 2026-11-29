import { ContactLinkCard } from "@/components/ContactLinkCard";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { profileConfig } from "@/config/profile";

export default function HomePage() {
  const featuredLinks = profileConfig.contactLinks.filter((link) => link.featured);
  const secondaryLinks = profileConfig.contactLinks.filter((link) => !link.featured);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip px-4 py-12 sm:px-6 sm:py-16">
      {/* Subtle ambient background glow */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 45% at 50% -12%, rgba(56, 189, 248, 0.12), transparent 68%), radial-gradient(ellipse 50% 40% at 80% 100%, rgba(99, 102, 241, 0.08), transparent 70%)",
        }}
      />

      <main className="animate-fade-up w-full max-w-[520px]">
        {/* Digital Business Card Surface */}
        <article className="relative rounded-3xl border border-white/[0.08] bg-[#11161F]/85 p-6 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-8">
          {/* Subtle top edge specular highlight */}
          <div
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/30 to-transparent"
            aria-hidden="true"
          />

          <Hero profile={profileConfig} />

          {/* Divider */}
          <div
            className="my-6 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
            aria-hidden="true"
          />

          {/* Social & Contact Links */}
          <nav aria-label="Contact and social links">
            {featuredLinks.length > 0 && (
              <section aria-labelledby="primary-links-heading">
                <h2
                  id="primary-links-heading"
                  className="mb-3 px-1 font-mono text-[11px] font-medium tracking-widest text-slate-500 uppercase"
                >
                  Connect
                </h2>
                <ul className="space-y-2.5">
                  {featuredLinks.map((link) => (
                    <li key={link.id}>
                      <ContactLinkCard link={link} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {secondaryLinks.length > 0 && (
              <section
                aria-labelledby="more-links-heading"
                className={featuredLinks.length > 0 ? "mt-5" : undefined}
              >
                <h2
                  id="more-links-heading"
                  className="mb-3 px-1 font-mono text-[11px] font-medium tracking-widest text-slate-500 uppercase"
                >
                  More
                </h2>
                <ul className="space-y-2.5">
                  {secondaryLinks.map((link) => (
                    <li key={link.id}>
                      <ContactLinkCard link={link} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </nav>
        </article>

        <Footer name={profileConfig.name} />
      </main>
    </div>
  );
}
