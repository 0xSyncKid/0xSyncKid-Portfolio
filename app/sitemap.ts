import type { MetadataRoute } from "next";
import { DATA } from "@/app/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: DATA.personal.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
