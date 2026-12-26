import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Compass, Microscope, Globe2 } from "lucide-react";

const PILLARS = [
  {
    icon: BookOpen,
    title: "Understand",
    desc: "Biology and ESS concepts made accessible",
  },
  {
    icon: Microscope,
    title: "Investigate",
    desc: "Scientific inquiry, IA, EE and research skills",
  },
  {
    icon: Globe2,
    title: "Connect",
    desc: "Real-world environmental science and educator collaboration",
  },
];

export default function Hero() {
  return (
    <section
      className="py-16 sm:py-24 relative overflow-hidden"
      style={{ background: "#FDF8F3" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Positioning & Dual-Audience Entry */}
          <div className="lg:col-span-7 max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-widest uppercase border mb-6"
              style={{
                background: "#FAEAE4",
                borderColor: "#E8D5C8",
                color: "#C1604A",
              }}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>IB Science Learning Hub</span>
            </div>

            <p
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] mb-3"
              style={{ color: "#7A5C52" }}
            >
              Biology · Environmental Systems and Societies · Scientific Research
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.1]"
              style={{ color: "#2C1810" }}
            >
              Welcome to your IB Science learning space.
            </h1>

            <p
              className="mt-5 text-lg font-semibold"
              style={{ color: "#C1604A" }}
            >
              Understand. Investigate. Connect.
            </p>

            <p
              className="mt-3 text-base sm:text-lg font-normal leading-relaxed"
              style={{ color: "#7A5C52", lineHeight: "1.65" }}
            >
              Learn Biology. Explore our environment. Become a better scientific thinker. Free resources for IBDP Biology and ESS students and educators.
            </p>

            {/* Dual-audience CTAs */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <Link
                href="/students"
                className="group flex flex-col justify-between p-5 rounded-2xl text-white transition-all hover:-translate-y-0.5"
                style={{
                  background: "#C1604A",
                  boxShadow: "0 6px 18px rgba(193, 96, 74, 0.25)",
                  textDecoration: "none",
                }}
              >
                <span className="text-base font-bold">I&apos;m a student</span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-white/90 group-hover:gap-2 transition-all">
                  Explore learning resources
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                href="/teachers"
                className="group flex flex-col justify-between p-5 rounded-2xl border transition-all hover:-translate-y-0.5 hover:border-[#C1604A]"
                style={{
                  background: "#FFFFFF",
                  borderColor: "#E8D5C8",
                  color: "#2C1810",
                  textDecoration: "none",
                }}
              >
                <span className="text-base font-bold">I&apos;m a teacher</span>
                <span
                  className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium group-hover:gap-2 transition-all"
                  style={{ color: "#C1604A" }}
                >
                  Explore teaching resources
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right: Visual Asset — Paired Live Biology & ESS Cards */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center h-[430px] w-full">
            {/* Back Card: Research Studio */}
            <div
              className="absolute w-72 h-80 rounded-2xl border shadow-md transform rotate-6 translate-x-10 -translate-y-6 p-6 flex flex-col justify-between"
              style={{ background: "#F5EDE3", borderColor: "#E8D5C8", zIndex: 1 }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: "#FFFFFF" }}
                >
                  <Compass className="w-4 h-4" style={{ color: "#C1604A" }} />
                </div>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: "#A8887E" }}
                >
                  IA &amp; EE
                </span>
              </div>
              <div>
                <div className="text-sm font-bold" style={{ color: "#2C1810" }}>
                  Research Studio
                </div>
                <div className="text-xs mt-1" style={{ color: "#7A5C52" }}>
                  Inquiry, design &amp; evaluation
                </div>
              </div>
            </div>

            {/* Middle Card: Live Biology Deck */}
            <a
              href="/slides/bio-c1-2.html"
              className="absolute w-76 h-84 rounded-2xl border shadow-xl transform -rotate-4 -translate-x-10 translate-y-4 p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 hover:rotate-0"
              style={{
                background: "#FFFFFF",
                borderColor: "#E8D5C8",
                zIndex: 2,
                textDecoration: "none",
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="px-2.5 py-1 rounded-lg text-white font-bold text-xs shadow-sm"
                    style={{ background: "#2C1810" }}
                  >
                    🧬 Biology
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                    style={{ background: "#FAEAE4", color: "#C1604A" }}
                  >
                    Topic C1.2
                  </span>
                </div>
                <h3
                  className="text-lg font-bold leading-tight mb-2"
                  style={{ color: "#2C1810" }}
                >
                  Cell Respiration
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#7A5C52" }}>
                  Interactive Biology slide deck — part of 40 live SL &amp; HL topics.
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold"
                style={{ color: "#C1604A" }}
              >
                Open slides <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Front Card: Live ESS Deck */}
            <a
              href="/slides/ess-6-2.html"
              className="absolute w-76 h-84 rounded-2xl border shadow-2xl transform translate-x-6 translate-y-12 p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-2"
              style={{
                background: "#FFFFFF",
                borderColor: "#C1604A",
                zIndex: 3,
                textDecoration: "none",
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="px-2.5 py-1 rounded-lg text-white font-bold text-xs shadow-sm"
                    style={{ background: "#C1604A" }}
                  >
                    🌍 ESS
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                    style={{ background: "#FAEAE4", color: "#C1604A" }}
                  >
                    Topic 6.2
                  </span>
                </div>
                <h3
                  className="text-lg font-bold leading-tight mb-2"
                  style={{ color: "#2C1810" }}
                >
                  Climate Change: Causes &amp; Impacts
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#7A5C52" }}>
                  Interactive ESS slide deck — part of 30 live SL &amp; HL topics.
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold"
                style={{ color: "#C1604A" }}
              >
                Open slides <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Three Pillars */}
        <div
          className="mt-16 pt-10 border-t grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ borderColor: "#E8D5C8" }}
        >
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-5 rounded-2xl border"
              style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#FAEAE4" }}
              >
                <Icon className="w-5 h-5" style={{ color: "#C1604A" }} />
              </div>
              <div>
                <h2 className="text-base font-bold" style={{ color: "#2C1810" }}>
                  {title}
                </h2>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: "#7A5C52" }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
