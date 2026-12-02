import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profileConfig } from "@/config/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

function getSiteUrl(): string | undefined {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return profileConfig.seo.url;
}

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: profileConfig.seo.title,
  description: profileConfig.seo.description,
  openGraph: {
    title: profileConfig.seo.title,
    description: profileConfig.seo.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: profileConfig.name,
    type: "profile",
    ...(profileConfig.avatarUrl
      ? {
          images: [
            {
              url: profileConfig.avatarUrl,
              alt: profileConfig.name,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary",
    title: profileConfig.seo.title,
    description: profileConfig.seo.description,
    ...(profileConfig.avatarUrl ? { images: [profileConfig.avatarUrl] } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#090B10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#090B10] text-[#F5F7FA] selection:bg-[#63B3ED]/25 selection:text-[#F5F7FA]">
        {children}
      </body>
    </html>
  );
}
