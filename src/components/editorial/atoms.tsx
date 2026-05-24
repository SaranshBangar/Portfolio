import React from "react";

export function Eyebrow({ children, dot = true, style }: { children: React.ReactNode; dot?: boolean; style?: React.CSSProperties }) {
  return (
    <span
      style={{
        fontFamily: "var(--mono)",
        fontSize: 11,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: "var(--muted)",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        ...style,
      }}
    >
      {dot && <span style={{ width: 5, height: 5, borderRadius: 5, background: "var(--accent)", display: "inline-block" }} />}
      {children}
    </span>
  );
}

export function SectionHeader({ no, title, kicker, action }: { no: string; title: React.ReactNode; kicker?: string; action?: React.ReactNode }) {
  return (
    <div className="sec-head">
      <div className="sec-no" style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)", letterSpacing: "0.1em" }}>
        § {no}
      </div>
      <div>
        {kicker && (
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>
            {kicker}
          </div>
        )}
        <h2 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: "clamp(34px, 5vw, 56px)", letterSpacing: "-0.02em", lineHeight: 1, color: "var(--fg)" }}>
          {title}
        </h2>
      </div>
      <div>{action}</div>
    </div>
  );
}

export const iconBtn: React.CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: 8,
  border: "1px solid var(--line)",
  background: "var(--paper)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--fg)",
  transition: "all 150ms",
};

export function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.22.48-2.69-1.07-2.69-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.58.82-2.14-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.14 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
