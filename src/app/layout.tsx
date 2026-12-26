import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import WebAnalytics from "@/components/WebAnalytics";
import { SITE_URL } from "@/lib/site";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const TITLE = "Monika Mehta | IB Science Learning Hub";
const DESCRIPTION =
  "Understand. Investigate. Connect. A free educational resource hub for IBDP Biology and Environmental Systems & Societies (ESS) students and educators.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Monika Mehta",
    "IB Science Learning Hub",
    "IBDP Biology",
    "IBDP ESS",
    "Science Education",
    "IB Resources",
    "IA and EE Research",
  ],
  authors: [{ name: "Monika Mehta" }],
  applicationName: "IB Science Learning Hub",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: TITLE,
    description:
      "Free IBDP Biology and ESS interactive slide decks, IA & EE research guidance, and teaching resources for students and educators.",
    type: "website",
    siteName: "IB Science Learning Hub",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#C1604A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>{children}</Providers>
        <WebAnalytics />
      </body>
    </html>
  );
}
