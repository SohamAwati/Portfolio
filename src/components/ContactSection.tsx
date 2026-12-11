"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  MapPin,
  FileText,
  Download,
  Send,
  ExternalLink,
} from "lucide-react";
import { siteConfig, universeWorlds } from "@/data/portfolio";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Collaboration or Project");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "sent" | "fallback" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const validateField = (field: "name" | "email" | "message", val: string) => {
    const trimmed = val.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    if (field === "message" && trimmed.length < 10) {
      return "Please share a brief note (at least 10 characters).";
    }
    return undefined;
  };

  const handleBlur = (field: "name" | "email" | "message", val: string) => {
    const err = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `[Portfolio] ${topic} — ${name.trim() || "New Connection"}`
  )}&body=${encodeURIComponent(
    `From: ${name.trim()} (${email.trim()})\nTopic: ${topic}\n\n${message.trim()}`
  )}`;

  const handleCopyFormattedInquiry = async () => {
    const payload = `To: ${siteConfig.email}\nSubject: ${topic}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2400);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nameErr = validateField("name", name);
    const emailErr = validateField("email", email);
    const msgErr = validateField("message", message);

    const nextErrors = { name: nameErr, email: emailErr, message: msgErr };
    setErrors(nextErrors);

    if (nameErr) {
      nameRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailRef.current?.focus();
      return;
    }
    if (msgErr) {
      messageRef.current?.focus();
      return;
    }

    if (!siteConfig.contactFormEndpoint) {
      // Truthful fallback: do NOT claim an email was sent when no submission endpoint exists
      setSubmitState("fallback");
      setStatusMessage(
        "Direct server dispatch is not configured on this static deployment. Your message is validated and ready to send via your email client or copy below."
      );
      return;
    }

    setSubmitState("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, topic, message }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned ${response.status}`);
      }

      setSubmitState("sent");
      setStatusMessage("Message delivered via configured endpoint. Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitState("error");
      setStatusMessage(
        "The configured form endpoint could not be reached. Please use the direct email link or copy your message below."
      );
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="bg-[#080A0F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[#43D9D0]">
            07 // OPEN A NEW CONNECTION
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-5xl">
            GOOD IDEAS GET BETTER WHEN WE BUILD TOGETHER.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#929BAD] sm:text-lg">
            Have an interesting problem, a product idea, or an opportunity worth exploring?
            I&apos;d be glad to connect.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Verified Direct Channels & Resume */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#6C8CFF]">
                VERIFIED CHANNELS
              </h3>

              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#141925] p-3.5">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#F2F5FA] hover:text-[#43D9D0]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#43D9D0]" aria-hidden="true" />
                    <span className="truncate">{siteConfig.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-[#080A0F] px-2.5 py-1 font-mono text-[11px] text-[#F2F5FA] transition-colors hover:border-[#43D9D0]/60"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#929BAD]" aria-hidden="true" />
                        COPY
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.08] bg-[#141925] px-4 py-3 text-sm font-medium text-[#F2F5FA] transition-colors hover:border-[#6C8CFF]/50"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4 text-[#6C8CFF]" aria-hidden="true" />
                      GitHub
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#929BAD]" aria-hidden="true" />
                  </a>

                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.08] bg-[#141925] px-4 py-3 text-sm font-medium text-[#F2F5FA] transition-colors hover:border-[#43D9D0]/50"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#929BAD]" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#080A0F] px-4 py-3 text-xs text-[#929BAD]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#43D9D0]" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              <div role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] font-mono text-[11px] text-[#43D9D0]">
                {copiedEmail ? "Email copied to clipboard." : ""}
              </div>
            </div>

            {/* Resume Pathway */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#43D9D0]">
                RESUME DOSSIER
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#929BAD]">
                Access a structured, print-ready resume view generated directly from verified
                records—or download the PDF when supplied in site configuration.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/resume"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6C8CFF] px-4 py-2 font-mono text-xs font-semibold text-[#080A0F] hover:bg-[#829EFF]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  VIEW / PRINT RESUME
                </Link>
                {siteConfig.resumePdfUrl && (
                  <a
                    href={siteConfig.resumePdfUrl}
                    download
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#141925] px-4 py-2 font-mono text-xs text-[#F2F5FA] hover:border-[#43D9D0]"
                  >
                    <Download className="h-4 w-4 text-[#43D9D0]" aria-hidden="true" />
                    DOWNLOAD PDF
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Accessible Contact Form with Truthful Submission / Fallback */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
              className="rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <h3 id="contact-form-heading" className="font-mono text-xs tracking-[0.16em] text-[#F2F5FA]">
                  COMPOSE TRANSMISSION
                </h3>
                <span className="font-mono text-[10px] text-[#929BAD]">
                  {siteConfig.contactFormEndpoint
                    ? "ENDPOINT CONFIGURED"
                    : "MAIL CLIENT / COPY FALLBACK READY"}
                </span>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#F2F5FA]">
                    Your Name <span aria-hidden="true" className="text-[#43D9D0]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({
                          ...prev,
                          name: validateField("name", e.target.value),
                        }));
                      }
                    }}
                    onBlur={(e) => handleBlur("name", e.target.value)}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Alex Morgan"
                    className="field-control mt-2 min-h-[48px] w-full rounded-lg border border-white/15 bg-[#080A0F] px-3.5 text-base text-[#F2F5FA] placeholder:text-[#929BAD]/60"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#F2F5FA]">
                    Email Address <span aria-hidden="true" className="text-[#43D9D0]">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({
                          ...prev,
                          email: validateField("email", e.target.value),
                        }));
                      }
                    }}
                    onBlur={(e) => handleBlur("email", e.target.value)}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@company.com"
                    className="field-control mt-2 min-h-[48px] w-full rounded-lg border border-white/15 bg-[#080A0F] px-3.5 text-base text-[#F2F5FA] placeholder:text-[#929BAD]/60"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-topic" className="block text-xs font-medium text-[#F2F5FA]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 min-h-[48px] w-full rounded-lg border border-white/15 bg-[#080A0F] px-3.5 text-base text-[#F2F5FA]"
                >
                  <option value="Collaboration or Project">Collaboration or Project</option>
                  <option value="Software / AI Engineering Role">Software / AI Engineering Role</option>
                  <option value="Implementation / Business Operations Role">
                    Implementation / Business Operations Role
                  </option>
                  <option value="General Conversation">General Conversation</option>
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#F2F5FA]">
                  Message <span aria-hidden="true" className="text-[#43D9D0]">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({
                        ...prev,
                        message: validateField("message", e.target.value),
                      }));
                    }
                  }}
                  onBlur={(e) => handleBlur("message", e.target.value)}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Share context on what you're building or exploring..."
                  className="field-control mt-2 w-full rounded-lg border border-white/15 bg-[#080A0F] p-3.5 text-base text-[#F2F5FA] placeholder:text-[#929BAD]/60"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#6C8CFF] px-6 py-3 font-mono text-xs font-semibold tracking-[0.12em] text-[#080A0F] transition-colors hover:bg-[#829EFF] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitState === "submitting" ? "SENDING..." : "PREPARE / SEND MESSAGE"}
                </button>
              </div>

              {/* Honest Live Feedback & Mailto Fallback */}
              <div role="status" aria-live="polite" className="mt-5">
                {statusMessage && (
                  <div
                    className={`rounded-xl border p-4 text-xs leading-relaxed ${
                      submitState === "sent"
                        ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
                        : submitState === "error"
                        ? "border-red-400/40 bg-red-400/10 text-red-200"
                        : "border-[#6C8CFF]/40 bg-[#141925] text-[#F2F5FA]"
                    }`}
                  >
                    <p>{statusMessage}</p>
                    {(submitState === "fallback" || submitState === "error") && (
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#43D9D0] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#080A0F]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          OPEN IN EMAIL CLIENT
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyFormattedInquiry}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-[#080A0F] px-3.5 py-1.5 font-mono text-[11px] text-[#F2F5FA]"
                        >
                          {copiedMessage ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#43D9D0]" aria-hidden="true" />
                              MESSAGE COPIED
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#929BAD]" aria-hidden="true" />
                              COPY MESSAGE
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Converging Constellation Signature */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0E1119] p-6 sm:p-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#43D9D0]">
                CONVERGENCE // ONE CONNECTED SYSTEM
              </p>
              <p className="mt-1.5 text-sm text-[#929BAD]">
                Six worlds—Core, Lab, Missions, Operations, Archive, and Frontier—converging on
                turning complexity into working clarity.
              </p>
            </div>
            <svg
              viewBox="0 0 260 72"
              className="h-16 w-64 shrink-0"
              role="img"
              aria-label="Converging constellation diagram linking all six portfolio worlds into one node"
            >
              {universeWorlds.map((w, idx) => {
                const startX = 16 + idx * 24;
                const startY = idx % 2 === 0 ? 18 : 54;
                return (
                  <g key={w.id}>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={216}
                      y2={36}
                      stroke={idx % 2 === 0 ? "#6C8CFF" : "#43D9D0"}
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={startX}
                      cy={startY}
                      r="3.2"
                      fill={idx % 2 === 0 ? "#6C8CFF" : "#43D9D0"}
                    />
                  </g>
                );
              })}
              <circle cx="216" cy="36" r="11" fill="#141925" stroke="#43D9D0" strokeWidth="1.5" />
              <circle cx="216" cy="36" r="4" fill="#F2F5FA" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
