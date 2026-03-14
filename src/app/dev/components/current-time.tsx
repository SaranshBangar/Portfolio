"use client";

import React, { useEffect } from "react";

const CurrentTime = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [sensexData, setSensexData] = React.useState<{ perchg: string; isPositive: boolean } | null>(null);

  useEffect(() => {
    fetch("https://query1.finance.yahoo.com/v8/finance/chart/^NSEI")
      .then((res) => res.json())
      .then((data) => {
        if (data?.chart?.result?.[0]?.meta) {
          const meta = data.chart.result[0].meta;
          const currentPrice = meta.regularMarketPrice;
          const prevClose = meta.chartPreviousClose;

          if (currentPrice && prevClose) {
            const perchg = (((currentPrice - prevClose) / prevClose) * 100).toFixed(2);
            setSensexData({
              perchg: perchg,
              isPositive: parseFloat(perchg) >= 0,
            });
          }
        }
      })
      .catch((err) => console.error("Error fetching Nifty data:", err));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedDate = currentTime.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <section className="flex justify-end md:justify-between items-center h-full w-full p-4">
      <p className="hidden md:block">bangar@portfolio:~$</p>
      <div className="flex items-center gap-4">
        {sensexData && (
          <p className={`flex items-center gap-1 ${sensexData.isPositive ? "text-green-500" : "text-red-500"}`}>
            <span>{sensexData.isPositive ? "↑" : "↓"}</span>
            <span>{Math.abs(parseFloat(sensexData.perchg))}%</span>
          </p>
        )}
        <p>
          {formattedDate}, {formattedTime}
        </p>
      </div>
    </section>
  );
};

export default CurrentTime;
