import type { MetadataRoute } from "next";

// Web app manifest: makes the site installable and is what the Android (TWA) app is built from.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "The Coding Science",
    short_name: "Coding Science",
    description: "Animated, hands-on coding and AI courses for students in grades 5–12, with verifiable certificates.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fffaf2",
    theme_color: "#1946df",
    categories: ["education", "kids"],
    lang: "en-IN",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
