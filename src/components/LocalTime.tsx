"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface LocalTimeProps {
  iana: string;
  utcOffset: string;
}

function formatColomboTime(iana: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: iana,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function LocalTime({ iana, utcOffset }: LocalTimeProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatColomboTime(iana));
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, [iana]);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#8C96A8] sm:text-xs">
      <Clock
        className="h-3 w-3 shrink-0 text-[#6B768A]"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>
        {utcOffset}
        {time ? ` · ${time}` : ""}
      </span>
    </span>
  );
}
