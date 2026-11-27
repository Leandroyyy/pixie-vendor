import { AlertTriangle, ArrowLeft, Check, Copy, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { centsToBRL, timeHM } from "../../lib/helpers";
import type {
  AccountConfig,
  PdvAccount,
  Readiness,
  Receipt,
} from "../../types";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface QrScreenProps {
  pdv: PdvAccount;
  account: AccountConfig;
  readiness: Readiness;
  qrInfo: any;
  receipts: Receipt[];
  onBack: () => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function QrScreen({
  pdv,
  account,
  readiness,
  qrInfo,
  receipts,
  onBack,
}: QrScreenProps) {
  const [copied, setCopied] = useState(false);
  const [flash, setFlash] = useState<Receipt | null>(null);
  const prevReceiptsCount = useRef(receipts.length);

  const blocked = !readiness.ready;

  useEffect(() => {
    if (receipts.length > prevReceiptsCount.current) {
      // Assuming new receipts are at the beginning of the array
      setFlash(receipts[0]);
      const timer = setTimeout(() => setFlash(null), 2600);
      prevReceiptsCount.current = receipts.length;
      return () => clearTimeout(timer);
    }
  }, [receipts]);

  const copy = () => {
    if (qrInfo?.emvPayload) {
      navigator.clipboard?.writeText(qrInfo.emvPayload).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="relative flex h-full flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-stone-100 px-4 py-3.5">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-md text-stone-500 hover:bg-stone-50"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div className="font-display text-[15px] font-semibold text-stone-800">
          QR Code do caixa
        </div>
      </div>

      {blocked ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="font-display text-[16px] font-semibold text-stone-800">
            {readiness.inactiveAccount
              ? "Conta suspensa"
              : readiness.missingKeys
                ? "Chave Pix ausente"
                : readiness.missingCertificate
                  ? "Certificado bancário ausente"
                  : "Configuração pendente"}
          </div>
          <div className="mt-2 max-w-[280px] text-[13px] text-stone-500">
            {
              "Fale com o administrador do sistema para resolver as pendências deste caixa."
            }
          </div>
          <button className="mt-6 flex items-center gap-2 rounded-lg border border-stone-200 px-4 py-2.5 text-[13px] font-medium text-stone-600 active:bg-stone-50">
            <RefreshCw className="h-3.5 w-3.5" /> Verificar novamente
          </button>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center overflow-y-auto px-6 pt-5">
          <div className="text-center">
            <div className="font-display text-[15px] font-semibold text-stone-800">
              {qrInfo?.merchantName || account.businessName}
            </div>
            <div className="mt-0.5 text-[12px] text-stone-400">
              O cliente escaneia e digita o valor
            </div>
          </div>

          <div className="mt-4 rounded-2xl border-2 border-stone-100 p-3">
            {qrInfo?.imageUrlSvg ? (
              <img
                src={qrInfo.imageUrlSvg}
                width={200}
                height={200}
                alt="QR Code Pix"
              />
            ) : (
              <div className="flex h-[200px] w-[200px] items-center justify-center text-stone-300">
                Carregando...
              </div>
            )}
          </div>

          <div className="mt-3 font-mono text-[11px] text-stone-400">
            {pdv.name}
          </div>

          <button
            onClick={copy}
            className="mt-5 flex w-full max-w-[300px] items-center justify-center gap-2 rounded-xl bg-stone-100 px-4 py-3 text-[13.5px] font-medium text-stone-700 active:bg-stone-200"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" strokeWidth={3} />{" "}
                Código copiado
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copiar Pix Copia e Cola
              </>
            )}
          </button>

          <div className="mt-5 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[12.5px] text-stone-500">
              Aguardando pagamentos neste caixa
            </span>
          </div>

          <div className="mb-6 mt-2 px-4 text-center font-mono text-[10.5px] leading-relaxed text-stone-300">
            os pagamentos aparecem automaticamente
            <br />
            na lista de recebimentos
          </div>
        </div>
      )}

      {flash && (
        <div className="absolute inset-x-4 bottom-6 flex items-center gap-3 rounded-xl bg-emerald-950 px-4 py-3.5 shadow-lg">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-emerald-950">
            <Check className="h-5 w-5" strokeWidth={3} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-display text-[15px] font-semibold tabular-nums text-white">
              {centsToBRL(flash.amountCents)}
            </div>
            <div className="truncate text-[11.5px] text-emerald-300/80">
              recebido de {flash.payerName} · {timeHM(flash.createdAt)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
