import type { Metadata } from "next";
import { Clock, Newspaper } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MailtoButton, MailtoNewsletter } from "@/components/MailtoSubscribe";

export const metadata: Metadata = {
  title: "The Science Journal | Monika Mehta — IB Science Learning Hub",
  description:
    "In-depth articles connecting IBDP Biology and ESS classroom learning with current scientific understanding and real-world environmental challenges.",
};

const CATEGORIES = [
  "Biology Explained",
  "ESS in the Real World",
  "Science and Society",
  "Research Skills",
  "Teaching Reflections",
  "IB Learning Strategies",
];

const PLANNED_ARTICLES = [
  {
    category: "ESS in the Real World",
    title: "Why are coral reefs so vulnerable to climate change?",
    summary: "Examining coral-algae symbiosis, thermal stress, acidification, and ecosystem resilience.",
  },
  {
    category: "Science and Society",
    title: "Can biodiversity loss affect human health?",
    summary: "Connecting ecosystem services, habitat fragmentation, and public health outcomes.",
  },
  {
    category: "ESS in the Real World",
    title: "How do scientists measure ecosystem resilience?",
    summary: "Indicators, tipping points, and distinguishing established evidence from uncertainty.",
  },
  {
    category: "Research Skills",
    title: "Why is statistical significance not the same as biological significance?",
    summary: "Helping IA and EE students interpret p-values, effect sizes, and real-world meaning.",
  },
  {
    category: "Research Skills",
    title: "How can students develop better scientific research questions?",
    summary: "Moving from broad topics to measurable, feasible, and scientifically interesting investigations.",
  },
  {
    category: "Teaching Reflections",
    title: "Teaching systems thinking through real-world environmental problems",
    summary: "Practical strategies for helping students map feedback loops, stakeholders, and trade-offs.",
  },
];

export default function ScienceJournalPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="py-16 sm:py-20" style={{ background: "#FDF8F3" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
              <Newspaper className="w-3.5 h-3.5" /> The Science Journal
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight"
              style={{ color: "#2C1810" }}
            >
              Connecting classroom science to real-world questions.
            </h1>
            <p className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: "#7A5C52" }}>
              Thoughtful, well-referenced articles published at a deliberate pace — aiming for depth, publication dates, reliable sources, and clear distinctions between established evidence and scientific uncertainty.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                  style={{ background: "#FFFFFF", borderColor: "#E8D5C8", color: "#2C1810" }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Planned Articles */}
        <section className="py-20 border-t" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                  Upcoming Editions
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                  Articles in development
                </h2>
                <p className="mt-2 text-sm sm:text-base" style={{ color: "#7A5C52" }}>
                  First issues are currently in preparation. Suggest a topic or pitch a teaching reflection below.
                </p>
              </div>
              <MailtoButton
                subject="Science Journal — Topic Suggestion or Pitch"
                body={"Hi Monika,\n\nI would like to suggest a topic / contribute an article for The Science Journal:\n\nTopic:\nCategory:\n"}
                label="Suggest a topic"
                variant="secondary"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PLANNED_ARTICLES.map((article) => (
                <article
                  key={article.title}
                  className="rounded-3xl border p-7 flex flex-col justify-between"
                  style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="text-[10.5px] font-semibold px-2.5 py-1 rounded-full"
                        style={{ background: "#FAEAE4", color: "#A84A35" }}
                      >
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold" style={{ color: "#8A6A5E" }}>
                        <Clock className="w-3 h-3" /> In development
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug" style={{ color: "#2C1810" }}>
                      {article.title}
                    </h3>
                    <p className="text-sm mt-2.5 leading-relaxed" style={{ color: "#7A5C52" }}>
                      {article.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 border-t" style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}>
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <MailtoNewsletter
              heading="Get notified when the first issue publishes"
              description="Join via email to receive new Science Journal articles, case studies, and resource updates."
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
