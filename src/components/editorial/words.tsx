import React from "react";
import { SectionHeader } from "./atoms";
import { TESTIMONIALS, type Testimonial } from "@/lib/portfolio-data";

function initials(author: string) {
  return author
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function QuoteCard({ t, feature }: { t: Testimonial; feature: boolean }) {
  return (
    <article
      className={feature ? "words-feature" : undefined}
      style={{
        border: "1px solid var(--line)",
        background: feature ? "var(--accent)" : "var(--paper)",
        color: feature ? "var(--accent-ink)" : "var(--fg)",
        padding: feature ? 40 : 28,
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          fontFamily: "var(--serif)",
          fontSize: feature ? 220 : 140,
          lineHeight: 0.6,
          color: feature ? "rgba(255,255,255,0.15)" : "color-mix(in oklab, var(--accent) 12%, transparent)",
          position: "absolute",
          top: feature ? 30 : 14,
          left: feature ? 28 : 16,
          pointerEvents: "none",
        }}
      >
        “
      </div>
      <blockquote
        style={{
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontSize: feature ? 34 : 21,
          lineHeight: 1.25,
          letterSpacing: "-0.01em",
          position: "relative",
          zIndex: 1,
          flex: 1,
          paddingTop: feature ? 16 : 8,
        }}
      >
        “{t.text}”
      </blockquote>
      <a
        href={t.link}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginTop: 24,
          paddingTop: 20,
          borderTop: feature ? "1px solid rgba(255,255,255,0.2)" : "1px solid var(--line)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background: feature ? "rgba(255,255,255,0.15)" : "var(--bg)",
            border: feature ? "1px solid rgba(255,255,255,0.25)" : "1px solid var(--line)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--mono)",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          {initials(t.author)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{t.author}</div>
          <div style={{ fontSize: 12, opacity: 0.7, fontFamily: "var(--mono)" }}>{t.role}</div>
        </div>
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>↗</span>
      </a>
    </article>
  );
}

export default function Words() {
  return (
    <section id="words" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">
        <SectionHeader no="03" kicker="What people say" title="Words from the people I’ve built with." />
        <div className="words-grid">
          {TESTIMONIALS.map((t, i) => (
            <QuoteCard key={t.id} t={t} feature={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
