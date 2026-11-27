import { LogOut, Radio } from "lucide-react";
import type { PdvAccount } from "../../types";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface HeaderProps {
  pdv: PdvAccount;
  onLogout: () => void;
  connected?: boolean;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Header({ pdv, onLogout, connected = true }: HeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-stone-100 bg-white px-4 py-3.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white">
          <Radio className="h-4 w-4" strokeWidth={2.5} />
        </div>
        <div className="min-w-0">
          <div className="truncate font-display text-[14px] font-semibold leading-none text-stone-800">
            {pdv.name}
          </div>
          <div className="mt-0.5 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-stone-400">
            <span
              className={`h-1.5 w-1.5 rounded-full ${connected ? "bg-emerald-500" : "bg-stone-300"}`}
            />
            {connected ? "conectado" : "offline"}
          </div>
        </div>
      </div>
      <button
        onClick={onLogout}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-stone-400 hover:bg-stone-50 hover:text-stone-600 cursor-pointer active:bg-stone-100"
      >
        <LogOut className="h-4.5 w-4.5" />
      </button>
    </div>
  );
}
