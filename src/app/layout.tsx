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

export const metadata: Metadata = {
  title: profileConfig.seo.title,
  description: profileConfig.seo.description,
  openGraph: {
    title: profileConfig.seo.title,
    description: profileConfig.seo.description,
    url: profileConfig.seo.url,
    siteName: profileConfig.name,
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: profileConfig.seo.title,
    description: profileConfig.seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1117",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0D1117] text-[#E6EDF3] selection:bg-sky-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
