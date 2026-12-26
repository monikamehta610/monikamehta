import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Monika Mehta | IB Science Learning Hub",
  description:
    "Understand. Investigate. Connect. A free educational resource hub for IBDP Biology and Environmental Systems & Societies (ESS) students and educators.",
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
  openGraph: {
    title: "Monika Mehta | IB Science Learning Hub",
    description:
      "Free IBDP Biology and ESS interactive slide decks, IA & EE research guidance, and teaching resources for students and educators.",
    type: "website",
  },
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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
