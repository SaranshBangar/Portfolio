"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { NAV_LINKS } from "@/lib/portfolio-data";

export default function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "color-mix(in oklab, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition: "all 200ms ease",
      }}
    >
      <div className="container ed-nav-inner">
        <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: "var(--fg)",
              color: "var(--bg)",
              fontFamily: "var(--mono)",
              fontWeight: 600,
              fontSize: 12,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            SB
          </span>
          <span style={{ fontFamily: "var(--mono)", fontSize: 13, letterSpacing: "-0.01em" }}>
            saransh bangar
            <span style={{ color: "var(--muted)" }}> / portfolio</span>
          </span>
        </a>

        <nav className="ed-nav-links" style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={"#" + l.id}
              style={{ fontSize: 14, color: "var(--fg)", opacity: 0.7, transition: "opacity 150ms", padding: "8px 0" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12 }}>
          <Link
            href="/dev"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid var(--line)",
              borderRadius: 999,
              padding: "7px 14px",
              fontFamily: "var(--mono)",
              fontSize: 12,
              letterSpacing: "0.04em",
              background: "var(--paper)",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: 6, background: "#4af626", boxShadow: "0 0 8px #4af626" }} />
            dev mode
            <span style={{ color: "var(--muted)" }}>→</span>
          </Link>
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: "1px solid var(--line)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--paper)",
            }}
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {mounted ? (isDark ? "☾" : "☀") : ""}
          </button>
        </div>
      </div>
    </header>
  );
}
