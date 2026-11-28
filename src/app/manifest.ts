import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Candy AI",
    short_name: "Candy AI",
    description: "Create and chat with personalized AI companions.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0a0f",
    theme_color: "#0d0a0f",
    icons: [{ src: "/media/favicon.png", sizes: "512x512", type: "image/png" }],
  };
}

