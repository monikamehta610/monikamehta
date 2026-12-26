import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COURSES } from "@/data/courses";

export default function CoursesTeaser() {
  const bioCourse = COURSES.find((c) => c.slug === "biology");
  const essCourse = COURSES.find((c) => c.slug === "ess");
  const bioCount = bioCourse ? bioCourse.slides.filter((s) => s.status !== "coming-soon").length : 0;
  const essCount = essCourse ? essCourse.slides.filter((s) => s.status !== "coming-soon").length : 0;

  const cards = [
    {
      icon: "🧬",
      label: "Biology",
      full: "IBDP Biology",
      tagline: "Concepts, diagrams and exam practice",
      desc: "Explore all four syllabus themes — Unity & Diversity, Form & Function, Interaction & Interdependence, and Continuity & Change — with interactive SL & HL slide decks.",
      href: "/courses/biology",
      count: bioCount,
      total: bioCourse ? bioCourse.slides.length : 40,
      badge: "SL & HL",
    },
    {
      icon: "🌍",
      label: "ESS",
      full: "IBDP ESS",
      tagline: "Environmental systems and real-world case studies",
      desc: "Complete interactive slide decks covering Foundations, Ecology, Biodiversity, Water, Soil & Food, Atmosphere, Resources, Human Systems, and HL Law, Economics & Ethics.",
      href: "/courses/ess",
      count: essCount,
      total: essCourse ? essCourse.slides.length : 30,
      badge: "SL & HL",
    },
  ];

  return (
    <section
      id="courses"
      className="py-20 border-t"
      style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section label + heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#C1604A" }}
            >
              Explore Your Subjects
            </span>
            <h2
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-tight"
              style={{ color: "#2C1810" }}
            >
              IBDP Biology &amp; ESS Resource Libraries
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "#7A5C52", lineHeight: "1.7" }}
            >
              70 live interactive slide decks aligned with the official IB Diploma curriculum — freely accessible to students and educators worldwide.
            </p>
          </div>
          <Link
            href="/students"
            className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap hover:gap-2 transition-all"
            style={{ color: "#C1604A" }}
          >
            Open Student Hub <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Two equal subject cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group block"
              style={{ textDecoration: "none" }}
            >
              <div
                className="rounded-3xl border p-8 h-full flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-[#C1604A]"
                style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="text-3xl">{card.icon}</span>
                    <span
                      className="text-[11px] font-semibold px-3 py-1 rounded-full"
                      style={{ background: "#FAEAE4", color: "#C1604A" }}
                    >
                      {card.count} / {card.total} Topics Live
                    </span>
                  </div>

                  <div>
                    <h3
                      className="font-bold text-xl leading-snug transition-colors group-hover:text-[#C1604A]"
                      style={{ color: "#2C1810" }}
                    >
                      {card.full}
                    </h3>
                    <p
                      className="text-sm font-semibold mt-1"
                      style={{ color: "#C1604A" }}
                    >
                      {card.tagline}
                    </p>
                    <p
                      className="text-sm mt-3 leading-relaxed"
                      style={{ color: "#7A5C52", lineHeight: "1.7" }}
                    >
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between pt-5 mt-6 border-t"
                  style={{ borderColor: "#E8D5C8" }}
                >
                  <span
                    className="flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: "#7A5C52" }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "#C1604A" }} />
                    {card.badge} · Free Access
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all"
                    style={{ color: "#C1604A" }}
                  >
                    Browse All Topics
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
