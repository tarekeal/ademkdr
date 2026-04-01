import type { MetadataRoute } from "next";

const baseUrl = "https://ademkaddour.be";

function withAlternates(url: string) {
  return {
    languages: {
      fr: url,
      "x-default": url,
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: withAlternates(baseUrl),
    },
    {
      url: `${baseUrl}/soins`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: withAlternates(`${baseUrl}/soins`),
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: withAlternates(`${baseUrl}/a-propos`),
    },
    {
      url: `${baseUrl}/rendez-vous`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: withAlternates(`${baseUrl}/rendez-vous`),
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: withAlternates(`${baseUrl}/contact`),
    },
    {
      url: `${baseUrl}/legal`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: withAlternates(`${baseUrl}/legal`),
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: withAlternates(`${baseUrl}/privacy`),
    },
  ];
}
