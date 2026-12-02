export type PlatformIconName =
  | "github"
  | "linkedin"
  | "email"
  | "portfolio"
  | "x"
  | "devpost"
  | "cv";

export interface ContactLink {
  id: string;
  name: string;
  description: string;
  /** Short display handle or domain shown subtly on the card */
  handle?: string;
  href: string;
  icon: PlatformIconName;
  /** Highlights the link in the primary section at the top */
  featured?: boolean;
  /** Adds a subtle ambient accent glow around the card */
  glow?: boolean;
  /** Optional raw value (e.g. email address) to enable one-click copy */
  copyValue?: string;
}

export interface ProfileConfig {
  name: string;
  initials: string;
  role: string;
  bio: string;
  /** Optional location line shown subtly in the hero */
  location?: string;
  /** Optional international timezone shown subtly beside location */
  timezone?: {
    iana: string;
    utcOffset: string;
  };
  /** Set to a path in /public (e.g. "/avatar.jpg") or an external image URL to show a photo */
  avatarUrl?: string;
  availability: {
    show: boolean;
    label: string;
  };
  seo: {
    title: string;
    description: string;
    /** Optional canonical site URL (leave empty until live) */
    url?: string;
  };
  contactLinks: ContactLink[];
}

/**
 * Centralized contact endpoints.
 * Leave any optional value empty ("") to keep its card hidden until ready.
 */
const contactEndpoints = {
  github: "https://github.com/ShenSandaru",
  linkedin: "https://www.linkedin.com/in/shen-rathnayaka/",
  devpost: "https://devpost.com/ShenSandaru",
  email: "shensandarurath@gmail.com",
  portfolio: "https://shenrathnayaka.me",
  cv: "https://www.shenrathnayaka.me/shen-rathnayaka-cv.pdf",
  /** Add your real X (Twitter) profile URL (e.g. "https://x.com/yourhandle") to enable the X card */
  x: "",
};

/**
 * Validates whether a contact link has a real, navigable URL or mailto address.
 * Links with empty or placeholder hrefs are hidden from visitors.
 */
export function isValidContactHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("mailto:")) {
    const email = trimmed.slice("mailto:".length).trim();
    return email.length > 0 && email.includes("@");
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function formatDisplayHandle(url: string): string | undefined {
  if (!url.trim()) return undefined;
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.hostname.replace(/^www\./, "")}${path}`;
  } catch {
    return undefined;
  }
}

const cleanEmail = contactEndpoints.email.trim();

/**
 * Centralized profile & contact link configuration.
 * Update your personal details, avatar, and external URLs here.
 */
export const profileConfig: ProfileConfig = {
  name: "Shen Rathnayaka",
  initials: "SR",
  role: "IT Undergraduate | Software Developer",
  bio: "Passionate about software engineering, building useful digital products, and exploring new technologies.",
  location: "Based in Colombo, Sri Lanka",
  timezone: {
    iana: "Asia/Colombo",
    utcOffset: "UTC+5:30",
  },
  avatarUrl: "https://www.shenrathnayaka.me/profilePic/dp.png",
  availability: {
    show: true,
    label: "Open to opportunities",
  },
  seo: {
    title: "Shen Rathnayaka — IT Undergraduate | Software Developer",
    description:
      "Passionate about software engineering, building useful digital products, and exploring new technologies. Connect with Shen Rathnayaka.",
    url: contactEndpoints.portfolio || undefined,
  },
  contactLinks: [
    {
      id: "github",
      name: "GitHub",
      description: "View my projects and open-source contributions",
      handle: "github.com/ShenSandaru",
      href: contactEndpoints.github,
      icon: "github",
      featured: true,
      glow: true,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      description: "Connect with me professionally",
      handle: "in/shen-rathnayaka",
      href: contactEndpoints.linkedin,
      icon: "linkedin",
      featured: true,
    },
    {
      id: "portfolio",
      name: "Portfolio",
      description: "Explore my personal website and work",
      handle: formatDisplayHandle(contactEndpoints.portfolio),
      href: contactEndpoints.portfolio,
      icon: "portfolio",
      featured: true,
      glow: true,
    },
    {
      id: "email",
      name: "Email",
      description: "Send me an email directly",
      handle: cleanEmail || undefined,
      href: cleanEmail ? `mailto:${cleanEmail}` : "",
      icon: "email",
      copyValue: cleanEmail || undefined,
    },
    {
      id: "cv",
      name: "CV / Resume",
      description: "View or download my latest resume",
      handle: "shen-rathnayaka-cv.pdf",
      href: contactEndpoints.cv,
      icon: "cv",
    },
    {
      id: "devpost",
      name: "Devpost",
      description: "Explore my hackathon projects",
      handle: "devpost.com/ShenSandaru",
      href: contactEndpoints.devpost,
      icon: "devpost",
    },
    {
      id: "x",
      name: "X (Twitter)",
      description: "Follow my updates",
      handle: formatDisplayHandle(contactEndpoints.x),
      href: contactEndpoints.x,
      icon: "x",
    },
  ],
};
