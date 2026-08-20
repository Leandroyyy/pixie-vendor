import { Check, Loader2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { centsToBRL } from "../../lib/helpers";
import type { PdvAccount } from "../../types";
import { QrCodeSvg } from "../ui/QrCodeSvg";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface QrScreenProps {
  pdv: PdvAccount;
  amountCents: number;
  onBack: () => void;
  onConfirmed: (txid: string) => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function QrScreen({ pdv, amountCents, onBack, onConfirmed }: QrScreenProps) {
  const txid = useMemo(
    () => `${pdv.prefix}-${Math.floor(1000 + Math.random() * 9000)}`,
    [pdv],
  );
  const [elapsed, setElapsed] = useState(0);
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    const tick = setInterval(() => setElapsed((e) => e + 1), 1000);
    const delay = 3500 + Math.random() * 3500;
    const done = setTimeout(() => {
      setDetected(true);
      setTimeout(() => onConfirmed(txid), 550);
    }, delay);
    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const seed = `${txid}-${amountCents}`;

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-stone-100 px-4 py-3.5">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-md text-stone-500 hover:bg-stone-50"
        >
          <X className="h-4.5 w-4.5" />
        </button>
        <div className="font-display text-[15px] font-semibold text-stone-800">
          Cobrar via Pix
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center px-6 pt-6">
        <div className="font-display text-[26px] font-semibold tabular-nums text-stone-800">
          {centsToBRL(amountCents)}
        </div>

        <div
          className={`mt-5 rounded-2xl border-2 p-3 transition-colors ${detected ? "border-emerald-300" : "border-stone-100"}`}
        >
          <QrCodeSvg seed={seed} size={200} />
        </div>

        <div className="mt-4 font-mono text-[11.5px] text-stone-400">
          txid {txid}
        </div>

        <div className="mt-6 flex items-center gap-2">
          {detected ? (
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[12.5px] font-medium text-emerald-700 ring-1 ring-emerald-200">
              <Check className="h-3.5 w-3.5" strokeWidth={3} /> Pagamento
              identificado
            </span>
          ) : (
            <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[12.5px] font-medium text-amber-700 ring-1 ring-amber-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-amber-500" />
              </span>
              Aguardando pagamento
            </span>
          )}
        </div>
        <div className="mt-2 font-mono text-[11px] text-stone-300">
          lendo extrato · {String(Math.floor(elapsed / 60)).padStart(2, "0")}:
          {String(elapsed % 60).padStart(2, "0")}
        </div>
      </div>

      <div className="px-5 pb-8 pt-4">
        <div className="text-center text-[12px] text-stone-400">
          Peça para o cliente escanear o QR Code ou usar o Pix Copia e Cola.
        </div>
      </div>
    </div>
  );
}
