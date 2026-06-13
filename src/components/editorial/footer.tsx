import React from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)", background: "var(--bg)", paddingTop: 64, paddingBottom: 32 }}>
      <div className="container">
        <div className="footer-top">
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(64px, 18vw, 180px)",
              lineHeight: 0.85,
              letterSpacing: "-0.04em",
              fontStyle: "italic",
            }}
          >
            Let’s
            <br />
            build it.
          </h2>
          <a
            href="#contact"
            style={{
              background: "var(--accent)",
              color: "var(--accent-ink)",
              padding: "18px 28px",
              borderRadius: 999,
              fontSize: 15,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: 8, background: "var(--accent-ink)" }} />
            Available · Reach out
          </a>
        </div>

        <div className="footer-cols">
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em" }}>© 2026 · SARANSH BANGAR</div>
            <div style={{ marginTop: 6, color: "var(--muted)" }}>Built with intent, in Bengaluru.</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", marginBottom: 8 }}>NAVIGATE</div>
            {NAV_LINKS.map((l) => (
              <div key={l.id}>
                <a href={"#" + l.id}>{l.label}</a>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", marginBottom: 8 }}>ELSEWHERE</div>
            <div>
              <a href="https://github.com/SaranshBangar" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <div>
              <a href="https://www.linkedin.com/in/saransh-bangar/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
            <div>
              <a href="https://peerlist.io/saransh_bangar" target="_blank" rel="noreferrer">
                Peerlist
              </a>
            </div>
            <div>
              <a href="https://stubby.site/status/bangarji" target="_blank" rel="noreferrer">
                Status
              </a>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", marginBottom: 8 }}>EASTER EGG</div>
            <Link href="/dev" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--mono)", fontSize: 13 }}>
              <span style={{ color: "#4af626" }}>$</span>
              cd ~/dev
              <span style={{ color: "var(--muted)" }}>→</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
