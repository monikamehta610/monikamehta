import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Users, ShieldCheck, BookOpen } from "lucide-react";
import { SUBJECT_ASSESSMENT_SPECS, SHARED_IA_RULES } from "@/data/ia-guides";

export default function IaEeGuide() {
  const bio = SUBJECT_ASSESSMENT_SPECS.biology;
  const ess = SUBJECT_ASSESSMENT_SPECS.ess;

  return (
    <section
      id="ia-ee"
      className="py-20 border-t"
      style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl">
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "#C1604A" }}
          >
            Official Latest Criteria &amp; Marks
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-tight"
            style={{ color: "#2C1810" }}
          >
            Internal Assessment: Biology (2025) &amp; ESS (2026)
          </h2>
          <p
            className="mt-3 text-base leading-relaxed"
            style={{ color: "#7A5C52", lineHeight: "1.7" }}
          >
            Verified directly against the latest IB subject guides — note that Biology and ESS have <strong>different</strong> criteria counts, mark totals, and SL weightings, while both share a 3,000-word maximum.
          </p>
        </div>

        {/* Side-by-side IA specs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[bio, ess].map((spec) => (
            <div
              key={spec.slug}
              className="rounded-3xl border p-8 flex flex-col justify-between"
              style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ background: "#FAEAE4", color: "#C1604A" }}
                  >
                    {spec.slug === "biology" ? "🧬" : "🌍"} {spec.firstAssessment}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: "#A8887E" }}>
                    {spec.iaDuration} · {spec.iaWordLimit}
                  </span>
                </div>

                <h3 className="text-2xl font-bold" style={{ color: "#2C1810" }}>
                  {spec.shortName} IA: {spec.iaTitle}
                </h3>

                {/* Quick stat strip */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div
                    className="rounded-2xl p-3.5 text-center border"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                  >
                    <div className="text-xl font-bold" style={{ color: "#C1604A" }}>
                      {spec.iaTotalMarks}
                    </div>
                    <div className="text-[11px] font-medium" style={{ color: "#7A5C52" }}>
                      Total Marks
                    </div>
                  </div>
                  <div
                    className="rounded-2xl p-3.5 text-center border"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                  >
                    <div className="text-xl font-bold" style={{ color: "#2C1810" }}>
                      {spec.iaWeightingSL}
                    </div>
                    <div className="text-[11px] font-medium" style={{ color: "#7A5C52" }}>
                      SL Weight
                    </div>
                  </div>
                  <div
                    className="rounded-2xl p-3.5 text-center border"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                  >
                    <div className="text-xl font-bold" style={{ color: "#2C1810" }}>
                      {spec.iaWeightingHL}
                    </div>
                    <div className="text-[11px] font-medium" style={{ color: "#7A5C52" }}>
                      HL Weight
                    </div>
                  </div>
                </div>

                {/* Criteria list */}
                <div className="mt-6 space-y-3">
                  {spec.criteria.map((c) => (
                    <div
                      key={c.title}
                      className="rounded-2xl border p-4"
                      style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4
                          className="text-sm font-bold flex items-center gap-2"
                          style={{ color: "#2C1810" }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: "#C1604A" }} />
                          {spec.slug === "ess" ? `${c.code}: ${c.title}` : c.title}
                        </h4>
                        <span
                          className="text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0"
                          style={{ background: "#FAEAE4", color: "#C1604A" }}
                        >
                          {c.marks} marks
                        </span>
                      </div>
                      <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "#7A5C52" }}>
                        {c.focus}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Report header details */}
                <div
                  className="mt-6 pt-5 border-t space-y-2 text-xs"
                  style={{ borderColor: "#E8D5C8", color: "#7A5C52" }}
                >
                  <div className="flex items-center gap-1.5 font-semibold" style={{ color: "#2C1810" }}>
                    <FileText className="w-3.5 h-3.5" style={{ color: "#C1604A" }} />
                    Required start-of-report details:
                  </div>
                  <p>{spec.headerDetails.join(" · ")}</p>
                  <div className="flex items-start gap-1.5 pt-1">
                    <Users className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "#C1604A" }} />
                    <span>{spec.collaborativeRule}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t flex items-center justify-between" style={{ borderColor: "#E8D5C8" }}>
                <span className="text-[11px]" style={{ color: "#A8887E" }}>
                  {spec.guideVersionNote}
                </span>
                <Link
                  href={`/courses/${spec.slug}#ia-guide`}
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:gap-1.5 transition-all shrink-0"
                  style={{ color: "#C1604A" }}
                >
                  Full {spec.shortName} IA guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Shared IA rules + Extended Essay summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div
            className="lg:col-span-7 rounded-3xl border p-7"
            style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5" style={{ color: "#C1604A" }} />
              <h3 className="text-lg font-bold" style={{ color: "#2C1810" }}>
                Key Assessment &amp; Integrity Rules (Both Guides)
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm" style={{ color: "#7A5C52" }}>
              {SHARED_IA_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#C1604A" }} />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="lg:col-span-5 rounded-3xl border p-7 flex flex-col justify-between"
            style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5" style={{ color: "#C1604A" }} />
                <h3 className="text-lg font-bold" style={{ color: "#2C1810" }}>
                  Extended Essay (EE)
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                Independent 4,000-word research essay in Biology, ESS (must integrate natural systems &amp; human societies), or interdisciplinary World Studies — supervised with three RPPF reflections. Cannot duplicate your IA topic or research question.
              </p>
            </div>
            <p className="mt-4 text-xs" style={{ color: "#A8887E" }}>
              Charts, diagrams, data tables, equations, citations, bibliography, and headers are excluded from the 3,000-word IA limit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
