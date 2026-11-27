import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { QrScreen } from "../components/screens/QrScreen";
import { useVendor } from "../contexts/VendorContext";
import { apiFetch } from "../lib/api";

export default function QrPage() {
  const { pdv, account, readiness, receipts, isLoading } = useVendor();
  const navigate = useNavigate();
  const [qrInfo, setQrInfo] = useState<any>(null);

  useEffect(() => {
    if (!pdv || !account) return;

    apiFetch("/api/seller/qrcode")
      .then((data) => {
        setQrInfo(data);
      })
      .catch(() => {
        setQrInfo({
          emvPayload: "ERRO",
          merchantName: "ERRO",
          imageUrlSvg: "",
        });
      });
  }, [pdv, account]);

  if (isLoading)
    return (
      <div className="flex h-full items-center justify-center bg-stone-50 text-stone-400">
        Carregando...
      </div>
    );
  if (!pdv || !account || !readiness) return <Navigate to="/login" replace />;

  return (
    <QrScreen
      pdv={pdv}
      account={account}
      readiness={readiness}
      qrInfo={qrInfo}
      receipts={receipts}
      onBack={() => navigate("/home")}
    />
  );
}
