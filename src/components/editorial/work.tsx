"use client";

import React, { useState } from "react";
import { SectionHeader, ArrowUpRight, GitHubIcon, iconBtn } from "./atoms";
import { PROJECTS, type Project } from "@/lib/portfolio-data";

function ProjectRow({ p, hover, setHover }: { p: Project; hover: number | null; setHover: (id: number | null) => void }) {
  const active = hover === p.id;
  const dimmed = hover !== null && hover !== p.id;
  return (
    <article
      onMouseEnter={() => setHover(p.id)}
      onMouseLeave={() => setHover(null)}
      style={{ borderBottom: "1px solid var(--line)", position: "relative", transition: "opacity 200ms", opacity: dimmed ? 0.35 : 1 }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: active ? `linear-gradient(90deg, transparent, ${p.accent}08 30%, ${p.accent}14)` : "transparent",
          transition: "background 250ms",
          pointerEvents: "none",
        }}
      />
      <div className="work-row">
        <div className="work-no" style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)" }}>
          {p.no}
        </div>
        <div className="work-main">
          <h3
            style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: active ? p.accent : "var(--fg)",
              transition: "color 250ms",
            }}
          >
            {p.name}
          </h3>
          <div
            style={{
              marginTop: 8,
              fontFamily: "var(--mono)",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {p.kind} · {p.year}
          </div>
        </div>
        <p className="work-desc" style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.5, maxWidth: 420 }}>
          {p.description}
        </p>
        <div className="work-tags" style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: 220 }}>
          {p.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10.5,
                padding: "4px 8px",
                border: "1px solid var(--line)",
                borderRadius: 4,
                color: "var(--muted)",
                background: "var(--bg)",
                letterSpacing: "0.02em",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="work-links" style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" title="Live demo" style={iconBtn}>
              <ArrowUpRight />
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" title="Repo" style={iconBtn}>
              <GitHubIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section id="work" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">
        <SectionHeader
          no="01"
          kicker="Selected work, 2024 / 2025"
          title="Things I’ve built."
          action={
            <a
              href="https://github.com/SaranshBangar"
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              github archive →
            </a>
          }
        />
        <div style={{ borderTop: "1px solid var(--line)" }}>
          {PROJECTS.map((p) => (
            <ProjectRow key={p.id} p={p} hover={hover} setHover={setHover} />
          ))}
        </div>
      </div>
    </section>
  );
}
