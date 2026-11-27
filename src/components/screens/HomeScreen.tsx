import { AlertTriangle, Check, Clock3, QrCode } from "lucide-react";
import { useState } from "react";
import { centsToBRL, timeHM, todayLong } from "../../lib/helpers";
import type { Readiness, Receipt } from "../../types";

// ---------------------------------------------------------------------------
// Sub-component: ReceiptRow
// ---------------------------------------------------------------------------

function ReceiptRow({ r, isNew }: { r: Receipt; isNew?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3.5 ${
        isNew ? "animate-[slide-down_2.5s_ease-out]" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-4 w-4" strokeWidth={3} />
        </div>
        <div>
          <div className="font-medium text-stone-700">
            {r.payerName || "Pagador não identificado"}
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-stone-400">
            <Clock3 className="h-3 w-3" /> {timeHM(r.createdAt)}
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
  readiness: Readiness;
  receipts: Receipt[];
  onShowQr: () => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function HomeScreen({ readiness, receipts, onShowQr }: HomeScreenProps) {
  // Guardamos os IDs que já estavam na lista ao abrir a tela
  const [initialIds] = useState(() => new Set(receipts.map((r) => r.id)));

  const total = receipts.reduce((s, r) => s + r.amountCents, 0);
  const blocked = !readiness.ready;

  return (
    <div className="flex h-full flex-col bg-stone-50">
      <div className="bg-white px-4 pb-5 pt-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
          {todayLong()}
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

      {blocked && (
        <div className="mx-4 mt-3 flex items-start gap-2.5 rounded-lg bg-amber-50 px-3.5 py-3 ring-1 ring-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <div className="text-[12.5px] font-medium text-amber-800">
              {readiness.inactiveAccount
                ? "Conta suspensa"
                : readiness.missingKeys
                  ? "Chave Pix ausente"
                  : readiness.missingCertificate
                    ? "Certificado bancário ausente"
                    : "Configuração pendente"}
            </div>
            <div className="mt-0.5 text-[11.5px] text-amber-700">
              {
                "Fale com o administrador do sistema para resolver as pendências deste caixa."
              }
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto pb-28">
        {receipts.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 pt-14 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-300">
              <QrCode className="h-5 w-5" />
            </div>
            <div className="text-[13.5px] font-medium text-stone-600">
              Nenhum recebimento ainda
            </div>
            <div className="mt-1 text-[12px] text-stone-400">
              Mostre o QR Code do caixa para o cliente pagar.
            </div>
          </div>
        ) : (
          <div className="mt-3 divide-y divide-stone-100 bg-white">
            {receipts.map((r) => (
              <ReceiptRow key={r.id} r={r} isNew={!initialIds.has(r.id)} />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={onShowQr}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-white shadow-lg shadow-emerald-900/20 active:bg-emerald-700 cursor-pointer disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
      >
        <QrCode className="h-5 w-5" strokeWidth={2.5} />
        <span className="text-[14px] font-medium">Mostrar QR do caixa</span>
      </button>
    </div>
  );
}
