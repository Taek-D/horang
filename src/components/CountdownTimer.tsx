"use client";

import { useEffect, useState } from "react";

type Props = {
  endsInHours: number;
  prefix?: string;
  className?: string;
};

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function CountdownTimer({
  endsInHours,
  prefix = "⏱ 주문 마감까지",
  className
}: Props) {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const d = Date.now() + endsInHours * 60 * 60 * 1000;
    setDeadline(d);
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [endsInHours]);

  let label = "--:--:--";
  if (deadline !== null && now !== null) {
    const diff = Math.max(0, deadline - now);
    const h = Math.floor(diff / 3_600_000);
    const m = Math.floor((diff % 3_600_000) / 60_000);
    const s = Math.floor((diff % 60_000) / 1000);
    label = `${pad(h)}:${pad(m)}:${pad(s)}`;
  }

  return (
    <span
      suppressHydrationWarning
      className={
        className ??
        "inline-flex items-center gap-1 rounded-chip px-2.5 py-1 text-[12px] font-medium"
      }
      style={{
        background: "rgba(255, 103, 103, 0.08)",
        color: "#D83C3C",
        border: "1px solid #FF6767"
      }}
    >
      <span>{prefix}</span>
      <span className="tabular-nums">{label}</span>
    </span>
  );
}
