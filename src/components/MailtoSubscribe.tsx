"use client";

import { useState } from "react";
import { Mail, CheckCircle2, MessageSquare, ThumbsUp } from "lucide-react";

const HUB_EMAIL_B64 = "bW9uaWthbWVodGE2MTBAZ21haWwuY29t";

function getHubEmail() {
  return atob(HUB_EMAIL_B64);
}

export function MailtoNewsletter({
  heading = "Join the IB Science Learning Community",
  description = "Receive updates when new Biology explainers, ESS case studies, Research Studio guides, and teacher resources go live.",
}: {
  heading?: string;
  description?: string;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = getHubEmail();
    const subject = encodeURIComponent("IB Science Learning Hub — Newsletter Subscription");
    const body = encodeURIComponent(
      `Please add me to the IB Science Learning Hub newsletter.\n\nRole: ${role}\nEmail: ${email || "(reply to this email address)"}`
    );
    window.location.href = `mailto:${target}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div
      className="rounded-3xl border p-8 sm:p-10"
      style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
    >
      <div className="max-w-2xl space-y-3">
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "#A84A35" }}
        >
          Newsletter
        </span>
        <h3
          className="text-2xl sm:text-3xl font-bold tracking-tight"
          style={{ color: "#2C1810" }}
        >
          {heading}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#7A5C52" }}>
          {description}
        </p>
      </div>

      {sent ? (
        <div
          className="mt-6 flex items-start gap-3 rounded-2xl border p-4"
          style={{ background: "#FAEAE4", borderColor: "#E8D5C8" }}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#A84A35" }} />
          <div className="text-sm" style={{ color: "#2C1810" }}>
            Your email client should open with a pre-filled subscription message. Send it to join the newsletter!
            <button
              type="button"
              onClick={() => setSent(false)}
              className="block mt-2 text-xs font-semibold underline cursor-pointer"
              style={{ color: "#A84A35" }}
            >
              Compose again
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address (optional)"
            aria-label="Your email address"
            className="flex-1 px-4 py-3 rounded-xl border text-sm outline-none focus:border-[#C1604A]"
            style={{
              background: "#FDF8F3",
              borderColor: "#E8D5C8",
              color: "#2C1810",
            }}
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            aria-label="Your role"
            className="px-4 py-3 rounded-xl border text-sm outline-none focus:border-[#C1604A]"
            style={{
              background: "#FDF8F3",
              borderColor: "#E8D5C8",
              color: "#2C1810",
            }}
          >
            <option value="Student">I&apos;m a student</option>
            <option value="Teacher">I&apos;m a teacher</option>
            <option value="Other">Parent / Other</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
            style={{ background: "#C1604A" }}
          >
            <Mail className="w-4 h-4" />
            Subscribe via Email
          </button>
        </form>
      )}
      <p className="mt-3 text-xs" style={{ color: "#8A6A5E" }}>
        Opens a pre-filled email in your mail app — no account or third-party tracker required.
      </p>
    </div>
  );
}

export function ResourceFeedback({ pageLabel }: { pageLabel: string }) {
  const openFeedback = (helpful: boolean) => {
    const target = getHubEmail();
    const subject = encodeURIComponent(
      helpful
        ? `Helpful Resource Feedback — ${pageLabel}`
        : `Resource Suggestion — ${pageLabel}`
    );
    const body = encodeURIComponent(
      helpful
        ? `I found the "${pageLabel}" page helpful!\n\nWhat I'd like to see created next:\n`
        : `Suggestion for "${pageLabel}":\n\nWhat would make this page more useful:\n`
    );
    window.location.href = `mailto:${target}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
    >
      <div>
        <h3 className="text-sm font-semibold" style={{ color: "#2C1810" }}>
          Was this resource helpful?
        </h3>
        <p className="text-xs mt-1" style={{ color: "#7A5C52" }}>
          Share quick feedback or tell us what you would like created next.
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => openFeedback(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors hover:border-[#C1604A] hover:text-[#A84A35] cursor-pointer"
          style={{ borderColor: "#E8D5C8", background: "#FDF8F3", color: "#2C1810" }}
        >
          <ThumbsUp className="w-3.5 h-3.5" style={{ color: "#A84A35" }} />
          Yes, helpful
        </button>
        <button
          type="button"
          onClick={() => openFeedback(false)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors hover:border-[#C1604A] hover:text-[#A84A35] cursor-pointer"
          style={{ borderColor: "#E8D5C8", background: "#FDF8F3", color: "#2C1810" }}
        >
          <MessageSquare className="w-3.5 h-3.5" style={{ color: "#A84A35" }} />
          Suggest next resource
        </button>
      </div>
    </div>
  );
}

export function MailtoButton({
  subject,
  body,
  label,
  variant = "primary",
}: {
  subject: string;
  body: string;
  label: string;
  variant?: "primary" | "secondary";
}) {
  const handleClick = () => {
    const target = getHubEmail();
    window.location.href = `mailto:${target}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (variant === "secondary") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A] hover:text-[#A84A35] cursor-pointer"
        style={{ borderColor: "#E8D5C8", background: "#FFFFFF", color: "#2C1810" }}
      >
        <Mail className="w-4 h-4" style={{ color: "#A84A35" }} />
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
      style={{ background: "#C1604A" }}
    >
      <Mail className="w-4 h-4" />
      {label}
    </button>
  );
}
