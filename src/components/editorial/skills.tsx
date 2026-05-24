import React from "react";
import { Eyebrow, SectionHeader } from "./atoms";
import { SKILL_GROUPS } from "@/lib/portfolio-data";

export default function Skills() {
  return (
    <section id="skills" style={{ paddingTop: 96, paddingBottom: 96, background: "var(--paper)" }}>
      <div className="container">
        <SectionHeader no="04" kicker="Tools of the trade" title="What I reach for." />
        <div className="skills-grid">
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} style={{ background: "var(--paper)", padding: 28 }}>
              <Eyebrow dot={false}>{g.title}</Eyebrow>
              <ul style={{ listStyle: "none", marginTop: 16, display: "grid", gap: 8 }}>
                {g.items.map((s) => (
                  <li key={s} style={{ fontSize: 17, fontFamily: "var(--serif)" }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
