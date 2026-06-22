import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest { return { name: "raasta", short_name: "raasta", description: "Pakistan legal and property process guidance for overseas Pakistanis.", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#1746D1", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] }; }
