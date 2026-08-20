import { Navigate, useNavigate } from "react-router-dom";
import { SuccessScreen } from "../components/screens/SuccessScreen";
import { useVendor } from "../contexts/VendorContext";

export default function SuccessPage() {
  const { lastReceipt } = useVendor();
  const navigate = useNavigate();

  if (!lastReceipt) return <Navigate to="/login" replace />;

  return (
    <SuccessScreen
      amountCents={lastReceipt.amountCents}
      payer={lastReceipt.payer}
      onNew={() => navigate("/amount")}
      onHome={() => navigate("/home")}
    />
  );
}
