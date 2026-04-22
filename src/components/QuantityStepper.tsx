"use client";

import { useState } from "react";

type Props = {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
};

export default function QuantityStepper({
  value,
  defaultValue = 0,
  min = 0,
  max = 99,
  onChange
}: Props) {
  const [inner, setInner] = useState<number>(defaultValue);
  const qty = value ?? inner;

  const update = (next: number) => {
    const clamped = Math.max(min, Math.min(max, next));
    if (value === undefined) setInner(clamped);
    onChange?.(clamped);
  };

  const empty = qty <= 0;

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="수량 감소"
        disabled={empty}
        onClick={() => update(qty - 1)}
        className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-soft disabled:text-ink-disabled disabled:bg-white"
      >
        <span className="text-lg leading-none">−</span>
      </button>

      <span
        className="min-w-[20px] text-center text-[15px] font-semibold tabular-nums"
        style={{ color: empty ? "#ADACB9" : "#26262C" }}
      >
        {qty}
      </span>

      <button
        type="button"
        aria-label="수량 증가"
        onClick={() => update(qty + 1)}
        className={
          empty
            ? "w-9 h-9 rounded-full bg-brand-green text-white flex items-center justify-center shadow-[0_2px_6px_rgba(58,165,93,0.35)]"
            : "w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-soft"
        }
      >
        <span className="text-lg leading-none">＋</span>
      </button>
    </div>
  );
}
