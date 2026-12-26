"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FlaskConical,
  Lightbulb,
  Presentation,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { BIOLOGY_LESSON_PLANS, type TopicLessonPlan } from "@/data/educator-biology";
import { ESS_LESSON_PLANS } from "@/data/educator-ess";
import {
  BIOLOGY_PRACTICALS,
  ESS_PRACTICALS,
  SUBJECT_SKILLS_OVERVIEW,
  FORMATIVE_ACTIVITIES,
  MISCONCEPTION_DIAGNOSTICS,
  COMMAND_TERMS_BY_SUBJECT,
  MARKING_GUIDANCE_BY_SUBJECT,
  PROFESSIONAL_REFLECTIONS,
} from "@/data/educator-toolkit";
import { SUBJECT_ASSESSMENT_SPECS, SHARED_IA_RULES } from "@/data/ia-guides";

type TabId = "lesson-planning" | "classroom-resources" | "practicals" | "assessments" | "reflections";

const TABS: { id: TabId; label: string; icon: typeof BookMarked; count: string }[] = [
  { id: "lesson-planning", label: "1. Lesson Planning", icon: BookMarked, count: "40 Bio · 30 ESS" },
  { id: "classroom-resources", label: "2. Classroom Resources", icon: Presentation, count: "40 Bio · 30 ESS" },
  { id: "practicals", label: "3. Practical Investigations", icon: FlaskConical, count: "9 Bio · 7 ESS" },
  { id: "assessments", label: "4. Assessment Resources", icon: ClipboardList, count: "Bio 2025 · ESS 2026" },
  { id: "reflections", label: "5. Professional Reflections", icon: Lightbulb, count: "4 Bio · 4 ESS" },
];

export default function TeacherToolkitBrowser() {
  const [activeTab, setActiveTab] = useState<TabId>("lesson-planning");
  // Single clean subject toggle keeps Biology and ESS strictly separated across every category!
  const [subject, setSubject] = useState<"biology" | "ess">("biology");

  const [lpLevel, setLpLevel] = useState<"all" | "SL & HL" | "HL Only">("all");
  const [lpGroup, setLpGroup] = useState<string>("all");
  const [lpQuery, setLpQuery] = useState("");
  const [expandedPlan, setExpandedPlan] = useState<string | null>("A1.1");

  const [pracType, setPracType] = useState<"All" | "Lab" | "Fieldwork" | "Database" | "Simulation" | "Survey">("All");
  const [expandedReflection, setExpandedReflection] = useState<string | null>("bio-challenging-concepts");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "") as TabId;
      if (TABS.some((t) => t.id === hash)) {
        setActiveTab(hash);
      }
    };
    const timer = window.setTimeout(syncHash, 0);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  const switchSubject = (next: "biology" | "ess") => {
    setSubject(next);
    setLpGroup("all");
    setPracType("All");
    setExpandedPlan(next === "biology" ? "A1.1" : "1.1");
    setExpandedReflection(
      next === "biology" ? "bio-challenging-concepts" : "ess-systems-feedback"
    );
  };

  const currentPlans: TopicLessonPlan[] =
    subject === "biology" ? BIOLOGY_LESSON_PLANS : ESS_LESSON_PLANS;

  const groupOptions = useMemo(() => {
    const set = new Set<string>();
    currentPlans.forEach((p) => set.add(p.group));
    return Array.from(set);
  }, [currentPlans]);

  const filteredPlans = useMemo(() => {
    return currentPlans.filter((p) => {
      if (lpLevel !== "all" && p.level !== lpLevel) return false;
      if (lpGroup !== "all" && p.group !== lpGroup) return false;
      if (lpQuery.trim()) {
        const q = lpQuery.toLowerCase();
        return (
          p.code.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.group.toLowerCase().includes(q) ||
          p.starter.toLowerCase().includes(q) ||
          p.inquiry.toLowerCase().includes(q) ||
          p.outline.some((o) => o.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [currentPlans, lpLevel, lpGroup, lpQuery]);

  const subjectPracticals = subject === "biology" ? BIOLOGY_PRACTICALS : ESS_PRACTICALS;
  const filteredPracticals = useMemo(() => {
    if (pracType === "All") return subjectPracticals;
    return subjectPracticals.filter((p) => p.type === pracType);
  }, [subjectPracticals, pracType]);

  const availablePracTypes = useMemo(() => {
    const set = new Set<string>(subjectPracticals.map((p) => p.type));
    return ["All", ...Array.from(set)] as Array<"All" | "Lab" | "Fieldwork" | "Database" | "Simulation" | "Survey">;
  }, [subjectPracticals]);

  const subjectDiagnostics = useMemo(
    () => MISCONCEPTION_DIAGNOSTICS.filter((m) => m.subject === subject),
    [subject]
  );

  const subjectReflections = useMemo(
    () => PROFESSIONAL_REFLECTIONS.filter((r) => r.subject === subject),
    [subject]
  );

  const subjectSkills = SUBJECT_SKILLS_OVERVIEW[subject];
  const activeSpec = SUBJECT_ASSESSMENT_SPECS[subject];
  const subjectCommandTerms = COMMAND_TERMS_BY_SUBJECT[subject];
  const subjectMarkingGuidance = MARKING_GUIDANCE_BY_SUBJECT[subject];
  const subjectLabel = subject === "biology" ? "Biology" : "ESS";

  const pillClass = (active: boolean) =>
    active
      ? "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer"
      : "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer hover:border-[#C1604A]";

  const pillStyle = (active: boolean) => ({
    background: active ? "#FAEAE4" : "#FFFFFF",
    borderColor: active ? "#C1604A" : "#E8D5C8",
    color: active ? "#C1604A" : "#7A5C52",
  });

  return (
    <section
      id="toolkit"
      className="py-16 border-t"
      style={{ background: "#F5EDE3", borderColor: "#E8D5C8" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-7">
        {/* Heading + Subject Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div className="max-w-2xl">
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#A84A35" }}
            >
              Educator Categories · Separated by Subject
            </span>
            <h2
              className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ color: "#2C1810" }}
            >
              Browse Educator Categories
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: "#7A5C52" }}>
              Choose <strong>IBDP Biology (2025)</strong> or <strong>IBDP ESS (2026)</strong> below — every tab displays content exclusively for the selected subject.
            </p>
          </div>

          {/* Primary Subject Switcher */}
          <div
            className="inline-flex p-1.5 rounded-2xl border self-start lg:self-auto"
            style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
            role="group"
            aria-label="Choose subject"
          >
            <button
              type="button"
              onClick={() => switchSubject("biology")}
              aria-pressed={subject === "biology"}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap"
              style={{
                background: subject === "biology" ? "#C1604A" : "transparent",
                color: subject === "biology" ? "#FFFFFF" : "#7A5C52",
              }}
            >
              🧬 IBDP Biology (2025)
            </button>
            <button
              type="button"
              onClick={() => switchSubject("ess")}
              aria-pressed={subject === "ess"}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap"
              style={{
                background: subject === "ess" ? "#C1604A" : "transparent",
                color: subject === "ess" ? "#FFFFFF" : "#7A5C52",
              }}
            >
              🌍 IBDP ESS (2026)
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Educator categories">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            const dynamicCount =
              id === "lesson-planning"
                ? `${currentPlans.length} ${subjectLabel}`
                : id === "classroom-resources"
                ? `${currentPlans.length} Decks`
                : id === "practicals"
                ? `${subjectPracticals.length} Guides`
                : id === "assessments"
                ? activeSpec.firstAssessment.replace("First assessment ", "")
                : `${subjectReflections.length} Essays`;
            return (
              <button
                key={id}
                id={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                style={{
                  background: active ? "#2C1810" : "#FFFFFF",
                  borderColor: active ? "#2C1810" : "#E8D5C8",
                  color: active ? "#FFFFFF" : "#2C1810",
                }}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
                <span
                  className="text-[10.5px] px-2 py-0.5 rounded-full font-semibold"
                  style={{
                    background: active ? "rgba(255,255,255,0.18)" : "#FAEAE4",
                    color: active ? "#FFFFFF" : "#C1604A",
                  }}
                >
                  {dynamicCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── TAB 1: LESSON PLANNING ──────────────────────────────── */}
        {activeTab === "lesson-planning" && (
          <div className="space-y-6">
            <div
              className="rounded-2xl border p-5 space-y-4"
              style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide mr-1" style={{ color: "#8A6A5E" }}>
                    {subjectLabel} Level:
                  </span>
                  {(["all", "SL & HL", "HL Only"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLpLevel(lvl)}
                      className={pillClass(lpLevel === lvl)}
                      style={pillStyle(lpLevel === lvl)}
                    >
                      {lvl === "all" ? "All levels" : lvl}
                    </button>
                  ))}
                  <select
                    value={lpGroup}
                    onChange={(e) => setLpGroup(e.target.value)}
                    aria-label="Filter by theme or unit"
                    className="px-3 py-1.5 rounded-full border text-xs font-medium outline-none focus:border-[#C1604A]"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8", color: "#2C1810" }}
                  >
                    <option value="all">
                      {subject === "biology" ? "All themes (A–D)" : "All units (1–8 + HL)"}
                    </option>
                    {groupOptions.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative w-full lg:w-72">
                  <Search
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: "#8A6A5E" }}
                  />
                  <input
                    type="text"
                    value={lpQuery}
                    onChange={(e) => setLpQuery(e.target.value)}
                    placeholder={`Search ${subjectLabel} topics...`}
                    aria-label={`Search ${subjectLabel} lesson plans`}
                    className="w-full pl-9 pr-4 py-2 rounded-xl border text-xs sm:text-sm outline-none focus:border-[#C1604A]"
                    style={{ background: "#FDF8F3", borderColor: "#E8D5C8", color: "#2C1810" }}
                  />
                </div>
              </div>
            </div>

            <div className="text-xs font-medium px-1" style={{ color: "#7A5C52" }}>
              Showing <strong>{filteredPlans.length}</strong> of {currentPlans.length}{" "}
              {activeSpec.name} ({activeSpec.firstAssessment}) lesson outlines. Click any topic to expand objectives, starter, inquiry idea, and closure.
            </div>

            <div className="space-y-3">
              {filteredPlans.map((plan) => {
                const isOpen = expandedPlan === plan.code;
                return (
                  <div
                    key={plan.code}
                    className="rounded-2xl border overflow-hidden transition-all"
                    style={{
                      background: "#FFFFFF",
                      borderColor: isOpen ? "#C1604A" : "#E8D5C8",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedPlan(isOpen ? null : plan.code)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FDF8F3] transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                            style={{ background: "#FAEAE4", color: "#A84A35" }}
                          >
                            {plan.code}
                          </span>
                          <span
                            className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full border"
                            style={{ background: "#FDF8F3", borderColor: "#E8D5C8", color: "#7A5C52" }}
                          >
                            {plan.level}
                          </span>
                          <span className="text-[11px] font-medium" style={{ color: "#8A6A5E" }}>
                            {plan.hours}
                          </span>
                        </div>
                        <div className="text-base font-bold" style={{ color: "#2C1810" }}>
                          {plan.title}
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: "#7A5C52" }}>
                          {plan.group}
                        </div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 shrink-0" style={{ color: "#A84A35" }} />
                      ) : (
                        <ChevronDown className="w-5 h-5 shrink-0" style={{ color: "#8A6A5E" }} />
                      )}
                    </button>

                    {isOpen && (
                      <div
                        className="px-6 pb-6 pt-4 border-t grid grid-cols-1 lg:grid-cols-2 gap-5"
                        style={{ borderColor: "#E8D5C8", background: "#FDF8F3" }}
                      >
                        <div className="rounded-xl border p-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                          <h4 className="text-xs font-bold uppercase tracking-widest mb-2.5" style={{ color: "#A84A35" }}>
                            Topic-wise Lesson Outline
                          </h4>
                          <ul className="space-y-1.5 text-sm" style={{ color: "#2C1810" }}>
                            {plan.outline.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: "#C1604A" }} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border p-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                          <h4 className="text-xs font-bold uppercase tracking-widest mb-2.5 flex items-center gap-1.5" style={{ color: "#A84A35" }}>
                            <Target className="w-3.5 h-3.5" /> Learning Objectives
                          </h4>
                          <ul className="space-y-1.5 text-sm" style={{ color: "#2C1810" }}>
                            {plan.objectives.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border p-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                          <h4 className="text-xs font-bold uppercase tracking-widest mb-1.5 flex items-center gap-1.5" style={{ color: "#A84A35" }}>
                            <Sparkles className="w-3.5 h-3.5" /> Classroom Starter Activity (5–10 min)
                          </h4>
                          <p className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                            {plan.starter}
                          </p>
                        </div>

                        <div className="rounded-xl border p-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                          <h4 className="text-xs font-bold uppercase tracking-widest mb-1.5 flex items-center gap-1.5" style={{ color: "#A84A35" }}>
                            <FlaskConical className="w-3.5 h-3.5" /> Inquiry-Based Learning Idea
                          </h4>
                          <p className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                            {plan.inquiry}
                          </p>
                        </div>

                        <div className="lg:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border p-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                          <div className="text-sm" style={{ color: "#2C1810" }}>
                            <strong style={{ color: "#A84A35" }}>Lesson Closure / Exit Check: </strong>
                            <span style={{ color: "#7A5C52" }}>{plan.closure}</span>
                          </div>
                          <a
                            href={plan.slideHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90 shrink-0"
                            style={{ background: "#C1604A" }}
                          >
                            Open {plan.code} Slides <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredPlans.length === 0 && (
                <div className="rounded-2xl border p-10 text-center text-sm" style={{ background: "#FFFFFF", borderColor: "#E8D5C8", color: "#7A5C52" }}>
                  No {subjectLabel} lesson plans match your filter.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 2: CLASSROOM RESOURCES ──────────────────────────── */}
        {activeTab === "classroom-resources" && (
          <div className="rounded-3xl border p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#FAEAE4", color: "#A84A35" }}>
                <CheckCircle2 className="w-3.5 h-3.5" /> {currentPlans.length} / {currentPlans.length} Live {subjectLabel} Decks
              </span>
              <h3 className="mt-4 text-2xl font-bold" style={{ color: "#2C1810" }}>
                {subject === "biology" ? "🧬 IBDP Biology Slide Decks (2025)" : "🌍 IBDP ESS Slide Decks (2026)"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                {subject === "biology"
                  ? "Complete visual slide lessons spanning Themes A–D (A1.1 through D4.3), SL & HL, aligned exclusively to the Biology guide (First assessment 2025)."
                  : "Interactive lessons covering Topic 1 Foundation, Topics 2–8, and HL lenses (Law, Economics, Ethics), aligned exclusively to the ESS guide (First assessment 2026)."}
              </p>
            </div>
            <Link
              href={`/courses/${subject}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white whitespace-nowrap hover:opacity-90 shrink-0"
              style={{ background: "#C1604A" }}
            >
              Open {subjectLabel} Portal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* ── TAB 3: PRACTICAL INVESTIGATIONS ─────────────────────── */}
        {activeTab === "practicals" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-3xl border p-7 space-y-3" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4" style={{ color: "#A84A35" }} />
                  <h3 className="text-lg font-bold" style={{ color: "#2C1810" }}>
                    {subjectLabel}{" "}Tools &amp; Experimental Hours
                  </h3>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wide pt-1" style={{ color: "#A84A35" }}>
                  {subjectSkills.hoursLabel}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "#7A5C52" }}>
                  {subjectSkills.hoursBreakdown}
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed list-disc pl-4 pt-2" style={{ color: "#7A5C52" }}>
                  {subjectSkills.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border p-7 space-y-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                <h3 className="text-lg font-bold" style={{ color: "#2C1810" }}>
                  {subjectLabel} Inquiry Process
                </h3>
                <ul className="space-y-2.5 text-xs leading-relaxed" style={{ color: "#7A5C52" }}>
                  {subjectSkills.inquiryStages.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t flex items-start gap-2 text-xs leading-relaxed" style={{ borderColor: "#E8D5C8", color: "#7A5C52" }}>
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
                  <span>
                    <strong style={{ color: "#2C1810" }}>Safety &amp; ethics:</strong> {subjectSkills.safetyNote}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide mr-1" style={{ color: "#8A6A5E" }}>
                {subjectLabel} investigation type:
              </span>
              {availablePracTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPracType(t)}
                  className={pillClass(pracType === t)}
                  style={pillStyle(pracType === t)}
                >
                  {t === "All" ? "All types" : t}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredPracticals.map((prac) => (
                <div
                  key={prac.id}
                  className="rounded-2xl border p-6 flex flex-col justify-between space-y-4"
                  style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ background: "#FAEAE4", color: "#A84A35" }}
                      >
                        {subjectLabel} · {prac.type}
                      </span>
                      <span
                        className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full border"
                        style={{ background: "#FDF8F3", borderColor: "#E8D5C8", color: "#7A5C52" }}
                      >
                        {prac.level}
                      </span>
                    </div>
                    <h4 className="text-base font-bold" style={{ color: "#2C1810" }}>{prac.title}</h4>
                    <p className="text-xs font-semibold mt-0.5" style={{ color: "#8A6A5E" }}>{prac.topics}</p>
                    <p className="text-sm mt-2.5 leading-relaxed" style={{ color: "#7A5C52" }}>{prac.summary}</p>
                  </div>

                  <div className="pt-3 border-t space-y-2 text-xs" style={{ borderColor: "#E8D5C8" }}>
                    <div className="flex flex-wrap gap-1.5">
                      {prac.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded-md border text-[10.5px] font-medium"
                          style={{ background: "#FDF8F3", borderColor: "#E8D5C8", color: "#7A5C52" }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <p style={{ color: "#2C1810" }}>
                      <strong>Inquiry focus:</strong> <span style={{ color: "#7A5C52" }}>{prac.inquiryFocus}</span>
                    </p>
                    <p style={{ color: "#2C1810" }}>
                      <strong>Safety &amp; ethics:</strong> <span style={{ color: "#7A5C52" }}>{prac.safetyEthics}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: ASSESSMENT RESOURCES ───────────────────────── */}
        {activeTab === "assessments" && (
          <div className="space-y-8">
            <div className="rounded-3xl border p-7 sm:p-8 space-y-6" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                  Verified Official Structure
                </span>
                <h3 className="text-2xl font-bold mt-1" style={{ color: "#2C1810" }}>
                  {activeSpec.name} — {activeSpec.firstAssessment}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {[
                  { label: "Standard Level (SL)", rows: activeSpec.externalSL, iaWt: activeSpec.iaWeightingSL },
                  { label: "Higher Level (HL)", rows: activeSpec.externalHL, iaWt: activeSpec.iaWeightingHL },
                ].map(({ label, rows, iaWt }) => (
                  <div key={label} className="rounded-2xl border overflow-hidden" style={{ borderColor: "#E8D5C8", background: "#FDF8F3" }}>
                    <div className="px-5 py-3 border-b text-xs font-bold uppercase tracking-widest" style={{ background: "#F5EDE3", borderColor: "#E8D5C8", color: "#2C1810" }}>
                      {label}
                    </div>
                    <div className="divide-y" style={{ borderColor: "#E8D5C8" }}>
                      {rows.map((r) => (
                        <div key={r.paper} className="p-4 text-xs space-y-1">
                          <div className="flex items-center justify-between font-bold" style={{ color: "#2C1810" }}>
                            <span>{r.paper}</span>
                            <span style={{ color: "#A84A35" }}>{r.weighting} · {r.duration} · {r.totalMarks}</span>
                          </div>
                          <p style={{ color: "#7A5C52" }}>{r.structure}</p>
                        </div>
                      ))}
                      <div className="p-4 text-xs space-y-1" style={{ background: "#FFFFFF" }}>
                        <div className="flex items-center justify-between font-bold" style={{ color: "#2C1810" }}>
                          <span>IA: {activeSpec.iaTitle}</span>
                          <span style={{ color: "#A84A35" }}>{iaWt} · {activeSpec.iaDuration} · {activeSpec.iaTotalMarks} marks</span>
                        </div>
                        <p style={{ color: "#7A5C52" }}>{activeSpec.iaWordLimit}. Internally assessed, externally moderated.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold" style={{ color: "#2C1810" }}>
                  {subjectLabel} Internal Assessment Criteria — {activeSpec.iaTotalMarks} Total Marks
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeSpec.criteria.map((c) => (
                    <div key={c.title} className="rounded-2xl border p-5" style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-sm font-bold" style={{ color: "#2C1810" }}>
                          {subject === "ess" ? `${c.code}: ${c.title}` : c.title}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0" style={{ background: "#FAEAE4", color: "#A84A35" }}>
                          {c.marks} marks
                        </span>
                      </div>
                      <p className="text-xs mb-2.5 font-medium" style={{ color: "#A84A35" }}>{c.focus}</p>
                      <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "#7A5C52" }}>
                        {c.checkpoints.map((cp) => (
                          <li key={cp}>• {cp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="text-xs leading-relaxed pt-2" style={{ color: "#7A5C52" }}>
                  <strong style={{ color: "#2C1810" }}>Required report header:</strong> {activeSpec.headerDetails.join(" · ")}. <br />
                  <strong style={{ color: "#2C1810" }}>Rules:</strong> {SHARED_IA_RULES.join(" ")}
                </div>
              </div>
            </div>

            {/* Subject-specific Formative Activities */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold" style={{ color: "#2C1810" }}>
                {subjectLabel} Formative Assessment Activities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {FORMATIVE_ACTIVITIES.map((act) => (
                  <div key={act.title} className="rounded-2xl border p-5" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wide" style={{ color: "#A84A35" }}>
                      {act.timing}
                    </span>
                    <h4 className="text-sm font-bold mt-1" style={{ color: "#2C1810" }}>{act.title}</h4>
                    <p className="text-xs mt-2 leading-relaxed" style={{ color: "#7A5C52" }}>
                      {subject === "biology" ? act.biologyDescription : act.essDescription}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Subject-only Misconception Diagnostics */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold" style={{ color: "#2C1810" }}>
                {subjectLabel} Misconception Diagnostics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjectDiagnostics.map((m) => (
                  <div key={m.topic} className="rounded-2xl border p-5 space-y-2" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                    <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full" style={{ background: "#FAEAE4", color: "#A84A35" }}>
                      {m.topic}
                    </span>
                    <p className="text-xs font-semibold" style={{ color: "#2C1810" }}>
                      Common trap: <span className="font-normal" style={{ color: "#7A5C52" }}>{m.misconception}</span>
                    </p>
                    <p className="text-xs" style={{ color: "#2C1810" }}>
                      <strong style={{ color: "#A84A35" }}>Guide-aligned fix:</strong> <span style={{ color: "#7A5C52" }}>{m.fix}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Subject-only Command Terms & Marking Guidance */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-3xl border p-7 space-y-5" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                <h3 className="text-xl font-bold" style={{ color: "#2C1810" }}>
                  {subjectLabel} Command Terms ({activeSpec.firstAssessment})
                </h3>
                {subjectCommandTerms.map((grp) => (
                  <div key={grp.ao} className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest" style={{ color: "#A84A35" }}>
                      {grp.ao}
                    </h4>
                    <div className="space-y-1.5">
                      {grp.terms.map((t) => (
                        <div key={t.term} className="text-xs leading-relaxed" style={{ color: "#7A5C52" }}>
                          <strong style={{ color: "#2C1810" }}>{t.term}:</strong> {t.desc}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 rounded-3xl border p-7 space-y-4" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                <h3 className="text-xl font-bold" style={{ color: "#2C1810" }}>
                  {subjectLabel} Marking Guidance
                </h3>
                {subjectMarkingGuidance.map((mg) => (
                  <div key={mg.title} className="rounded-xl border p-4" style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}>
                    <h4 className="text-sm font-bold" style={{ color: "#2C1810" }}>{mg.title}</h4>
                    <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "#7A5C52" }}>{mg.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 5: PROFESSIONAL REFLECTIONS ───────────────────── */}
        {activeTab === "reflections" && (
          <div className="space-y-4">
            <div className="text-xs font-medium px-1" style={{ color: "#7A5C52" }}>
              Showing <strong>{subjectReflections.length}</strong> {activeSpec.name} teaching reflections.
            </div>
            {subjectReflections.map((ref) => {
              const isOpen = expandedReflection === ref.id;
              return (
                <article
                  key={ref.id}
                  className="rounded-3xl border overflow-hidden transition-all"
                  style={{
                    background: "#FFFFFF",
                    borderColor: isOpen ? "#C1604A" : "#E8D5C8",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedReflection(isOpen ? null : ref.id)}
                    aria-expanded={isOpen}
                    className="w-full p-7 flex items-start justify-between gap-4 text-left cursor-pointer hover:bg-[#FDF8F3] transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className="text-[11px] font-semibold px-3 py-1 rounded-full"
                          style={{ background: "#FAEAE4", color: "#A84A35" }}
                        >
                          {ref.category}
                        </span>
                        <span className="text-xs font-medium" style={{ color: "#8A6A5E" }}>
                          {ref.readTime}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold" style={{ color: "#2C1810" }}>
                        {ref.title}
                      </h3>
                      <p className="text-sm mt-2 leading-relaxed" style={{ color: "#7A5C52" }}>
                        {ref.summary}
                      </p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 shrink-0 mt-1" style={{ color: "#A84A35" }} />
                    ) : (
                      <ChevronDown className="w-5 h-5 shrink-0 mt-1" style={{ color: "#8A6A5E" }} />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      className="px-7 pb-7 pt-5 border-t space-y-5"
                      style={{ borderColor: "#E8D5C8", background: "#FDF8F3" }}
                    >
                      <div className="space-y-3 text-sm leading-relaxed" style={{ color: "#2C1810" }}>
                        {ref.body.map((p, idx) => (
                          <p key={idx} style={{ lineHeight: "1.75" }}>{p}</p>
                        ))}
                      </div>
                      <div className="rounded-2xl border p-5" style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}>
                        <h4 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#A84A35" }}>
                          Classroom Takeaways
                        </h4>
                        <ul className="space-y-2 text-sm" style={{ color: "#7A5C52" }}>
                          {ref.classroomTakeaways.map((tip) => (
                            <li key={tip} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
