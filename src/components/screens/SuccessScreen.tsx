import { Check, Plus } from "lucide-react";
import { useEffect } from "react";
import { centsToBRL, nowHM } from "../../lib/helpers";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface SuccessScreenProps {
  amountCents: number;
  payer: string;
  onNew: () => void;
  onHome: () => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function SuccessScreen({ amountCents, payer, onNew, onHome }: SuccessScreenProps) {
  useEffect(() => {
    const t = setTimeout(onHome, 4000);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex h-full flex-col items-center justify-center bg-emerald-950 px-6 text-center text-white">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400 text-emerald-950">
          <Check className="h-7 w-7" strokeWidth={3} />
        </div>
      </div>
      <div className="font-display text-[20px] font-semibold">
        Pagamento confirmado!
      </div>
      <div className="mt-2 font-display text-[32px] font-semibold tabular-nums text-emerald-300">
        {centsToBRL(amountCents)}
      </div>
      <div className="mt-1 text-[13px] text-emerald-200/70">
        recebido de {payer} · {nowHM()}
      </div>

      <div className="mt-10 flex w-full max-w-[280px] flex-col gap-2.5">
        <button
          onClick={onNew}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 text-[14px] font-medium text-emerald-950 active:bg-emerald-300"
        >
          <Plus className="h-4.5 w-4.5" strokeWidth={2.5} /> Novo recebimento
        </button>
        <button
          onClick={onHome}
          className="flex h-12 items-center justify-center rounded-xl text-[14px] font-medium text-emerald-200/80 active:bg-emerald-900/40"
        >
          Voltar ao início
        </button>
      </div>
    </div>
  );
}
