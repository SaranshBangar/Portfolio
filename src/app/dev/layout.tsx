"use client";

export default function DevLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ height: "100vh", overflow: "hidden" }}>{children}</div>;
}
