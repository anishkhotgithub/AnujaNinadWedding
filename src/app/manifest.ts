import type { MetadataRoute } from "next";
import { wedding } from "@/config/wedding";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: wedding.meta.title,
    short_name: wedding.meta.shortTitle,
    description: wedding.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#3f0a14",
    theme_color: "#3f0a14",
    icons: [
      { src: "/icon/192", sizes: "192x192", type: "image/png" },
      { src: "/icon/512", sizes: "512x512", type: "image/png" },
    ],
  };
}
