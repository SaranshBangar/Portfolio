"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { EXPERIENCES, PROJECTS, SKILL_GROUPS, RESUME_URL } from "@/lib/portfolio-data";

type TermTheme = "matrix" | "amber" | "mono";

interface CommandDef {
  desc: string;
  out: () => React.ReactNode;
  side?: () => void;
}

type HistoryItem = { kind: "boot"; text: string } | { kind: "cmd"; text: string } | { kind: "out"; node: React.ReactNode };

const ASCII_LOGO = String.raw`
   ____    _    ____      _    _   _ ____  _   _
  | __ )  / \  | _ \    / \  | \ | / ___|| | | |
  |  _ \ / _ \ | |_) |  / _ \ |  \| \___ \| |_| |
  | |_) / ___ \|  _ <  / ___ \| |\  |___) |  _  |
  |____/_/   \_\_| \_\/_/   \_\_| \_|____/|_| |_|
`;

const COMMANDS: Record<string, CommandDef> = {
  help: {
    desc: "List available commands",
    out: () => (
      <div style={{ display: "grid", gap: 4 }}>
        <div style={{ color: "#8be9fd" }}>Available commands · type or click</div>
        {Object.entries(COMMANDS).map(([k, v]) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 8 }}>
            <span style={{ color: "#4af626" }}>{k}</span>
            <span style={{ color: "rgba(255,255,255,0.7)" }}>— {v.desc}</span>
          </div>
        ))}
      </div>
    ),
  },
  about: {
    desc: "Professional summary",
    out: () => (
      <div style={{ maxWidth: 720, lineHeight: 1.55 }}>
        Software Engineer · Full-Stack Developer. Currently shipping internal tooling for Electronic Trading at{" "}
        <span style={{ color: "#4af626" }}>Morgan Stanley</span>. Previously full-stack at Erino, frontend at Falcon&nbsp;AI. I like systems where
        latency is felt, code is observable, and UI is an extension of the data model.
      </div>
    ),
  },
  projects: {
    desc: "View key technical work",
    out: () => (
      <div style={{ display: "grid", gap: 6 }}>
        {PROJECTS.slice(0, 6).map((p) => (
          <div key={p.id} style={{ display: "grid", gridTemplateColumns: "30px 160px 1fr 90px", gap: 8 }}>
            <span style={{ color: "#6272a4" }}>{p.no}</span>
            <span style={{ color: "#4af626" }}>{p.name}</span>
            <span style={{ color: "rgba(255,255,255,0.7)" }}>{p.kind}</span>
            <a href={p.live || p.repo} target="_blank" rel="noreferrer" style={{ color: "#8be9fd", textDecoration: "underline" }}>
              open ↗
            </a>
          </div>
        ))}
      </div>
    ),
  },
  skills: {
    desc: "Technical stack and proficiencies",
    out: () => (
      <div style={{ display: "grid", gap: 6 }}>
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 12 }}>
            <span style={{ color: "#4af626" }}>{g.title}</span>
            <span style={{ color: "rgba(255,255,255,0.78)" }}>{g.items.join(", ")}</span>
          </div>
        ))}
      </div>
    ),
  },
  experience: {
    desc: "Career trajectory",
    out: () => (
      <div style={{ display: "grid", gap: 10 }}>
        {EXPERIENCES.map((e) => (
          <div key={e.id}>
            <div>
              <span style={{ color: "#4af626" }}>{e.role}</span>
              <span style={{ color: "rgba(255,255,255,0.6)" }}> @ </span>
              <span style={{ color: "#8be9fd" }}>{e.company}</span>
              <span style={{ color: "rgba(255,255,255,0.4)", marginLeft: 8 }}>· {e.period}</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", paddingLeft: 16, fontStyle: "italic" }}>{e.summary}</div>
          </div>
        ))}
      </div>
    ),
  },
  education: {
    desc: "Academic background",
    out: () => (
      <div style={{ lineHeight: 1.55 }}>
        <div>
          <span style={{ color: "#4af626" }}>B.Tech</span> · Computer Science & Engineering
        </div>
        <div>SRM Institute of Science & Technology · Class of 2025</div>
      </div>
    ),
  },
  contact: {
    desc: "Reach out",
    out: () => (
      <div style={{ display: "grid", gap: 4 }}>
        <div>
          <span style={{ color: "#4af626" }}>EMAIL </span>{" "}
          <a href="mailto:saranshbangad@gmail.com" style={{ color: "#8be9fd" }}>
            saranshbangad@gmail.com
          </a>
        </div>
        <div>
          <span style={{ color: "#4af626" }}>PHONE </span> +91 9462239589
        </div>
        <div>
          <span style={{ color: "#4af626" }}>LINKEDIN </span>{" "}
          <a href="https://www.linkedin.com/in/saransh-bangar/" target="_blank" rel="noreferrer" style={{ color: "#8be9fd" }}>
            in/saransh-bangar
          </a>
        </div>
        <div>
          <span style={{ color: "#4af626" }}>GITHUB </span>{" "}
          <a href="https://github.com/SaranshBangar" target="_blank" rel="noreferrer" style={{ color: "#8be9fd" }}>
            @SaranshBangar
          </a>
        </div>
      </div>
    ),
  },
  resume: {
    desc: "Open CV",
    out: () => (
      <div>
        Opening CV in new tab...{" "}
        <a target="_blank" rel="noreferrer" style={{ color: "#8be9fd", textDecoration: "underline" }} href={RESUME_URL}>
          (link)
        </a>
      </div>
    ),
    side: () => window.open(RESUME_URL, "_blank"),
  },
  whoami: {
    desc: "Personal philosophy",
    out: () => (
      <div style={{ maxWidth: 680, fontStyle: "italic", color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
        “An engineer drawn to the intersection of clean code and financial systems. I build things people actually use, so they had better be fast,
        observable, and quiet.”
      </div>
    ),
  },
  ls: {
    desc: "List directory structure",
    out: () => (
      <pre style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>
        {`drwxr-xr-x  saransh  staff   projects/
drwxr-xr-x  saransh  staff   experience/
drwxr-xr-x  saransh  staff   words/
-rw-r--r--  saransh  staff   about.txt
-rw-r--r--  saransh  staff   resume.pdf
-rw-r--r--  saransh  staff   .ssh/        # nope
`}
      </pre>
    ),
  },
  current: {
    desc: "What I'm focused on now",
    out: () => (
      <div style={{ lineHeight: 1.6 }}>
        <div>· Electronic Trading tooling at Morgan Stanley</div>
        <div>· Building trader-facing surfaces in 3Forge + Python</div>
        <div>· Going deeper on Snowflake + time-series ergonomics</div>
        <div>
          · Reading: <em>Designing Data-Intensive Applications</em>
        </div>
      </div>
    ),
  },
  github: {
    desc: "Open GitHub profile",
    out: () => (
      <div>
        Opening GitHub →{" "}
        <a target="_blank" rel="noreferrer" style={{ color: "#8be9fd" }} href="https://github.com/SaranshBangar">
          @SaranshBangar
        </a>
      </div>
    ),
    side: () => window.open("https://github.com/SaranshBangar", "_blank"),
  },
  linkedin: {
    desc: "Open LinkedIn",
    out: () => (
      <div>
        Opening LinkedIn →{" "}
        <a target="_blank" rel="noreferrer" style={{ color: "#8be9fd" }} href="https://www.linkedin.com/in/saransh-bangar/">
          in/saransh-bangar
        </a>
      </div>
    ),
    side: () => window.open("https://www.linkedin.com/in/saransh-bangar/", "_blank"),
  },
  theme: { desc: "Set color theme (matrix | amber | mono)", out: () => null },
  sudo: {
    desc: "Try your luck",
    out: () => (
      <div style={{ color: "#ff5555" }}>
        Permission denied:{" "}
        <span style={{ color: "rgba(255,255,255,0.7)" }}>user 'visitor' is not in the sudoers file. This incident has been logged.</span>
      </div>
    ),
  },
  clear: { desc: "Clear the terminal", out: () => null },
};

const BOOT_LINES = [
  "Booting bangar@portfolio v3.0.0 ...",
  "Loading kernel modules ............... [ ok ]",
  "Mounting /experience, /projects, /words [ ok ]",
  "Starting tradetech daemon ............. [ ok ]",
  "Welcome. Type `help` to see available commands.",
];

function Prompt({ accent }: { accent: string }) {
  return (
    <span style={{ fontFamily: "var(--mono)", fontSize: 14, whiteSpace: "nowrap" }}>
      <span style={{ color: accent }}>saransh</span>
      <span style={{ color: "rgba(255,255,255,0.6)" }}>@</span>
      <span style={{ color: "#8be9fd" }}>portfolio</span>
      <span style={{ color: "rgba(255,255,255,0.6)" }}>:</span>
      <span style={{ color: "#ffb86c" }}>~/dev</span>
      <span style={{ color: "rgba(255,255,255,0.6)" }}>$</span>
    </span>
  );
}

function Panel({ title, children, accent }: { title: string; children: React.ReactNode; accent: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: accent,
          marginBottom: 8,
          paddingBottom: 4,
          borderBottom: `1px dashed ${accent}40`,
        }}
      >
        {title}
      </div>
      <div style={{ display: "grid", gap: 4 }}>{children}</div>
    </div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 8 }}>
      <span style={{ color: accent }}>{k}</span>
      <span style={{ color: "rgba(255,255,255,0.78)" }}>{v}</span>
    </div>
  );
}

function Hint({ k, v, accent }: { k: string; v: string; accent: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "70px 1fr", gap: 8 }}>
      <span
        style={{
          color: accent,
          border: `1px solid ${accent}55`,
          padding: "0px 6px",
          borderRadius: 3,
          fontSize: 10,
          textAlign: "center",
          letterSpacing: "0.04em",
        }}
      >
        {k}
      </span>
      <span style={{ color: "rgba(255,255,255,0.7)" }}>{v}</span>
    </div>
  );
}

export default function Terminal() {
  const router = useRouter();
  const goHome = () => router.push("/");

  const [theme, setThemeState] = useState<TermTheme>("matrix");
  const palette = useMemo(() => {
    if (theme === "amber") return { fg: "#ffb000", accent: "#ffb000", bg: "#0a0700" };
    if (theme === "mono") return { fg: "#e5e5e5", accent: "#ffffff", bg: "#0a0a0a" };
    return { fg: "#4af626", accent: "#4af626", bg: "#050f05" };
  }, [theme]);

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [input, setInput] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [booted, setBooted] = useState(false);
  const [time, setTime] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // boot sequence, schedule each line on its own timer
  useEffect(() => {
    setHistory([]);
    const timers = BOOT_LINES.map((line, idx) =>
      setTimeout(
        () => {
          setHistory((h) => [...h, { kind: "boot", text: line }]);
          if (idx === BOOT_LINES.length - 1) setBooted(true);
        },
        (idx + 1) * 220,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  // clock
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // esc returns to portfolio
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") goHome();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // autoscroll
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  const cmdNames = Object.keys(COMMANDS);
  const suggestions = useMemo(() => {
    if (!input) return [] as string[];
    return cmdNames
      .filter((c) => c.toLowerCase().startsWith(input.trim().toLowerCase()) && c.toLowerCase() !== input.trim().toLowerCase())
      .slice(0, 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setHist((h) => [cmd, ...h]);
    setHistIdx(-1);
    if (cmd === "clear" || cmd === "cls") {
      setHistory([]);
      return;
    }
    if (cmd.startsWith("theme")) {
      const arg = cmd.split(/\s+/)[1];
      const ok = ["matrix", "amber", "mono"].includes(arg);
      setHistory((h) => [
        ...h,
        { kind: "cmd", text: cmd },
        {
          kind: "out",
          node: ok ? (
            <div>
              Theme set → <span style={{ color: palette.accent }}>{arg}</span>
            </div>
          ) : (
            <div style={{ color: "#ff5555" }}>
              theme: usage <span style={{ color: "rgba(255,255,255,0.7)" }}>theme [matrix|amber|mono]</span>
            </div>
          ),
        },
      ]);
      if (ok) setThemeState(arg as TermTheme);
      return;
    }
    const entry = COMMANDS[cmd];
    setHistory((h) => [...h, { kind: "cmd", text: cmd }]);
    if (entry) {
      const node = entry.out();
      if (node) setHistory((h) => [...h, { kind: "out", node }]);
      if (entry.side) setTimeout(() => entry.side!(), 400);
    } else {
      setHistory((h) => [
        ...h,
        {
          kind: "out",
          node: (
            <div style={{ color: "#ff5555" }}>
              command not found: <span style={{ color: "rgba(255,255,255,0.8)" }}>{cmd}</span>, try{" "}
              <span style={{ color: palette.accent }}>help</span>
            </div>
          ),
        },
      ]);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions[0]) setInput(suggestions[0]);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const ni = Math.min(histIdx + 1, hist.length - 1);
      if (ni >= 0) {
        setHistIdx(ni);
        setInput(hist[ni]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = histIdx - 1;
      if (ni < 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(ni);
        setInput(hist[ni]);
      }
    } else if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setHistory([]);
    }
  };

  return (
    <div
      className="dev-text-highlight"
      style={{
        minHeight: "100vh",
        height: "100vh",
        background: palette.bg,
        color: palette.fg,
        fontFamily: "var(--mono)",
        display: "flex",
        flexDirection: "column",
        backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0, rgba(0,0,0,0.16) 1px, transparent 1px, transparent 3px), radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)`,
      }}
    >
      {/* top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 20px",
          borderBottom: `1px solid ${palette.fg}33`,
          fontSize: 12,
          letterSpacing: "0.04em",
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>
          <button
            onClick={goHome}
            title="Close terminal, back to portfolio"
            style={{ width: 12, height: 12, borderRadius: 999, background: "#ff5f56", border: 0, padding: 0 }}
          />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#ffbd2e" }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#27c93f" }} />
        </div>
        <div style={{ flex: 1, textAlign: "center", color: `${palette.fg}b3` }}>bangar@portfolio: ~/dev, zsh</div>
        <button onClick={goHome} style={{ color: `${palette.fg}cc`, fontSize: 11, letterSpacing: "0.06em" }}>
          ← back to portfolio
        </button>
      </div>

      {/* body */}
      <div className="term-body">
        {/* sidebar */}
        <aside
          className="term-aside"
          style={{
            padding: "20px 20px",
            borderRight: `1px solid ${palette.fg}22`,
            display: "flex",
            flexDirection: "column",
            gap: 20,
            fontSize: 12,
            overflow: "auto",
          }}
        >
          <pre style={{ color: palette.accent, fontSize: 9.5, lineHeight: 1.2 }}>{ASCII_LOGO}</pre>

          <Panel title="status" accent={palette.accent}>
            <Row k="user" v="saransh bangar" accent={palette.accent} />
            <Row k="org" v="Morgan Stanley" accent={palette.accent} />
            <Row k="tz" v="Asia/Kolkata" accent={palette.accent} />
            <Row k="time" v={time} accent={palette.accent} />
            <Row
              k="up"
              v={(() => {
                const now = new Date();
                const mar2024 = new Date(2024, 2, 1);
                const diff = now.getTime() - mar2024.getTime();
                const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
                const months = Math.floor((diff % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000));
                return `${years}y ${months}mo`;
              })()}
              accent={palette.accent}
            />
          </Panel>

          <Panel title="quick refs" accent={palette.accent}>
            {["help", "about", "projects", "skills", "experience", "contact", "resume", "whoami"].map((c) => (
              <button
                key={c}
                onClick={() => runCommand(c)}
                style={{
                  display: "block",
                  textAlign: "left",
                  padding: "3px 0",
                  color: `${palette.fg}d0`,
                  fontFamily: "var(--mono)",
                  fontSize: 12,
                  width: "100%",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = palette.accent)}
                onMouseLeave={(e) => (e.currentTarget.style.color = `${palette.fg}d0`)}
              >
                <span style={{ color: palette.accent }}>›</span> {c}
              </button>
            ))}
          </Panel>

          <Panel title="hints" accent={palette.accent}>
            <Hint k="Tab" v="autocomplete" accent={palette.accent} />
            <Hint k="↑/↓" v="history" accent={palette.accent} />
            <Hint k="^L" v="clear" accent={palette.accent} />
            <Hint k="theme" v="matrix·amber·mono" accent={palette.accent} />
          </Panel>
        </aside>

        {/* terminal pane */}
        <div
          ref={scrollRef}
          onClick={() => inputRef.current?.focus()}
          style={{ padding: "20px 28px", overflowY: "auto", overflowX: "hidden", fontSize: 14, lineHeight: 1.55, cursor: "text" }}
        >
          {/* header */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              paddingBottom: 12,
              borderBottom: `1px dashed ${palette.fg}33`,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            <span style={{ color: palette.accent, fontSize: 18 }}>Saransh Bangar</span>
            <span style={{ color: `${palette.fg}99` }}>Software Engineer · @ Morgan Stanley</span>
            <span style={{ marginLeft: "auto", color: `${palette.fg}99` }}>{time} IST</span>
          </div>

          {/* boot + history */}
          {history.map((h, i) => {
            if (h.kind === "boot")
              return (
                <div key={i} style={{ color: `${palette.fg}b0`, marginBottom: 2 }}>
                  <span style={{ color: palette.accent }}>[boot]</span> {h.text}
                </div>
              );
            if (h.kind === "cmd")
              return (
                <div key={i} style={{ marginTop: 14 }}>
                  <Prompt accent={palette.accent} /> <span style={{ color: "#fff" }}>{h.text}</span>
                </div>
              );
            return (
              <div key={i} style={{ padding: "4px 0 8px 0" }}>
                {h.node}
              </div>
            );
          })}

          {/* prompt */}
          {booted && (
            <div style={{ marginTop: 12, position: "relative" }}>
              <span style={{ display: "inline-flex", gap: 8, width: "100%" }}>
                <Prompt accent={palette.accent} />
                <span style={{ position: "relative", flex: 1 }}>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKey}
                    autoFocus
                    spellCheck={false}
                    aria-label="terminal input"
                    style={{
                      background: "transparent",
                      border: 0,
                      outline: 0,
                      color: "#fff",
                      fontFamily: "var(--mono)",
                      fontSize: 14,
                      width: "100%",
                      caretColor: palette.accent,
                    }}
                  />
                  {/* inline ghost suggestion */}
                  {suggestions[0] && input && (
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        pointerEvents: "none",
                        color: `${palette.fg}55`,
                        fontFamily: "var(--mono)",
                        fontSize: 14,
                      }}
                    >
                      <span style={{ color: "transparent" }}>{input}</span>
                      {suggestions[0].slice(input.trim().length)}
                    </span>
                  )}
                  {/* blinking cursor when empty */}
                  {!input && (
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 2,
                        width: 8,
                        height: 16,
                        background: palette.accent,
                        animation: "blink 1s steps(2) infinite",
                      }}
                    />
                  )}
                </span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* status bar */}
      <div
        style={{
          borderTop: `1px solid ${palette.fg}22`,
          padding: "8px 20px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          fontSize: 11,
          color: `${palette.fg}aa`,
          letterSpacing: "0.04em",
          flexWrap: "wrap",
        }}
      >
        <span>
          <span style={{ color: palette.accent }}>●</span> connected
        </span>
        <span>main</span>
        <span>{cmdNames.length} commands</span>
        <span>tab · autocomplete</span>
        <span style={{ marginLeft: "auto" }}>esc-key returns to portfolio</span>
        <button onClick={goHome} style={{ color: palette.accent }}>
          ↗ portfolio
        </button>
      </div>
    </div>
  );
}
