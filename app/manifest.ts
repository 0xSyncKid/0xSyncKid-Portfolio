import type { MetadataRoute } from "next";
import { DATA } from "@/app/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${DATA.personal.name} — ${DATA.personal.title}`,
    short_name: DATA.personal.shortName,
    description: `${DATA.personal.title} — ${DATA.personal.punchline}`,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f7f3",
    theme_color: "#f4430c",
    icons: [
      {
        src: "/site-material/PNG/profile.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/site-material/PNG/profile.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
