import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MailtoButton } from "@/components/MailtoSubscribe";

export const metadata: Metadata = {
  title: "Premium | Monika Mehta — IB Science Learning Hub",
  description:
    "Our open-access commitment: core IBDP Biology and ESS resources remain free, with optional premium workbooks and bundles in development for the future.",
};

const FREE_ITEMS = [
  "Biology and ESS concept explanations & 70 live slide decks",
  "Foundational IA & EE research guidance",
  "Selected revision notes and diagrams",
  "Basic exam technique & introductory data analysis",
  "ESS case studies & Science Journal articles",
  "Selected teacher worksheets & learning activities",
];

const PREMIUM_PLANNED = [
  "Comprehensive Biology & ESS revision workbooks",
  "Curated practice question packs",
  "Extended case study collections",
  "Complete teaching presentation bundles",
  "Editable lesson planning packages",
  "Advanced research and statistical analysis workbooks",
];

const FUTURE_SUPPORT = [
  "Small-group revision sessions",
  "Research skills workshops",
  "Teacher professional development sessions",
];

export default function PremiumPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="py-16 sm:py-20" style={{ background: "#FDF8F3" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
              Open-Access Core · Future Offerings
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight"
              style={{ color: "#2C1810" }}
            >
              Free first. Optional depth when you need it.
            </h1>
            <p className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: "#7A5C52" }}>
              Essential Biology, ESS, and scientific research learning materials will remain freely accessible. Optional premium resources are in development as a future convenience layer — nothing is for sale yet.
            </p>
          </div>
        </section>

        {/* Three Tiers */}
        <section className="py-20 border-t" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Free */}
              <div
                className="rounded-3xl border-2 p-8 flex flex-col justify-between"
                style={{ background: "#FDF8F3", borderColor: "#C1604A" }}
              >
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mb-4"
                    style={{ background: "#FAEAE4", color: "#A84A35" }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Free · Available Now
                  </span>
                  <h2 className="text-2xl font-bold" style={{ color: "#2C1810" }}>
                    Free Learning Hub
                  </h2>
                  <p className="text-sm mt-2" style={{ color: "#7A5C52" }}>
                    Core offering available to every student and educator worldwide.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm" style={{ color: "#2C1810" }}>
                    {FREE_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/students"
                  className="mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: "#C1604A" }}
                >
                  Explore Free Hub <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Premium Planned */}
              <div
                className="rounded-3xl border p-8 flex flex-col justify-between"
                style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
              >
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mb-4"
                    style={{ background: "#F5EDE3", color: "#7A5C52" }}
                  >
                    <Clock className="w-3.5 h-3.5" /> Optional · In development
                  </span>
                  <h2 className="text-2xl font-bold" style={{ color: "#2C1810" }}>
                    Premium Resource Library
                  </h2>
                  <p className="text-sm mt-2" style={{ color: "#7A5C52" }}>
                    Paid extensions in development for structured depth and time-saving packaging.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm" style={{ color: "#7A5C52" }}>
                    {PREMIUM_PLANNED.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: "#C1604A" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <MailtoButton
                    subject="Premium Resource Library — Interest & Updates"
                    body={"Hi Monika,\n\nPlease notify me when optional premium workbooks or teacher bundles launch.\n\nRole (Student / Teacher):\nSubject (Biology / ESS / Both):\n"}
                    label="Notify me at launch"
                    variant="secondary"
                  />
                </div>
              </div>

              {/* Future Support */}
              <div
                className="rounded-3xl border p-8 flex flex-col justify-between"
                style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
              >
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mb-4"
                    style={{ background: "#F5EDE3", color: "#7A5C52" }}
                  >
                    <Clock className="w-3.5 h-3.5" /> Potential Future Offering
                  </span>
                  <h2 className="text-2xl font-bold" style={{ color: "#2C1810" }}>
                    Group Learning &amp; Workshops
                  </h2>
                  <p className="text-sm mt-2" style={{ color: "#7A5C52" }}>
                    Live collaborative sessions being explored based on community feedback.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm" style={{ color: "#7A5C52" }}>
                    {FUTURE_SUPPORT.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: "#C1604A" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <MailtoButton
                    subject="IB Science Hub — Workshop Interest"
                    body={"Hi Monika,\n\nI would be interested in future workshops or training sessions on:\n"}
                    label="Share interest"
                    variant="secondary"
                  />
                </div>
              </div>
            </div>

            {/* Commitment note */}
            <div
              className="mt-10 rounded-2xl border p-6 flex items-start gap-4"
              style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
            >
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
              <div className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                <strong style={{ color: "#2C1810" }}>What stays free forever:</strong> Essential concept explanations, foundational research guidance, basic exam technique, introductory data analysis, and core environmental science knowledge. All future premium items will be original materials or properly licensed — never copyrighted IB examination materials.
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
