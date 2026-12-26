import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="py-14 border-t"
      style={{
        background: "#FDF8F3",
        borderColor: "#E8D5C8",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b" style={{ borderColor: "#E8D5C8" }}>
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              style={{ textDecoration: "none" }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                style={{ background: "#C1604A" }}
              >
                MM
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold leading-none" style={{ color: "#2C1810" }}>
                  Monika Mehta
                </span>
                <span className="text-[11px] leading-none mt-1" style={{ color: "#7A5C52" }}>
                  IB Science Learning Hub
                </span>
              </div>
            </Link>
            <p className="text-xs font-semibold uppercase tracking-widest pt-1" style={{ color: "#C1604A" }}>
              Understand. Investigate. Connect.
            </p>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: "#7A5C52" }}>
              A free educational resource hub for the international IBDP Biology and Environmental Systems &amp; Societies community.
            </p>
          </div>

          {/* Hub sections */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#2C1810" }}>
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/students", label: "For Students" },
                { href: "/research-studio", label: "Research Studio" },
                { href: "/teachers", label: "For Teachers" },
                { href: "/science-journal", label: "Science Journal" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#C1604A]"
                    style={{ color: "#7A5C52" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subjects */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#2C1810" }}>
              Live Course Decks
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/courses/biology", label: "IBDP Biology (40 Topics)" },
                { href: "/courses/ess", label: "IBDP ESS (30 Topics)" },
                { href: "/courses", label: "All Course Materials" },
                { href: "/courses/ess#ia-guide", label: "ESS IA Criteria Guide" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#C1604A]"
                    style={{ color: "#7A5C52" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#2C1810" }}>
              Community
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/about", label: "About Monika" },
                { href: "/premium", label: "Premium (Planned)" },
                { href: "/about#contact", label: "Collaborate" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#C1604A]"
                    style={{ color: "#7A5C52" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-center sm:text-left" style={{ color: "#A8887E" }}>
            © {new Date().getFullYear()} Monika Mehta · IB Science Learning Hub · All rights reserved.
          </p>
          <a
            href="https://www.youtube.com/@monikamehta6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium transition-colors hover:underline"
            style={{ color: "#C1604A" }}
          >
            YouTube Channel
          </a>
        </div>
      </div>
    </footer>
  );
}
