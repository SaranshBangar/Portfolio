"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Eyebrow, SectionHeader } from "./atoms";
import { RESUME_URL } from "@/lib/portfolio-data";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  background: "var(--bg)",
  border: "1px solid var(--line)",
  borderRadius: 4,
  fontFamily: "var(--sans)",
  fontSize: 15,
  color: "var(--fg)",
  outline: "none",
  transition: "border-color 150ms",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "block" }}>
      <div
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      {children}
    </label>
  );
}

const CONTACT_ROWS: [string, string, string][] = [
  ["EMAIL", "saranshbangad@gmail.com", "mailto:saranshbangad@gmail.com"],
  ["PHONE", "+91 9462239589", "tel:+919462239589"],
  ["LINKEDIN", "in/saransh-bangar", "https://www.linkedin.com/in/saransh-bangar/"],
  ["GITHUB", "@SaranshBangar", "https://github.com/SaranshBangar"],
  ["RESUME", "URL ↗", RESUME_URL],
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    if (!emailPattern.test(form.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: `${form.name} (${form.email})`,
          reply_to: form.email,
          subject: `Portfolio contact from ${form.name}`,
          message: form.message,
          to_email: process.env.NEXT_PUBLIC_EMAIL_TO,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error("Email send error:", err);
      toast.error("Failed to send message. Please try again later.");
      setStatus("idle");
    }
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (e.currentTarget.style.borderColor = "var(--accent)");
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (e.currentTarget.style.borderColor = "var(--line)");

  return (
    <section id="contact" style={{ paddingTop: 96, paddingBottom: 64 }}>
      <div className="container">
        <SectionHeader no="05" kicker="Let’s build" title="Get in touch." />
        <div className="contact-grid">
          <div>
            <h3
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(48px, 8vw, 80px)", lineHeight: 0.95, letterSpacing: "-0.025em", fontWeight: 400 }}
            >
              Available
              <br />
              for <span style={{ fontStyle: "italic", color: "var(--accent)" }}>shortlists.</span>
            </h3>
            <p style={{ fontSize: 18, color: "var(--muted)", marginTop: 24, maxWidth: 480, lineHeight: 1.5 }}>
              Recruiters, founders, and engineers, if you’re hiring for frontend, full-stack, or trading-tech roles, I’d love to talk.
            </p>

            <dl style={{ marginTop: 40, display: "grid", gridTemplateColumns: "120px 1fr", rowGap: 18, columnGap: 24 }}>
              {CONTACT_ROWS.map(([k, v, href]) => (
                <React.Fragment key={k}>
                  <dt style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", paddingTop: 4 }}>{k}</dt>
                  <dd>
                    <a href={href} target="_blank" rel="noreferrer" style={{ fontSize: 17, borderBottom: "1px solid var(--line)", paddingBottom: 2 }}>
                      {v}
                    </a>
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </div>

          <form
            onSubmit={onSubmit}
            style={{
              background: "var(--paper)",
              border: "1px solid var(--line)",
              borderRadius: 4,
              padding: 36,
              display: "grid",
              gap: 20,
              alignContent: "start",
            }}
          >
            <Eyebrow>Send a message</Eyebrow>
            <Field label="Your name">
              <input
                value={form.name}
                onChange={onChange("name")}
                onFocus={onFocus}
                onBlur={onBlur}
                placeholder="Jane Recruiter"
                style={inputStyle}
                required
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={form.email}
                onChange={onChange("email")}
                onFocus={onFocus}
                onBlur={onBlur}
                placeholder="jane@company.com"
                style={inputStyle}
                required
              />
            </Field>
            <Field label="Message">
              <textarea
                value={form.message}
                onChange={onChange("message")}
                onFocus={onFocus}
                onBlur={onBlur}
                rows={5}
                placeholder="Tell me about the role, team, or project."
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.5 }}
                required
              />
            </Field>
            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                background: status === "sent" ? "#1ea96b" : "var(--fg)",
                color: "var(--bg)",
                padding: "14px 24px",
                borderRadius: 4,
                fontSize: 14,
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                transition: "background 200ms",
                opacity: status === "sending" ? 0.7 : 1,
              }}
            >
              {status === "sent" ? (
                "Sent, talk soon ✓"
              ) : status === "sending" ? (
                "Sending…"
              ) : (
                <>
                  Send <span style={{ fontFamily: "var(--mono)" }}>→</span>
                </>
              )}
            </button>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.04em", lineHeight: 1.5 }}>
              I read every message :)
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
