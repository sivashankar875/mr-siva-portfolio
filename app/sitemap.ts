import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mr-siva-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/notes`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap =
    portfolioData.caseStudies.map((cs) => ({
      url: `${BASE_URL}/projects/${cs.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  return [...staticRoutes, ...caseStudyRoutes];
}
