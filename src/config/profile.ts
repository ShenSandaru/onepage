export type PlatformIconName =
  | "github"
  | "linkedin"
  | "email"
  | "portfolio"
  | "x"
  | "devpost";

export interface ContactLink {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: PlatformIconName;
  /** Highlights the link in the primary section at the top */
  featured?: boolean;
  /** Optional raw value (e.g. email address) to enable one-click copy */
  copyValue?: string;
}

export interface ProfileConfig {
  name: string;
  initials: string;
  role: string;
  bio: string;
  /** Set to a path in /public (e.g. "/avatar.jpg") or an external image URL to show a photo */
  avatarUrl?: string;
  availability: {
    show: boolean;
    label: string;
  };
  seo: {
    title: string;
    description: string;
    url: string;
  };
  contactLinks: ContactLink[];
}

/**
 * Centralized profile & contact link configuration.
 * Update your personal details, avatar, and external URLs here.
 */
export const profileConfig: ProfileConfig = {
  name: "Shen Sandaru",
  initials: "SS",
  role: "IT Undergraduate | Software Developer",
  bio: "Passionate about software engineering, building useful digital products, and exploring new technologies.",
  avatarUrl: "",
  availability: {
    show: true,
    label: "Open to opportunities",
  },
  seo: {
    title: "Shen Sandaru — IT Undergraduate | Software Developer",
    description:
      "Passionate about software engineering, building useful digital products, and exploring new technologies. Connect with Shen Sandaru.",
    url: "https://shensandaru.dev",
  },
  contactLinks: [
    {
      id: "github",
      name: "GitHub",
      description: "View my projects and open-source contributions",
      href: "https://github.com/shensandaru",
      icon: "github",
      featured: true,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      description: "Connect with me professionally",
      href: "https://linkedin.com/in/shensandaru",
      icon: "linkedin",
      featured: true,
    },
    {
      id: "email",
      name: "Email",
      description: "Send me an email directly",
      href: "mailto:hello@shensandaru.dev",
      icon: "email",
      featured: true,
      copyValue: "hello@shensandaru.dev",
    },
    {
      id: "portfolio",
      name: "Portfolio",
      description: "Explore my personal website and work",
      href: "https://shensandaru.dev",
      icon: "portfolio",
    },
    {
      id: "x",
      name: "X (Twitter)",
      description: "Follow my updates",
      href: "https://x.com/shensandaru",
      icon: "x",
    },
    {
      id: "devpost",
      name: "Devpost",
      description: "Explore my hackathon projects",
      href: "https://devpost.com/shensandaru",
      icon: "devpost",
    },
  ],
};
