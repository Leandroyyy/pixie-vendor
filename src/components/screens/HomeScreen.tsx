import { Check, Clock3, Plus, QrCode } from "lucide-react";
import { centsToBRL } from "../../lib/helpers";
import type { PdvAccount, Receipt } from "../../types";

// ---------------------------------------------------------------------------
// Sub-component: ReceiptRow
// ---------------------------------------------------------------------------

function ReceiptRow({ r }: { r: Receipt }) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-4 w-4" strokeWidth={3} />
        </div>
        <div>
          <div className="text-[13.5px] font-medium text-stone-800">
            {r.payer}
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-stone-400">
            <Clock3 className="h-3 w-3" /> {r.time}
          </div>
        </div>
      </div>
      <div className="font-mono text-[14px] font-medium tabular-nums text-emerald-700">
        {centsToBRL(r.amountCents)}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface HomeScreenProps {
  pdv: PdvAccount;
  receipts: Receipt[];
  onNew: () => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function HomeScreen({ receipts, onNew }: HomeScreenProps) {
  const total = receipts.reduce((s, r) => s + r.amountCents, 0);

  return (
    <div className="flex h-full flex-col bg-stone-50">
      <div className="bg-white px-4 pb-5 pt-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
          {new Date()
            .toLocaleDateString("pt-BR", {
              weekday: "long",
              day: "2-digit",
              month: "long",
            })
            .replace(/^\w/, (c) => c.toUpperCase())}
        </div>
        <div className="mt-1 font-display text-[15px] font-semibold text-stone-800">
          Recebimentos de hoje
        </div>
        <div className="mt-4 rounded-xl bg-emerald-950 px-4 py-4">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-500">
            Total recebido
          </div>
          <div className="mt-1 font-display text-[28px] font-semibold tabular-nums text-white">
            {centsToBRL(total)}
          </div>
          <div className="mt-1 text-[11.5px] text-emerald-300/80">
            {receipts.length} pagamento{receipts.length === 1 ? "" : "s"}{" "}
            confirmado{receipts.length === 1 ? "" : "s"}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {receipts.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 pt-16 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-300">
              <QrCode className="h-5 w-5" />
            </div>
            <div className="text-[13.5px] font-medium text-stone-600">
              Nenhum recebimento ainda
            </div>
            <div className="mt-1 text-[12px] text-stone-400">
              Toque no botão abaixo para gerar seu primeiro QR Code do dia.
            </div>
          </div>
        ) : (
          <div className="mt-3 divide-y divide-stone-100 bg-white">
            {receipts.map((r) => (
              <ReceiptRow key={r.id} r={r} />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={onNew}
        className="fixed bottom-6 right-6 flex h-15 items-center gap-2 rounded-full bg-emerald-600 px-5 py-4 text-white shadow-lg shadow-emerald-900/20 active:bg-emerald-700"
        style={{ maxWidth: "calc(100% - 3rem)" }}
      >
        <Plus className="h-5 w-5" strokeWidth={2.5} />
        <span className="text-[14px] font-medium">Novo recebimento</span>
      </button>
    </div>
  );
}
