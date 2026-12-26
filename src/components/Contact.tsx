"use client";

import { useState } from "react";
import { Mail, Phone, Send, CheckCircle2, Eye, ShieldCheck, ArrowRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Educator Collaboration",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const decodedEmail = atob("bW9uaWthbWVodGE2MTBAZ21haWwuY29t");
  const decodedPhone = atob("KzEgKDY2OSkgMjY4LTYwMzU=");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`${formData.subject} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${decodedEmail}?subject=${subject}&body=${body}`;

    setStatus("success");
    setFormData({ name: "", email: "", subject: "Educator Collaboration", message: "" });
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #E8D5C8",
    background: "#FDF8F3",
    fontSize: "0.875rem",
    color: "#2C1810",
    outline: "none",
    transition: "border-color 0.15s ease",
  } as React.CSSProperties;

  const labelStyle = {
    display: "block",
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#7A5C52",
    marginBottom: "6px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
  };

  return (
    <section
      id="contact"
      className="py-20 border-t"
      style={{ background: "#FFFFFF", borderColor: "#E8D5C8" }}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section heading */}
        <div className="max-w-2xl mb-12">
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "#C1604A" }}
          >
            Connect &amp; Collaborate
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-tight"
            style={{ color: "#2C1810" }}
          >
            Get in Touch with the Hub
          </h2>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "#7A5C52", lineHeight: "1.7" }}
          >
            Questions about a resource, ideas for the Science Journal, or educator collaboration proposals are always welcome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-7" id="contact-form">
          {/* Left: Contact details */}
          <div
            className="md:col-span-4 p-8 rounded-2xl border flex flex-col gap-8"
            style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold" style={{ color: "#2C1810" }}>
                Direct Contact
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#7A5C52" }}>
                Based in California, USA. Collaborating with IB Biology and ESS educators and learners worldwide.
              </p>
            </div>

            <div className="space-y-5">
              {/* Email */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Mail className="w-4 h-4" style={{ color: "#C1604A" }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "#A8887E" }}
                  >
                    Email
                  </span>
                </div>
                {showEmail ? (
                  <a
                    href={`mailto:${decodedEmail}`}
                    className="text-sm font-medium break-all hover:underline"
                    style={{ color: "#C1604A" }}
                  >
                    {decodedEmail}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowEmail(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold border rounded-lg px-3 py-1.5 transition-colors hover:border-[#C1604A] hover:text-[#C1604A] cursor-pointer"
                    style={{ borderColor: "#E8D5C8", color: "#7A5C52" }}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Reveal Email
                  </button>
                )}
              </div>

              {/* Phone */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Phone className="w-4 h-4" style={{ color: "#C1604A" }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "#A8887E" }}
                  >
                    Phone
                  </span>
                </div>
                {showPhone ? (
                  <a
                    href={`tel:${decodedPhone.replace(/[^0-9+]/g, "")}`}
                    className="text-sm font-medium hover:underline"
                    style={{ color: "#C1604A" }}
                  >
                    {decodedPhone}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPhone(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold border rounded-lg px-3 py-1.5 transition-colors hover:border-[#C1604A] hover:text-[#C1604A] cursor-pointer"
                    style={{ borderColor: "#E8D5C8", color: "#7A5C52" }}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Reveal Phone
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex items-start gap-2 pt-5 border-t text-xs"
              style={{ borderColor: "#E8D5C8", color: "#A8887E" }}
            >
              <ShieldCheck
                className="w-4 h-4 flex-shrink-0 mt-0.5"
                style={{ color: "#C1604A" }}
              />
              <span>Contact details protected from web scrapers.</span>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="md:col-span-8 p-8 rounded-2xl border"
            style={{ background: "#FDF8F3", borderColor: "#E8D5C8" }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center text-center py-16 space-y-5 h-full">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: "#FAEAE4" }}
                >
                  <CheckCircle2 className="w-7 h-7" style={{ color: "#C1604A" }} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold" style={{ color: "#2C1810" }}>
                    Email Draft Ready
                  </h4>
                  <p className="text-sm mt-2" style={{ color: "#7A5C52" }}>
                    Your email client should open with your message pre-filled. Thank you for reaching out!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors hover:border-[#C1604A] hover:text-[#C1604A] cursor-pointer"
                  style={{ borderColor: "#E8D5C8", color: "#7A5C52" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-lg font-semibold" style={{ color: "#2C1810" }}>
                  Send a Message
                </h3>

                {status === "error" && (
                  <div
                    className="p-3 rounded-xl text-xs font-medium border"
                    style={{
                      background: "#FEF2F2",
                      borderColor: "#FECACA",
                      color: "#DC2626",
                    }}
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" style={labelStyle}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" style={labelStyle}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. sarah@example.com"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" style={labelStyle}>
                    Topic
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    style={inputStyle}
                  >
                    <option value="Educator Collaboration">Educator Collaboration</option>
                    <option value="Resource Feedback or Suggestion">
                      Resource Feedback or Suggestion
                    </option>
                    <option value="Science Journal Contribution">
                      Science Journal Contribution
                    </option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" style={labelStyle}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share feedback, propose a Science Journal topic, or connect about collaborating..."
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 cursor-pointer disabled:opacity-60"
                  style={{ background: "#C1604A" }}
                >
                  <Send className="w-4 h-4" />
                  Compose Email Message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
