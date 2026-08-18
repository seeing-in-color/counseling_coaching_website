import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.practiceName,
    short_name: site.practiceName,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf9f4",
    theme_color: "#1f3d34",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
