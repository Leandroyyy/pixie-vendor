import { Navigate, useNavigate } from "react-router-dom";
import { QrScreen } from "../components/screens/QrScreen";
import { useVendor } from "../contexts/VendorContext";

export default function QrPage() {
  const { pdv, pendingAmount, handleConfirmed } = useVendor();
  const navigate = useNavigate();

  if (!pdv) return <Navigate to="/login" replace />;

  return (
    <QrScreen
      pdv={pdv}
      amountCents={pendingAmount}
      onBack={() => navigate("/home")}
      onConfirmed={() => {
        handleConfirmed();
        navigate("/success");
      }}
    />
  );
}
