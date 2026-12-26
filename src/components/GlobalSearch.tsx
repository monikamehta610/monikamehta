"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { COURSES } from "@/data/courses";

interface SearchItem {
  title: string;
  group: string;
  href: string;
  keywords: string;
}

// Built at compile time from static data, so search works with no server.
const PAGE_ITEMS: SearchItem[] = [
  { title: "Home", group: "Hub", href: "/", keywords: "home start hub" },
  { title: "For Students", group: "Hub", href: "/students", keywords: "revision students biology in 10 minutes" },
  { title: "For Teachers · Educator Toolkit", group: "Hub", href: "/teachers", keywords: "teachers lesson plans practicals toolkit" },
  { title: "Research Studio", group: "Hub", href: "/research-studio", keywords: "IA EE research question data analysis" },
  { title: "Science Journal", group: "Hub", href: "/science-journal", keywords: "journal articles essays" },
  { title: "Premium (Planned)", group: "Hub", href: "/premium", keywords: "premium pricing free" },
  { title: "About Monika", group: "Hub", href: "/about", keywords: "about monika mehta contact collaborate" },
  { title: "All course materials", group: "Courses", href: "/courses", keywords: "courses decks library" },
  { title: "IBDP Biology · all decks", group: "Courses", href: "/courses/biology", keywords: "biology decks slides practice questions" },
  { title: "IBDP ESS · all decks", group: "Courses", href: "/courses/ess", keywords: "ess environmental systems decks slides" },
  { title: "ESS IA criteria guide", group: "Courses", href: "/courses/ess#ia-guide", keywords: "internal assessment criteria IA" },
  { title: "ESS EE guide", group: "Courses", href: "/courses/ess#ee-guide", keywords: "extended essay EE research questions" },
];

const DECK_ITEMS: SearchItem[] = COURSES.flatMap((course) =>
  course.slides
    .filter((s) => s.htmlFile)
    .map((s) => ({
      title: `${s.slug} · ${s.title}`,
      group: course.shortTitle ?? course.title,
      href: s.htmlFile as string,
      keywords: `${s.subtitle} ${s.unit} ${s.level}`.toLowerCase(),
    }))
);

const ALL_ITEMS = [...PAGE_ITEMS, ...DECK_ITEMS];

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return PAGE_ITEMS;
    return ALL_ITEMS.filter((item) => {
      const hay = `${item.title} ${item.group} ${item.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    }).slice(0, 15);
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        setActive(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  // Closing always clears the query, so every open starts fresh.
  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const onQueryChange = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  const go = (href: string) => {
    close();
    window.location.href = href;
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the hub"
        className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border text-xs font-medium cursor-pointer transition-colors hover:border-[#C1604A]"
        style={{ borderColor: "#E8D5C8", color: "#7A5C52", background: "#FFFFFF" }}
      >
        <Search className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden md:inline text-[10px] px-1 rounded border" style={{ borderColor: "#E8D5C8" }}>
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-24"
          style={{ background: "rgba(44,24,16,0.45)" }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search the hub"
            className="w-full max-w-xl rounded-2xl border shadow-xl overflow-hidden"
            style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
          >
            <div className="flex items-center gap-2 px-4 border-b" style={{ borderColor: "#E8D5C8" }}>
              <Search className="w-4 h-4 shrink-0" style={{ color: "#7A5C52" }} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Search decks, topics, pages…"
                aria-label="Search the hub"
                aria-controls="global-search-results"
                aria-activedescendant={results[active] ? `gs-${active}` : undefined}
                className="flex-1 py-4 text-sm outline-none bg-transparent"
                style={{ color: "#2C1810" }}
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="p-1.5 rounded-md cursor-pointer"
                style={{ color: "#7A5C52" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul id="global-search-results" role="listbox" className="max-h-96 overflow-y-auto py-2">
              {results.length === 0 && (
                <li className="px-4 py-6 text-sm text-center" style={{ color: "#7A5C52" }}>
                  No matches. Try a topic like &ldquo;respiration&rdquo; or &ldquo;IA&rdquo;.
                </li>
              )}
              {results.map((item, i) => (
                <li
                  key={item.href}
                  id={`gs-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(item.href)}
                  className="mx-2 px-3 py-2.5 rounded-lg cursor-pointer flex items-center justify-between gap-3"
                  style={{ background: i === active ? "#FAEAE4" : "transparent" }}
                >
                  <span className="text-sm font-medium truncate" style={{ color: "#2C1810" }}>
                    {item.title}
                  </span>
                  <span className="text-[11px] shrink-0" style={{ color: "#8A6A5E" }}>
                    {item.group}
                  </span>
                </li>
              ))}
            </ul>

            <div className="px-4 py-2 border-t text-[11px]" style={{ borderColor: "#E8D5C8", color: "#8A6A5E" }}>
              ↑↓ to move · Enter to open · Esc to close
            </div>
          </div>
        </div>
      )}
    </>
  );
}
