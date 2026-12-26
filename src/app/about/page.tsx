import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Monika | IB Science Learning Hub",
  description:
    "Background, teaching philosophy, experience, and collaboration contact for Monika Mehta — curator of the IB Science Learning Hub.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Intro Header */}
        <section className="py-16 sm:py-20" style={{ background: "#FDF8F3" }}>
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
              About Monika
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight"
              style={{ color: "#2C1810" }}
            >
              Making IB Science meaningful through visual learning, real-world inquiry, and collaboration.
            </h1>
            <p className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: "#7A5C52" }}>
              Experience, scientific background, and how to connect or collaborate with the IB Science Learning Hub.
            </p>
          </div>
        </section>

        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
