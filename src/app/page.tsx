import Link from "next/link";
import { ArrowRight, Compass, Users, Sparkles, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CoursesTeaser from "@/components/CoursesTeaser";
import Footer from "@/components/Footer";
import { MailtoNewsletter } from "@/components/MailtoSubscribe";

const FEATURED_RESOURCES = [
  {
    badge: "Biology · Concept explainer",
    title: "Understanding cellular respiration",
    topic: "Topic C1.2 · Interactive slide deck",
    description:
      "Walk through glycolysis, the link reaction, Krebs cycle, and oxidative phosphorylation with visual pathways and structured review.",
    href: "/slides/bio-c1-2.html",
    secondaryHref: "/courses/biology",
    secondaryLabel: "Browse all 40 Biology decks",
  },
  {
    badge: "ESS · Real-world application",
    title: "Climate change: Causes & impacts",
    topic: "Topic 6.2 · Interactive slide deck",
    description:
      "Explore greenhouse mechanisms, feedback loops, ecosystem impacts, and global evidence connecting atmospheric science to real environmental challenges.",
    href: "/slides/ess-6-2.html",
    secondaryHref: "/courses/ess",
    secondaryLabel: "Browse all 30 ESS decks",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 w-full">
        {/* Hero with dual-audience pathways & 3 pillars */}
        <Hero />

        {/* Equal Biology & ESS subject libraries */}
        <CoursesTeaser />

        {/* Featured this week */}
        <section
          className="py-20 border-t"
          style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#A84A35" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Featured This Week
              </span>
              <h2
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-tight"
                style={{ color: "#2C1810" }}
              >
                Start with a popular lesson
              </h2>
              <p className="mt-3 text-base leading-relaxed" style={{ color: "#7A5C52" }}>
                One Biology deck and one ESS deck selected from our live slide libraries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FEATURED_RESOURCES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border p-8 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-[#C1604A]"
                  style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
                >
                  <div>
                    <span
                      className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full mb-4"
                      style={{ background: "#FAEAE4", color: "#A84A35" }}
                    >
                      {item.badge}
                    </span>
                    <h3 className="text-xl font-bold" style={{ color: "#2C1810" }}>
                      {item.title}
                    </h3>
                    <p
                      className="text-xs font-semibold uppercase tracking-wide mt-1"
                      style={{ color: "#8A6A5E" }}
                    >
                      {item.topic}
                    </p>
                    <p
                      className="text-sm mt-3 leading-relaxed"
                      style={{ color: "#7A5C52", lineHeight: "1.7" }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-6 border-t"
                    style={{ borderColor: "#E8D5C8" }}
                  >
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      style={{ background: "#C1604A" }}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Open Slide Deck
                    </a>
                    <Link
                      href={item.secondaryHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold hover:gap-2 transition-all"
                      style={{ color: "#7A5C52" }}
                    >
                      {item.secondaryLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Research Studio & Teacher Resource */}
        <section
          className="py-20 border-t"
          style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Featured IA / EE Resource */}
              <div
                className="rounded-3xl border p-8 sm:p-10 flex flex-col justify-between"
                style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "#FAEAE4" }}
                  >
                    <Compass className="w-5 h-5" style={{ color: "#A84A35" }} />
                  </div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: "#A84A35" }}
                  >
                    Featured IA / EE Resource
                  </span>
                  <h2 className="mt-2 text-2xl font-bold" style={{ color: "#2C1810" }}>
                    Research Studio
                  </h2>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "#7A5C52", lineHeight: "1.7" }}
                  >
                    Structured guidance across both Biology and ESS for research questions, experimental design, data analysis, scientific writing, and evaluation — starting with our live ESS IA criteria breakdown and sample research questions.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/research-studio"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: "#C1604A" }}
                  >
                    Visit Research Studio <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/courses/ess#ia-guide"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                    style={{ borderColor: "#E8D5C8", background: "#FFFFFF", color: "#2C1810" }}
                  >
                    ESS IA Criteria Guide
                  </Link>
                </div>
              </div>

              {/* Teacher Resource of the Month */}
              <div
                className="rounded-3xl border p-8 sm:p-10 flex flex-col justify-between"
                style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "#FAEAE4" }}
                  >
                    <Users className="w-5 h-5" style={{ color: "#A84A35" }} />
                  </div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: "#A84A35" }}
                  >
                    Teacher Resource of the Month
                  </span>
                  <h2 className="mt-2 text-2xl font-bold" style={{ color: "#2C1810" }}>
                    One Concept, Two Perspectives
                  </h2>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "#7A5C52", lineHeight: "1.7" }}
                  >
                    Connect Biology and ESS in your classroom by teaching shared ideas — biodiversity, the carbon cycle, population growth, and water — side by side using paired live slide decks.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/teachers"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: "#C1604A" }}
                  >
                    Explore Teacher Toolkit <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/science-journal"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                    style={{ borderColor: "#E8D5C8", background: "#FFFFFF", color: "#2C1810" }}
                  >
                    Science Journal
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Short teaching philosophy intro */}
        <section
          className="py-20 border-t"
          style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}
        >
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#A84A35" }}
            >
              About the Hub
            </span>
            <h2
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ color: "#2C1810" }}
            >
              Practical resources. Curious minds. Better science education.
            </h2>
            <p
              className="mt-5 text-base sm:text-lg leading-relaxed"
              style={{ color: "#7A5C52", lineHeight: "1.75" }}
            >
              Curated by Monika Mehta — bringing together 9+ years of IBDP Biology and ESS instruction, university lecturing, and laboratory research into one open-access destination built for both students and fellow educators.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ borderColor: "#E8D5C8", background: "#FFFFFF", color: "#2C1810" }}
              >
                About Monika &amp; Teaching Philosophy <ArrowRight className="w-4 h-4" style={{ color: "#A84A35" }} />
              </Link>
              <Link
                href="/premium"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ borderColor: "#E8D5C8", background: "transparent", color: "#7A5C52" }}
              >
                Free vs. Planned Premium
              </Link>
            </div>
          </div>
        </section>

        {/* Newsletter & community */}
        <section
          className="py-20 border-t"
          style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
        >
          <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-6">
            <MailtoNewsletter />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-2">
              <p className="text-sm" style={{ color: "#7A5C52" }}>
                Have a resource suggestion, question, or educator collaboration idea?
              </p>
              <Link
                href="/about#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap hover:gap-2 transition-all"
                style={{ color: "#A84A35" }}
              >
                Contact &amp; collaborate <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
