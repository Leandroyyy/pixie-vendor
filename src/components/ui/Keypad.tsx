import { Delete } from "lucide-react";
import type { ReactNode } from "react";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface KeypadProps {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  extraBottomLeft?: ReactNode;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Keypad({ onDigit, onBackspace, extraBottomLeft = null }: KeypadProps) {
  const keys = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "left", "0", "back",
  ];

  return (
    <div className="grid grid-cols-3 gap-2.5">
      {keys.map((k, i) => {
        if (k === "left") {
          return <div key={i}>{extraBottomLeft}</div>;
        }
        if (k === "back") {
          return (
            <button
              key={i}
              onClick={onBackspace}
              className="flex h-14 items-center justify-center rounded-xl bg-stone-100 text-stone-500 active:bg-stone-200"
            >
              <Delete className="h-5 w-5" />
            </button>
          );
        }
        return (
          <button
            key={i}
            onClick={() => onDigit(k)}
            className="flex h-14 items-center justify-center rounded-xl bg-stone-100 font-display text-[20px] font-semibold text-stone-700 active:bg-stone-200"
          >
            {k}
          </button>
        );
      })}
    </div>
  );
}
