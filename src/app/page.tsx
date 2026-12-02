import { ContactLinkCard } from "@/components/ContactLinkCard";
import { EmailHighlightCard } from "@/components/EmailHighlightCard";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { isValidContactHref, profileConfig } from "@/config/profile";

export default function HomePage() {
  const activeLinks = profileConfig.contactLinks.filter((link) =>
    isValidContactHref(link.href)
  );
  const featuredLinks = activeLinks.filter((link) => link.featured);
  const emailLink = activeLinks.find((link) => link.id === "email" && !link.featured);
  const secondaryLinks = activeLinks.filter(
    (link) => !link.featured && link.id !== emailLink?.id
  );

  return (
    <div className="relative isolate flex min-h-dvh w-full flex-col justify-center overflow-x-clip">
      {/* Subtle architectural background grid */}
      <div
        className="bg-architectural-grid pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* Restrained overhead ambient lighting */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 38% at 50% -8%, rgba(99, 179, 237, 0.09), transparent 72%), radial-gradient(ellipse 45% 32% at 85% 105%, rgba(99, 179, 237, 0.045), transparent 70%)",
        }}
      />

      <main className="relative z-10 mx-auto w-full max-w-[860px] px-4 pt-9 pb-10 sm:px-6 sm:py-16 md:px-8 md:py-20">
        {/* Hero / Digital Identity Header */}
        <div className="animate-fade-up">
          <Hero profile={profileConfig} />
        </div>

        {/* Elegant hairline section separator */}
        <div
          className="my-6 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent sm:my-10 sm:from-white/[0.09] sm:via-white/[0.06] sm:to-transparent"
          aria-hidden="true"
        />

        {/* Social & Contact Sections */}
        <nav aria-label="Contact and social links" className="space-y-6 sm:space-y-9">
          {featuredLinks.length > 0 && (
            <section
              aria-labelledby="primary-links-heading"
              className="animate-fade-up animate-delay-1"
            >
              <div className="mb-3.5 flex items-baseline justify-between gap-2 sm:mb-4">
                <h2
                  id="primary-links-heading"
                  className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#7D8799] uppercase sm:text-[11px]"
                >
                  Connect
                </h2>
                <span className="font-mono text-[10.5px] text-[#555E6E] sm:text-[11px]">
                  Primary profiles
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-3.5">
                {featuredLinks.map((link) => (
                  <li key={link.id} className="h-full min-w-0">
                    <ContactLinkCard link={link} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {emailLink && (
            <section
              aria-labelledby="direct-email-heading"
              className="animate-fade-up animate-delay-2"
            >
              <div className="mb-3.5 flex items-baseline justify-between gap-2 sm:mb-4">
                <h2
                  id="direct-email-heading"
                  className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#7D8799] uppercase sm:text-[11px]"
                >
                  Direct Email
                </h2>
                <span className="font-mono text-[10.5px] text-[#555E6E] sm:text-[11px]">
                  Fastest way to reach me
                </span>
              </div>
              <EmailHighlightCard link={emailLink} />
            </section>
          )}

          {secondaryLinks.length > 0 && (
            <section
              aria-labelledby="more-links-heading"
              className="animate-fade-up animate-delay-3"
            >
              <div className="mb-3.5 flex items-baseline justify-between gap-2 sm:mb-4">
                <h2
                  id="more-links-heading"
                  className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#7D8799] uppercase sm:text-[11px]"
                >
                  More
                </h2>
                <span className="font-mono text-[10.5px] text-[#555E6E] sm:text-[11px]">
                  Hackathons &amp; updates
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-3.5">
                {secondaryLinks.map((link) => (
                  <li key={link.id} className="h-full min-w-0">
                    <ContactLinkCard link={link} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </nav>

        <Footer name={profileConfig.name} />
      </main>
    </div>
  );
}
