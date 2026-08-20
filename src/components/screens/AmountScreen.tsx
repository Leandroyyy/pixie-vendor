import { ArrowLeft, QrCode } from "lucide-react";
import { useState } from "react";
import { centsToBRL } from "../../lib/helpers";
import { Keypad } from "../ui/Keypad";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface AmountScreenProps {
  onBack: () => void;
  onGenerate: (cents: number) => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function AmountScreen({ onBack, onGenerate }: AmountScreenProps) {
  const [cents, setCents] = useState(0);
  const MAX = 99999999; // R$ 999.999,99

  const addDigit = (d: string) => {
    setCents((c) => {
      const next = c * 10 + Number(d);
      return next > MAX ? c : next;
    });
  };
  const backspace = () => setCents((c) => Math.floor(c / 10));

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-stone-100 px-4 py-3.5">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-md text-stone-500 hover:bg-stone-50"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div className="font-display text-[15px] font-semibold text-stone-800">
          Novo recebimento
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="font-mono text-[12px] uppercase tracking-wider text-stone-400">
          Valor a cobrar
        </div>
        <div
          className={`mt-2 font-display text-[42px] font-semibold tabular-nums ${cents > 0 ? "text-stone-800" : "text-stone-300"}`}
        >
          {centsToBRL(cents)}
        </div>
      </div>

      <div className="px-5 pb-6">
        <Keypad
          onDigit={addDigit}
          onBackspace={backspace}
          extraBottomLeft={
            <button
              onClick={() => setCents(0)}
              className="flex h-14 w-full items-center justify-center rounded-xl bg-stone-100 text-[13px] font-medium text-stone-500 active:bg-stone-200"
            >
              Limpar
            </button>
          }
        />
        <button
          disabled={cents === 0}
          onClick={() => onGenerate(cents)}
          className={`mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-xl py-3.5 text-[14.5px] font-medium text-white transition-colors ${
            cents > 0
              ? "bg-emerald-600 active:bg-emerald-700"
              : "cursor-not-allowed bg-stone-300"
          }`}
        >
          <QrCode className="h-4.5 w-4.5" /> Gerar QR Code
        </button>
      </div>
    </div>
  );
}
