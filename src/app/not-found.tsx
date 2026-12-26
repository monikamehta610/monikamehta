import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Exported as 404.html by `next build`, which Cloudflare Pages serves for unknown URLs.
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 w-full">
        <section className="py-24" style={{ background: "#FDF8F3" }}>
          <div className="max-w-2xl mx-auto px-6 text-center space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
              Page not found
            </span>
            <h1 className="text-4xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
              This page has moved or doesn&apos;t exist
            </h1>
            <p className="text-base leading-relaxed" style={{ color: "#7A5C52" }}>
              The link may be out of date. Try one of these instead.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/courses/biology" className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "#C1604A" }}>
                IBDP Biology decks
              </Link>
              <Link href="/courses/ess" className="px-5 py-2.5 rounded-xl text-sm font-semibold border" style={{ borderColor: "#E8D5C8", color: "#2C1810", background: "#FFFFFF" }}>
                IBDP ESS decks
              </Link>
              <Link href="/" className="px-5 py-2.5 rounded-xl text-sm font-semibold border" style={{ borderColor: "#E8D5C8", color: "#2C1810", background: "#FFFFFF" }}>
                Hub home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
