import { Loader2, Radio, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { ApiError, apiFetch } from "../../lib/api";
import { normalizeSlug } from "../../lib/helpers";
import type {
  AccountConfig,
  PdvAccount,
  Readiness,
  Session,
} from "../../types";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface LoginScreenProps {
  rememberedStore: string | null;
  onSuccess: (
    session: Session,
    account: AccountConfig,
    pdv: PdvAccount,
    readiness: Readiness,
    rememberStore: string | null,
  ) => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function LoginScreen({ rememberedStore, onSuccess }: LoginScreenProps) {
  const [store, setStore] = useState(rememberedStore ?? "");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [remember, setRemember] = useState(true);

  useEffect(() => {
    if (code.length !== 6) return;

    async function performLogin() {
      setChecking(true);
      setError(null);

      const slug = normalizeSlug(store);
      try {
        const data = await apiFetch("/api/seller/login", {
          method: "POST",
          body: JSON.stringify({ store: slug, code }),
        });

        onSuccess(
          data.session,
          data.store,
          data.pdv,
          data.readiness,
          remember ? store : null,
        );
      } catch (err: unknown) {
        setChecking(false);
        if (err instanceof ApiError) {
          setError(err.data?.message || "Erro ao conectar.");
        } else {
          setError("Falha na conexão.");
        }

        setTimeout(() => {
          setCode("");
          setError(null);
        }, 2200);
      }
    }

    performLogin();
  }, [code]); // eslint-disable-line react-hooks/exhaustive-deps

  const storeMissing = !store.trim();

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-emerald-950 px-6 pb-8 pt-10 text-white">
      <div className="mb-8 flex flex-col items-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400 text-emerald-950">
          <Radio className="h-6 w-6" strokeWidth={2.5} />
        </div>
        <div className="font-display text-[20px] font-semibold">Pixie</div>
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-500">
          PixFree · PDV
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-[12px] font-medium text-emerald-200/80">
          Loja
        </label>
        <div className="flex items-center gap-2 rounded-lg border-2 border-emerald-800 bg-emerald-900/40 px-3 py-2.5 focus-within:border-emerald-500">
          <Store className="h-4 w-4 shrink-0 text-emerald-500" />
          <input
            value={store}
            onChange={(e) => setStore(e.target.value)}
            placeholder="Loja do Bairro"
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full bg-transparent text-[14px] text-white placeholder-emerald-700 outline-none"
          />
        </div>
        <label className="mt-2 flex items-center gap-2 text-[11.5px] text-emerald-300/70">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-3.5 w-3.5 accent-emerald-400"
          />
          Lembrar esta loja neste aparelho
        </label>
      </div>

      <div className="mb-4 text-center">
        <div className="text-[12.5px] font-medium text-emerald-200/80">
          Código de acesso
        </div>
      </div>

      <div className="relative mx-auto mb-4 w-fit">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={code}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "").slice(0, 6);
            setCode(val);
          }}
          disabled={checking || storeMissing}
          className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0 outline-none"
        />

        <div
          className={`flex justify-center gap-2 ${error ? "animate-[shake_0.35s]" : ""} ${storeMissing ? "opacity-40" : ""}`}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`flex h-11 w-9 items-center justify-center rounded-lg border-2 font-mono text-[18px] font-semibold transition-colors ${
                error
                  ? "border-rose-400 bg-rose-500/10 text-rose-300"
                  : i === code.length && !checking && !storeMissing
                    ? "border-emerald-400 bg-emerald-900/20 text-transparent" // indicates focus/next digit
                    : i < code.length
                      ? "border-emerald-400 bg-emerald-400/10 text-emerald-200"
                      : "border-emerald-800 text-transparent"
              }`}
            >
              {code[i] || ""}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4 min-h-[20px] text-center text-[12.5px]">
        {checking && (
          <span className="inline-flex items-center justify-center gap-2 text-emerald-300">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Verificando…
          </span>
        )}
        {error && <span className="text-rose-300">{error}</span>}
        {!checking && !error && storeMissing && (
          <span className="text-emerald-700">
            Informe a loja para continuar
          </span>
        )}
      </div>

      <div className="mt-auto"></div>
    </div>
  );
}
