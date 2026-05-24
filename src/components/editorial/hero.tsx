"use client";

import React, { useEffect, useState } from "react";
import { Eyebrow } from "./atoms";
import { RESUME_URL } from "@/lib/portfolio-data";

function fmtIST() {
  const d = new Date();
  const t = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
  return t + " IST";
}

function NowPanel() {
  return (
    <aside style={{ border: "1px solid var(--line)", background: "var(--paper)", padding: 24, borderRadius: 4, position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          fontFamily: "var(--mono)",
          fontSize: 10,
          letterSpacing: "0.08em",
        }}
      >
        <span
          className="ed-pulse"
          style={{
            width: 7,
            height: 7,
            borderRadius: 7,
            background: "#1ea96b",
            boxShadow: "0 0 0 4px color-mix(in oklab, #1ea96b 25%, transparent)",
            animation: "pulse 2.2s ease-in-out infinite",
          }}
        />
        LIVE
      </div>
      <Eyebrow>Currently</Eyebrow>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: 28, lineHeight: 1.1, letterSpacing: "-0.01em" }}>Technology Apprentice</div>
        <div style={{ fontSize: 15, marginTop: 6, color: "var(--muted)" }}>
          <span style={{ color: "var(--fg)" }}>Morgan Stanley</span> · Electronic Trading
        </div>
      </div>
      <div style={{ height: 1, background: "var(--line)", margin: "20px 0" }} />
      <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", rowGap: 10, columnGap: 16, fontSize: 13 }}>
        <dt style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11 }}>STACK</dt>
        <dd>Python · 3Forge · Snowflake</dd>
        <dt style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11 }}>SINCE</dt>
        <dd>August 2025</dd>
        <dt style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11 }}>FOCUS</dt>
        <dd>Telemetry and observability</dd>
      </dl>
    </aside>
  );
}

function Marquee() {
  const items = [
    "Available for opportunities",
    "Based in Bengaluru, India",
    "Electronic Trading × Web",
    "Open to relocation",
    "Looking for engineering roles",
    "Frontend systems · Trading-tech",
    "Replies within 24h",
  ];
  const loop = [...items, ...items, ...items];
  return (
    <div className="ed-marquee" style={{ display: "flex", whiteSpace: "nowrap", animation: "scroll 48s linear infinite", padding: "20px 0" }}>
      {loop.map((t, i) => (
        <span
          key={i}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 32,
            fontFamily: "var(--serif)",
            fontSize: 32,
            paddingRight: 32,
            letterSpacing: "-0.01em",
          }}
        >
          {t}
          <span style={{ color: "var(--accent)", fontFamily: "var(--mono)", fontSize: 18 }}>✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const [time, setTime] = useState("");
  useEffect(() => {
    setTime(fmtIST());
    const i = setInterval(() => setTime(fmtIST()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <section id="top" style={{ paddingTop: 80, paddingBottom: 96, position: "relative" }}>
      <div className="container">
        <div className="ed-meta">
          <span>SB / 001, Portfolio</span>
          <span>Edition 2026</span>
          <span className="ed-meta-end">{time} · Bengaluru, IN</span>
        </div>

        <div className="hero-grid">
          <div>
            <Eyebrow>Software Engineer · Available for shortlists</Eyebrow>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 400,
                fontSize: "clamp(52px, 7.6vw, 112px)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
                marginTop: 24,
                marginBottom: 24,
                color: "var(--fg)",
              }}
            >
              Building <span style={{ fontStyle: "italic", color: "var(--accent)" }}>precise</span>
              <br />
              interfaces for
              <br />
              systems people
              <br />
              live inside.
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.55, maxWidth: 520, color: "var(--muted)" }}>
              Software engineer at the intersection of electronic trading and the modern web. Currently at{" "}
              <strong style={{ color: "var(--fg)", fontWeight: 500 }}>Morgan Stanley</strong>, previously Erino and Falcon&nbsp;AI.
            </p>

            <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <a
                href="#contact"
                style={{
                  background: "var(--accent)",
                  color: "var(--accent-ink)",
                  padding: "14px 24px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 500,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                Start a conversation
                <span style={{ fontFamily: "var(--mono)" }}>→</span>
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                style={{
                  border: "1px solid var(--line)",
                  padding: "14px 24px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 500,
                  background: "var(--paper)",
                }}
              >
                Download CV
              </a>
            </div>
          </div>

          <NowPanel />
        </div>
      </div>

      <div style={{ marginTop: 96, borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", overflow: "hidden" }}>
        <Marquee />
      </div>
    </section>
  );
}
