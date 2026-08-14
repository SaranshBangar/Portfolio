"use client";

import { useEffect, useState } from "react";

type LiveClockProps = {
  city: string;
  timeZone: string;
};

function formatTime(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  })
    .format(date)
    .replace(/\s+/g, "")
    .toLowerCase();
}

export default function LiveClock({ city, timeZone }: LiveClockProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="clock" aria-live="polite">
      {formatTime(now, timeZone)} in {city}
    </p>
  );
}
