import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { nowHM, payerNames } from "../lib/helpers";
import type { PdvAccount, Receipt } from "../types";

// ---------------------------------------------------------------------------
// Context shape
// ---------------------------------------------------------------------------

interface VendorState {
  pdv: PdvAccount | null;
  receipts: Receipt[];
  lastReceipt: Receipt | null;
  pendingAmount: number;
  handleLogin: (account: PdvAccount) => void;
  handleLogout: () => void;
  handleGenerate: (cents: number) => void;
  handleConfirmed: () => void;
}

const VendorContext = createContext<VendorState | null>(null);

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useVendor(): VendorState {
  const ctx = useContext(VendorContext);
  if (!ctx) throw new Error("useVendor must be used inside <VendorProvider>");
  return ctx;
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

let receiptSeq = 1;

export function VendorProvider({ children }: { children: ReactNode }) {
  const [pdv, setPdv] = useState<PdvAccount | null>(null);
  const [pendingAmount, setPendingAmount] = useState(0);
  const [lastReceipt, setLastReceipt] = useState<Receipt | null>(null);
  const [receipts, setReceipts] = useState<Receipt[]>([
    { id: receiptSeq++, payer: "Camila R.", amountCents: 12890, time: "09:41" },
    { id: receiptSeq++, payer: "Diego F.", amountCents: 4500, time: "10:15" },
  ]);

  const handleLogin = (account: PdvAccount) => {
    setPdv(account);
  };

  const handleLogout = () => {
    setPdv(null);
    setReceipts([]);
  };

  const handleGenerate = (cents: number) => {
    setPendingAmount(cents);
  };

  const handleConfirmed = () => {
    const payer = payerNames[Math.floor(Math.random() * payerNames.length)];
    const receipt: Receipt = {
      id: receiptSeq++,
      payer,
      amountCents: pendingAmount,
      time: nowHM(),
    };
    setReceipts((prev) => [receipt, ...prev]);
    setLastReceipt(receipt);
  };

  return (
    <VendorContext.Provider
      value={{
        pdv,
        receipts,
        lastReceipt,
        pendingAmount,
        handleLogin,
        handleLogout,
        handleGenerate,
        handleConfirmed,
      }}
    >
      {children}
    </VendorContext.Provider>
  );
}
