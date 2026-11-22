import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FinishLine",
    short_name: "FinishLine",
    description: "Finish the course, book, or program you already paid for.",
    start_url: "/today",
    scope: "/",
    display: "standalone",
    background_color: "#F7F7FB",
    theme_color: "#F7F7FB",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
