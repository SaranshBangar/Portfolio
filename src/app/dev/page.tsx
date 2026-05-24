"use client";

import { useEffect } from "react";
import Terminal from "@/app/dev/components/terminal";

export default function DevPage() {
  useEffect(() => {
    document.title = "Saransh Bangar, dev";
  }, []);

  return <Terminal />;
}
