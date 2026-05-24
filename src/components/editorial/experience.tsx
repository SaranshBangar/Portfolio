import React from "react";
import { SectionHeader } from "./atoms";
import { EXPERIENCES, type Experience } from "@/lib/portfolio-data";

function ExperienceRow({ e }: { e: Experience }) {
  return (
    <article className="exp-row" style={{ borderBottom: "1px solid var(--line)" }}>
      <div className="exp-year">
        <div style={{ fontFamily: "var(--mono)", fontSize: 24, color: "var(--fg)", letterSpacing: "-0.02em" }}>{e.year}</div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", marginTop: 4, letterSpacing: "0.04em" }}>{e.period}</div>
      </div>

      <div className="exp-role">
        <h3 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: 28, lineHeight: 1.05, letterSpacing: "-0.015em" }}>{e.role}</h3>
        <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <a
            href={e.link}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 15, fontWeight: 500, borderBottom: "1px solid var(--line)", paddingBottom: 1 }}
          >
            {e.company}
          </a>
          {e.current && (
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10,
                letterSpacing: "0.06em",
                background: "var(--accent)",
                color: "var(--accent-ink)",
                padding: "2px 8px",
                borderRadius: 4,
                textTransform: "uppercase",
              }}
            >
              Current
            </span>
          )}
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", marginTop: 8, letterSpacing: "0.04em" }}>{e.location}</div>
      </div>

      <div className="exp-detail">
        <p style={{ fontSize: 16, color: "var(--fg)", lineHeight: 1.5, marginBottom: 14, fontStyle: "italic", fontFamily: "var(--serif)" }}>
          {e.summary}
        </p>
        <ul style={{ listStyle: "none", display: "grid", gap: 8 }}>
          {e.bullets.map((b, idx) => (
            <li key={idx} style={{ display: "grid", gridTemplateColumns: "20px 1fr", gap: 6, fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>
              <span style={{ color: "var(--accent)", fontFamily: "var(--mono)" }}>—</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="exp-stack">
        {e.stack.map((s) => (
          <span key={s} style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.04em" }}>
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" style={{ paddingTop: 96, paddingBottom: 96, background: "var(--paper)" }}>
      <div className="container">
        <SectionHeader no="02" kicker="Career, five chapters so far" title="Where I’ve worked." />
        <div>
          {EXPERIENCES.map((e) => (
            <ExperienceRow key={e.id} e={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
