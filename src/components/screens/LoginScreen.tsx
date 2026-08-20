import { Delete, Loader2, Radio } from "lucide-react";
import { useEffect, useState } from "react";
import { PDV_ACCOUNTS } from "../../data/accounts";
import type { PdvAccount } from "../../types";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface LoginScreenProps {
  onSuccess: (account: PdvAccount) => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function LoginScreen({ onSuccess }: LoginScreenProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (code.length === 6) {
      setChecking(true);
      const t = setTimeout(() => {
        const account = PDV_ACCOUNTS[code];
        if (account) {
          onSuccess(account);
        } else {
          setError(true);
          setChecking(false);
          setTimeout(() => {
            setCode("");
            setError(false);
          }, 650);
        }
      }, 500);
      return () => clearTimeout(t);
    }
  }, [code]); // eslint-disable-line react-hooks/exhaustive-deps

  const addDigit = (d: string) => {
    if (checking || code.length >= 6) return;
    setCode((c) => c + d);
  };
  const backspace = () => {
    if (checking) return;
    setCode((c) => c.slice(0, -1));
  };

  return (
    <div className="flex h-full flex-col bg-emerald-950 px-6 pb-8 pt-14 text-white">
      <div className="mb-10 flex flex-col items-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400 text-emerald-950">
          <Radio className="h-6 w-6" strokeWidth={2.5} />
        </div>
        <div className="font-display text-[20px] font-semibold">Pixie</div>
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-500">
          PixFree · PDV
        </div>
      </div>

      <div className="mb-8 text-center">
        <div className="font-display text-[16px] font-medium text-stone-100">
          Código de acesso
        </div>
        <div className="mt-1 text-[12.5px] text-emerald-200/70">
          Digite o código de 6 dígitos do seu caixa
        </div>
      </div>

      <div
        className={`mb-10 flex justify-center gap-2.5 ${error ? "animate-[shake_0.35s]" : ""}`}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`flex h-11 w-9 items-center justify-center rounded-lg border-2 font-mono text-[18px] font-semibold transition-colors ${
              error
                ? "border-rose-400 bg-rose-500/10 text-rose-300"
                : i < code.length
                  ? "border-emerald-400 bg-emerald-400/10 text-emerald-200"
                  : "border-emerald-800 text-transparent"
            }`}
          >
            {code[i] ? "•" : ""}
          </div>
        ))}
      </div>

      {checking && (
        <div className="mb-6 flex items-center justify-center gap-2 text-[12.5px] text-emerald-300">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Verificando código…
        </div>
      )}
      {error && (
        <div className="mb-6 text-center text-[12.5px] text-rose-300">
          Código inválido. Tente novamente.
        </div>
      )}

      <div className="mt-auto">
        <div className="mx-auto grid max-w-[260px] grid-cols-3 gap-3">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((k) => (
            <button
              key={k}
              onClick={() => addDigit(k)}
              className="flex h-14 items-center justify-center rounded-xl bg-emerald-900/60 font-display text-[20px] font-semibold text-white active:bg-emerald-800"
            >
              {k}
            </button>
          ))}
          <div />
          <button
            onClick={() => addDigit("0")}
            className="flex h-14 items-center justify-center rounded-xl bg-emerald-900/60 font-display text-[20px] font-semibold text-white active:bg-emerald-800"
          >
            0
          </button>
          <button
            onClick={backspace}
            className="flex h-14 items-center justify-center rounded-xl text-emerald-300 active:bg-emerald-900/60"
          >
            <Delete className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 text-center font-mono text-[10.5px] text-emerald-700">
          teste: 482913 (Caixa Balcão)
        </div>
      </div>
    </div>
  );
}
