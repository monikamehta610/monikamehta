import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeacherToolkitBrowser from "@/components/TeacherToolkitBrowser";
import { ResourceFeedback } from "@/components/MailtoSubscribe";

export const metadata: Metadata = {
  title: "For Teachers | Monika Mehta — IB Science Learning Hub",
  description:
    "The IB Educator Toolkit — topic-wise lesson outlines, learning objectives, classroom starters, inquiry ideas, practical investigations, official Bio 2025 & ESS 2026 assessment resources, and professional reflections.",
};

const TWO_PERSPECTIVES = [
  {
    concept: "Biodiversity",
    bioLabel: "Genetic, species and ecosystem diversity",
    bioHref: "/slides/bio-a4-2.html",
    bioTopic: "Bio A4.2",
    essLabel: "Conservation and ecosystem resilience",
    essHref: "/slides/ess-3-3.html",
    essTopic: "ESS 3.3",
  },
  {
    concept: "Carbon cycle",
    bioLabel: "Photosynthesis, respiration and energy flow",
    bioHref: "/slides/bio-c4-2.html",
    bioTopic: "Bio C4.2",
    essLabel: "Carbon flows, emissions and climate change",
    essHref: "/slides/ess-2-3.html",
    essTopic: "ESS 2.3",
  },
  {
    concept: "Population growth",
    bioLabel: "Population ecology",
    bioHref: "/slides/bio-c4-1.html",
    bioTopic: "Bio C4.1",
    essLabel: "Human population and resource use",
    essHref: "/slides/ess-8-1.html",
    essTopic: "ESS 8.1",
  },
  {
    concept: "Water",
    bioLabel: "Cellular processes and physiology",
    bioHref: "/slides/bio-a1-1.html",
    bioTopic: "Bio A1.1",
    essLabel: "Water resources and management",
    essHref: "/slides/ess-4-1.html",
    essTopic: "ESS 4.1",
  },
];

export default function TeachersPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="py-14 sm:py-18" style={{ background: "#FDF8F3" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
              For Teachers · The IB Educator Toolkit
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight"
              style={{ color: "#2C1810" }}
            >
              Quality teaching resources and fresh classroom perspectives.
            </h1>
            <p className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: "#7A5C52" }}>
              Aligned to the latest <strong>IBDP Biology (First assessment 2025)</strong> and <strong>IBDP ESS (First assessment 2026)</strong>{" "}guides — complete with topic-wise lesson outlines, starters, inquiry ideas, practicals, official IA &amp; exam structures, and educator reflections.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/courses/biology"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#C1604A" }}
              >
                Biology Slide Decks (40)
              </Link>
              <Link
                href="/courses/ess"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ background: "#FFFFFF", borderColor: "#E8D5C8", color: "#2C1810" }}
              >
                ESS Slide Decks (30)
              </Link>
              <Link
                href="/about#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ background: "transparent", borderColor: "#E8D5C8", color: "#7A5C52" }}
              >
                Collaborate &amp; exchange ideas <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Educator Categories Browser */}
        <TeacherToolkitBrowser />

        {/* Signature Feature: One Concept, Two Perspectives */}
        <section className="py-20 border-t" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                Signature Feature
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                One Concept, Two Perspectives
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: "#7A5C52" }}>
                See how a single scientific idea can be taught from both Biology and ESS lenses — linked directly to our paired live slide decks.
              </p>
            </div>

            <div className="overflow-x-auto rounded-3xl border" style={{ borderColor: "#E8D5C8", background: "#FDF8F3" }}>
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b" style={{ borderColor: "#E8D5C8", background: "#F5EDE3" }}>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-widest" style={{ color: "#2C1810" }}>
                      Scientific concept
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-widest" style={{ color: "#2C1810" }}>
                      🧬 Biology perspective
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-widest" style={{ color: "#2C1810" }}>
                      🌍 ESS perspective
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {TWO_PERSPECTIVES.map((row, idx) => (
                    <tr
                      key={row.concept}
                      className={idx < TWO_PERSPECTIVES.length - 1 ? "border-b" : ""}
                      style={{ borderColor: "#E8D5C8", background: "#FFFFFF" }}
                    >
                      <td className="py-5 px-6 text-sm font-bold align-top" style={{ color: "#2C1810" }}>
                        {row.concept}
                      </td>
                      <td className="py-5 px-6 align-top">
                        <div className="text-sm" style={{ color: "#7A5C52" }}>{row.bioLabel}</div>
                        <a
                          href={row.bioHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                          style={{ color: "#A84A35" }}
                        >
                          Open {row.bioTopic} slides <ArrowRight className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="py-5 px-6 align-top">
                        <div className="text-sm" style={{ color: "#7A5C52" }}>{row.essLabel}</div>
                        <a
                          href={row.essHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                          style={{ color: "#A84A35" }}
                        >
                          Open {row.essTopic} slides <ArrowRight className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ResourceFeedback pageLabel="For Teachers Toolkit" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
