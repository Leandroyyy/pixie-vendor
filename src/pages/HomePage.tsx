import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { HomeScreen } from "../components/screens/HomeScreen";
import { useVendor } from "../contexts/VendorContext";

import { apiFetch } from "../lib/api";

export default function HomePage() {
  const { pdv, readiness, receipts, setReceipts, isLoading } = useVendor();
  const navigate = useNavigate();

  useEffect(() => {
    if (!pdv) return;

    apiFetch("/api/seller/receipts/today")
      .then((data) => {
        if (data && data.receipts) {
          setReceipts(data.receipts);
        }
      })
      .catch(() => {
        // ignore
      });
  }, [pdv, setReceipts]);

  if (isLoading)
    return (
      <div className="flex h-full items-center justify-center bg-stone-50 text-stone-400">
        Carregando...
      </div>
    );
  if (!pdv || !readiness) return <Navigate to="/login" replace />;

  return (
    <HomeScreen
      readiness={readiness}
      receipts={receipts}
      onShowQr={() => navigate("/qrcode")}
    />
  );
}
