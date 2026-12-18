import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard/",
        "/clients/",
        "/projects/",
        "/tasks/",
        "/invoices/",
        "/calendar/",
        "/team/",
        "/settings/",
        "/api/",
      ],
    },

    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
