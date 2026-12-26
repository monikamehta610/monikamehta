import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Compass, BarChart3, ClipboardCheck, FileText, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IaEeGuide from "@/components/IaEeGuide";
import { ResourceFeedback } from "@/components/MailtoSubscribe";

export const metadata: Metadata = {
  title: "Research Studio | Monika Mehta — IB Science Learning Hub",
  description:
    "IA and EE scientific research guidance across IBDP Biology and ESS — research questions, experimental design, data analysis, scientific writing, and evaluation.",
};

const SUBSECTIONS = [
  { title: "Research question lab", desc: "Brainstorming and question refinement.", liveHref: "/courses/ess#ee-guide", liveLabel: "View sample ESS RQs" },
  { title: "Experimental design", desc: "Variables, controls, and methodology.", status: "In development" },
  { title: "Data analysis", desc: "Statistics, graphs, and interpretation.", status: "In development" },
  { title: "Scientific writing", desc: "Introduction, results, and discussion.", status: "In development" },
  { title: "Evaluation", desc: "Limitations, uncertainty, and improvements.", liveHref: "/courses/ess#ia-guide", liveLabel: "View IA criteria" },
  { title: "EE research", desc: "Literature research, argument, and academic integrity.", status: "In development" },
];

const TOOLS = [
  {
    icon: Compass,
    title: "Tool 1: Research Question Builder",
    desc: "An interactive guide helping students check their independent variable, dependent variable, measurement method, feasibility, and available data sources.",
    status: "In development",
  },
  {
    icon: BarChart3,
    title: "Tool 2: Data Analysis Learning Centre",
    desc: "Tutorials covering mean, median, standard deviation, standard error, uncertainty, correlation/regression, statistical tests, and graph selection — explaining when and why to use each.",
    status: "In development",
  },
  {
    icon: ClipboardCheck,
    title: "Tool 3: Scientific Evaluation Guide",
    desc: "Clear distinctions between limitations, sources of error, uncertainty, reliability, validity, and targeted methodological improvements.",
    status: "In development",
  },
  {
    icon: FileText,
    title: "Tool 4: Research Skills Library",
    desc: "Structured planning templates for research design, data collection, literature tracking, referencing, and lab notebook organisation.",
    status: "In development",
  },
];

export default function ResearchStudioPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="py-16 sm:py-20" style={{ background: "#FDF8F3" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
              Research Studio
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight"
              style={{ color: "#2C1810" }}
            >
              IA &amp; EE support across Biology and ESS.
            </h1>
            <p className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: "#7A5C52" }}>
              Practical scientific investigation guidance — from refining a focused research question to analysing data and critically evaluating your methodology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses/ess#ia-guide"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#C1604A" }}
              >
                Open Live ESS IA Criteria Guide <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/courses/ess#ee-guide"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A]"
                style={{ background: "#FFFFFF", borderColor: "#E8D5C8", color: "#2C1810" }}
              >
                View Sample Research Questions
              </Link>
            </div>
          </div>
        </section>

        {/* Reuse existing IA & EE overview bento grid */}
        <IaEeGuide />

        {/* 6 Subsections */}
        <section className="py-20 border-t" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                Structure
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                Research pathways
              </h2>
              <p className="mt-2 text-sm sm:text-base" style={{ color: "#7A5C52" }}>
                Core subsections being expanded into step-by-step guides and printable planners.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SUBSECTIONS.map((sub) => (
                <div
                  key={sub.title}
                  className="rounded-2xl border p-6 flex flex-col justify-between"
                  style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-base font-bold" style={{ color: "#2C1810" }}>{sub.title}</h3>
                      {sub.liveHref ? (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full shrink-0" style={{ background: "#FAEAE4", color: "#A84A35" }}>
                          <CheckCircle2 className="w-3 h-3" /> Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full shrink-0" style={{ background: "#FFFFFF", color: "#8A6A5E", border: "1px solid #E8D5C8" }}>
                          <Clock className="w-3 h-3" /> In development
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>{sub.desc}</p>
                  </div>
                  {sub.liveHref && (
                    <Link
                      href={sub.liveHref}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: "#A84A35" }}
                    >
                      {sub.liveLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Signature Tools */}
        <section className="py-20 border-t" style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                In Development
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight" style={{ color: "#2C1810" }}>
                Signature research tools
              </h2>
              <p className="mt-2 text-sm sm:text-base" style={{ color: "#7A5C52" }}>
                Practical interactive tools prioritised over long articles — marked clearly as in development until released.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TOOLS.map(({ icon: Icon, title, desc, status }) => (
                <div
                  key={title}
                  className="rounded-3xl border p-7 flex flex-col justify-between"
                  style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#FAEAE4" }}>
                        <Icon className="w-5 h-5" style={{ color: "#A84A35" }} />
                      </div>
                      <span
                        className="text-[11px] font-semibold px-3 py-1 rounded-full"
                        style={{ background: "#F5EDE3", color: "#7A5C52" }}
                      >
                        {status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold" style={{ color: "#2C1810" }}>{title}</h3>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: "#7A5C52" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Academic Integrity Callout */}
            <div
              className="rounded-2xl border p-6 flex items-start gap-4"
              style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
            >
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
              <div className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                <strong style={{ color: "#2C1810" }}>Academic integrity commitment:</strong> All Research Studio templates and guides are designed to support independent student investigation — never to supply completed assessed work. Always verify alignment with the current official IB assessment guide for your cohort.
              </div>
            </div>

            <ResourceFeedback pageLabel="Research Studio" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
