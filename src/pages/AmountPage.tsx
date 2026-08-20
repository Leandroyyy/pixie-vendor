import { Navigate, useNavigate } from "react-router-dom";
import { AmountScreen } from "../components/screens/AmountScreen";
import { useVendor } from "../contexts/VendorContext";

export default function AmountPage() {
  const { pdv, handleGenerate } = useVendor();
  const navigate = useNavigate();

  if (!pdv) return <Navigate to="/login" replace />;

  return (
    <AmountScreen
      onBack={() => navigate("/home")}
      onGenerate={(cents) => {
        handleGenerate(cents);
        navigate("/qrcode");
      }}
    />
  );
}
