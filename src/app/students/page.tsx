import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ResourceFeedback } from "@/components/MailtoSubscribe";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = {
  title: "For Students | Monika Mehta — IB Science Learning Hub",
  description:
    "Free IBDP Biology and ESS learning resources, interactive slide decks, revision planning, and upcoming case studies and command-term guides.",
};

const BIO_TEN_MINUTES = [
  { title: "Cell membrane transport", href: "/slides/bio-b2-1.html", topic: "Topic B2.1" },
  { title: "Enzyme activity", href: "/slides/bio-c1-1.html", topic: "Topic C1.1" },
  { title: "DNA replication", href: "/slides/bio-d1-1.html", topic: "Topic D1.1" },
  { title: "Gene expression", href: "/slides/bio-d2-2.html", topic: "Topic D2.2" },
  { title: "Photosynthesis", href: "/slides/bio-c1-3.html", topic: "Topic C1.3" },
  { title: "Cellular respiration", href: "/slides/bio-c1-2.html", topic: "Topic C1.2" },
  { title: "Inheritance & genetic variation", href: "/slides/bio-d3-2.html", topic: "Topic D3.2" },
  { title: "Natural selection", href: "/slides/bio-d4-1.html", topic: "Topic D4.1" },
  { title: "Homeostasis", href: "/slides/bio-d3-3.html", topic: "Topic D3.3" },
];

const ESS_CASE_STUDIES = [
  { title: "Amazon deforestation", focus: "Biodiversity and land use" },
  { title: "Great Barrier Reef", focus: "Coral bleaching and ecosystem resilience" },
  { title: "Aral Sea", focus: "Water management" },
  { title: "Singapore", focus: "Urban sustainability" },
  { title: "Plastic pollution", focus: "Resource management and environmental impacts" },
  { title: "Renewable energy transition", focus: "Energy choices and sustainability" },
];

const REVISION_TOOLS = [
  { title: "Topic checklists", status: "In development" },
  { title: "Flashcards", status: "In development" },
  { title: "Self-assessment quizzes", status: "In development" },
  { title: "IB Command Terms in Practice", status: "In development" },
  { title: "Data-based questions", status: "In development" },
  { title: "Annotated model responses", status: "In development" },
  { title: "Study planning templates", status: "In development" },
];

const COMMAND_TERMS = ["State", "Outline", "Describe", "Explain", "Compare and contrast", "Discuss", "Evaluate"];

export default function StudentsPage() {
  const bioCount = COURSES.find((c) => c.slug === "biology")?.slides.filter((s) => s.status !== "coming-soon").length ?? 0;
  const essCount = COURSES.find((c) => c.slug === "ess")?.slides.filter((s) => s.status !== "coming-soon").length ?? 0;

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Page Header */}
        <section className="py-16 sm:py-20" style={{ background: "#FDF8F3" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#A84A35" }}
            >
              For Students
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight"
              style={{ color: "#2C1810" }}
            >
              Understand difficult concepts and prepare with confidence.
            </h1>
            <p
              className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed"
              style={{ color: "#7A5C52" }}
            >
              Your central learning destination for IBDP Biology and ESS — starting with {bioCount + essCount} live interactive slide decks and growing into case studies, quizzes, and command-term guides.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses/biology"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#C1604A" }}
              >
                🧬 IBDP Biology ({bioCount} Live)
              </Link>
              <Link
                href="/courses/ess"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ background: "#FFFFFF", borderColor: "#E8D5C8", color: "#2C1810" }}
              >
                🌍 IBDP ESS ({essCount} Live)
              </Link>
              <Link
                href="/research-studio"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ background: "transparent", borderColor: "#E8D5C8", color: "#7A5C52" }}
              >
                IA &amp; EE Research Studio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* IBDP Biology Section */}
        <section className="py-20 border-t" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#FAEAE4", color: "#A84A35" }}>
                  <CheckCircle2 className="w-3.5 h-3.5" /> {bioCount} Interactive Slide Decks Live
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                  🧬 IBDP Biology
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: "#7A5C52" }}>
                  Organised by the new IBDP Biology syllabus structure (Themes A–D, SL &amp; HL). Each topic deck supports visual learning, structured explanation, and syllabus alignment.
                </p>
              </div>
              <Link
                href="/courses/biology"
                className="inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2 transition-all whitespace-nowrap"
                style={{ color: "#A84A35" }}
              >
                Open Biology Deck Library <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Signature feature: Biology in 10 Minutes */}
            <div className="rounded-3xl border p-8" style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                    Signature Feature · Short guides in development
                  </span>
                  <h3 className="text-xl font-bold mt-1" style={{ color: "#2C1810" }}>
                    Biology in 10 Minutes
                  </h3>
                  <p className="text-sm mt-1" style={{ color: "#7A5C52" }}>
                    Concise explainers of challenging topics are in development. Meanwhile, jump directly into each live slide deck below:
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {BIO_TEN_MINUTES.map((item) => (
                  <a
                    key={item.topic}
                    href={item.href}
                    className="group flex items-center justify-between p-4 rounded-xl border transition-all hover:border-[#C1604A]"
                    style={{ background: "#FFFFFF", borderColor: "#E8D5C8", textDecoration: "none" }}
                  >
                    <div>
                      <div className="text-xs font-semibold" style={{ color: "#A84A35" }}>
                        {item.topic} · Live Slides
                      </div>
                      <div className="text-sm font-semibold mt-0.5" style={{ color: "#2C1810" }}>
                        {item.title}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: "#8A6A5E" }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* IBDP ESS Section */}
        <section className="py-20 border-t" style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#FAEAE4", color: "#A84A35" }}>
                  <CheckCircle2 className="w-3.5 h-3.5" /> {essCount} Interactive Slide Decks Live
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                  🌍 IBDP ESS
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: "#7A5C52" }}>
                  Connect systems thinking to real environmental issues across Units 1–8 plus Higher Level Law, Economics, and Ethics (first assessment 2026).
                </p>
              </div>
              <Link
                href="/courses/ess"
                className="inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2 transition-all whitespace-nowrap"
                style={{ color: "#A84A35" }}
              >
                Open ESS Deck Library <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 4 Resource Types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Understand", desc: "Topic explanations, systems diagrams, and terminology.", status: "Live in slides" },
                { label: "Explore", desc: "Real-world case studies and environmental news.", status: "In development" },
                { label: "Analyse", desc: "Graphs, data interpretation, and systems thinking.", status: "In development" },
                { label: "Apply", desc: "Original exam-style questions and model responses.", status: "Live in portal" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-5 flex flex-col justify-between"
                  style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold" style={{ color: "#2C1810" }}>{item.label}</h3>
                      <Layers className="w-4 h-4" style={{ color: "#A84A35" }} />
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#7A5C52" }}>{item.desc}</p>
                  </div>
                  <span className="mt-4 inline-block text-[10.5px] font-semibold uppercase tracking-wide" style={{ color: item.status === "In development" ? "#A8887E" : "#C1604A" }}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Signature feature: ESS Case Study of the Month */}
            <div className="rounded-3xl border p-8" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                    Signature Feature · In development
                  </span>
                  <h3 className="text-xl font-bold mt-1" style={{ color: "#2C1810" }}>
                    ESS Case Study of the Month
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#F5EDE3", color: "#7A5C52" }}>
                  <Clock className="w-3.5 h-3.5" /> Series in development
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ESS_CASE_STUDIES.map((cs) => (
                  <div
                    key={cs.title}
                    className="rounded-2xl border p-5"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                  >
                    <h4 className="text-sm font-bold" style={{ color: "#2C1810" }}>{cs.title}</h4>
                    <p className="text-xs mt-1" style={{ color: "#7A5C52" }}>{cs.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Student Revision Centre */}
        <section className="py-20 border-t" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                Assessment Preparation
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                Student Revision Centre
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: "#7A5C52" }}>
                Dedicated revision tools are being developed alongside our live slide decks and ESS portal mark-scheme sets.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {REVISION_TOOLS.map((tool) => (
                  <div
                    key={tool.title}
                    className="rounded-2xl border p-5 flex items-center justify-between"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 shrink-0" style={{ color: "#A84A35" }} />
                      <span className="text-sm font-semibold" style={{ color: "#2C1810" }}>
                        {tool.title}
                      </span>
                    </div>
                    <span
                      className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ background: "#FFFFFF", color: "#8A6A5E", border: "1px solid #E8D5C8" }}
                    >
                      {tool.status}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="lg:col-span-5 rounded-3xl border p-7 flex flex-col justify-between"
                style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                    In development
                  </span>
                  <h3 className="text-xl font-bold mt-1" style={{ color: "#2C1810" }}>
                    IB Command Terms in Practice
                  </h3>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: "#7A5C52" }}>
                    Side-by-side examples showing how expected depth and structure change across key IB command terms:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {COMMAND_TERMS.map((term) => (
                      <span
                        key={term}
                        className="px-3 py-1 rounded-full text-xs font-medium border"
                        style={{ background: "#FFFFFF", borderColor: "#E8D5C8", color: "#2C1810" }}
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/courses/ess"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: "#A84A35" }}
                >
                  Practice inside ESS Course Portal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <ResourceFeedback pageLabel="For Students Hub" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
