import type { MetadataRoute } from "next";

// Makes the hub installable as an app on phones and Chromebooks.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Monika Mehta · IB Science Learning Hub",
    short_name: "IB Science Hub",
    description:
      "Free IBDP Biology and ESS interactive slide decks, IA & EE guidance, and teacher resources.",
    start_url: "/",
    display: "standalone",
    background_color: "#FDF8F3",
    theme_color: "#C1604A",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
