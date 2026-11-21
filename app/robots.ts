import type { MetadataRoute } from "next";
import { DATA } from "@/app/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${DATA.personal.url}/sitemap.xml`,
  };
}
