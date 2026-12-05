import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mr-siva-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolioData.brand.logo} — ${portfolioData.brand.fullName} | ${portfolioData.brand.goal}`,
  description: portfolioData.brand.tagline,
  openGraph: {
    title: `${portfolioData.brand.logo} — ${portfolioData.brand.fullName}`,
    description: portfolioData.brand.tagline,
    url: siteUrl,
    siteName: portfolioData.brand.logo,
    type: "website",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioData.brand.fullName,
  alternateName: portfolioData.brand.logo,
  url: siteUrl,
  email: portfolioData.contact.email,
  sameAs: [portfolioData.contact.github, portfolioData.contact.linkedin],
  jobTitle: portfolioData.brand.roleTitle,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "VIT Bhopal University",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#060913] text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <Analytics />
      </body>
    </html>
  );
}
