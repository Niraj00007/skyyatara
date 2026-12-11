import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://skyyatraholidays.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/booking/confirmation"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
