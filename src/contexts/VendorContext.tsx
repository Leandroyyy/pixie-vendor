import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { apiFetch, clearSession, getSession, setSession } from "../lib/api";
import type {
  AccountConfig,
  PdvAccount,
  Readiness,
  Receipt,
  Session,
} from "../types";

// ---------------------------------------------------------------------------
// Context shape
// ---------------------------------------------------------------------------

interface VendorState {
  pdv: PdvAccount | null;
  account: AccountConfig | null;
  readiness: Readiness | null;
  receipts: Receipt[];
  isLoading: boolean;
  handleLogin: (
    session: Session,
    acc: AccountConfig,
    p: PdvAccount,
    r: Readiness,
    rememberStore: string | null,
  ) => void;
  handleLogout: () => void;
  setReceipts: (receipts: Receipt[]) => void;
}

const VendorContext = createContext<VendorState | null>(null);

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

// eslint-disable-next-line react-refresh/only-export-components
export function useVendor(): VendorState {
  const ctx = useContext(VendorContext);
  if (!ctx) throw new Error("useVendor must be used inside <VendorProvider>");
  return ctx;
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function VendorProvider({ children }: { children: ReactNode }) {
  const [pdv, setPdv] = useState<PdvAccount | null>(null);
  const [account, setAccount] = useState<AccountConfig | null>(null);
  const [readiness, setReadiness] = useState<Readiness | null>(null);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    async function restoreSession() {
      const session = getSession();
      if (session?.accessToken) {
        try {
          const data = await apiFetch("/api/seller/context");
          setAccount(data.store);
          setPdv(data.pdv);
          setReadiness(data.readiness);
        } catch {
          clearSession();
        }
      }
      setIsLoading(false);
    }
    restoreSession();
  }, []);

  // Global polling for receipts
  useEffect(() => {
    if (!pdv) return;

    let isSubscribed = true;

    const fetchReceipts = () => {
      apiFetch("/api/seller/receipts/today")
        .then((data) => {
          if (isSubscribed && data && data.receipts) {
            setReceipts(data.receipts);
          }
        })
        .catch(() => {
          // ignore
        });
    };

    fetchReceipts();
    const intervalId = setInterval(fetchReceipts, 3000);

    return () => {
      isSubscribed = false;
      clearInterval(intervalId);
    };
  }, [pdv]);

  // Global polling for heartbeat
  useEffect(() => {
    if (!pdv) return;

    const sendHeartbeat = () => {
      apiFetch("/api/seller/heartbeat", { method: "POST" }).catch(() => {
        // ignore
      });
    };

    sendHeartbeat();
    const intervalId = setInterval(sendHeartbeat, 30000);

    return () => clearInterval(intervalId);
  }, [pdv]);

  const handleLogin = (
    session: Session,
    acc: AccountConfig,
    p: PdvAccount,
    r: Readiness,
    rememberStore: string | null,
  ) => {
    setSession(session);
    setAccount(acc);
    setPdv(p);
    setReadiness(r);

    if (rememberStore) {
      localStorage.setItem("pixie-vendor-store", rememberStore);
    } else {
      localStorage.removeItem("pixie-vendor-store");
    }
  };

  const handleLogout = async () => {
    try {
      await apiFetch("/api/seller/logout", { method: "DELETE" });
    } catch {
      // ignore
    } finally {
      clearSession();
      setPdv(null);
      setAccount(null);
      setReadiness(null);
      setReceipts([]);
    }
  };

  return (
    <VendorContext.Provider
      value={{
        pdv,
        account,
        readiness,
        receipts,
        isLoading,
        handleLogin,
        handleLogout,
        setReceipts,
      }}
    >
      {children}
    </VendorContext.Provider>
  );
}
