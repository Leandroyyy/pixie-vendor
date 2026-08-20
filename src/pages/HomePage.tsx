import { Navigate, useNavigate } from "react-router-dom";
import { HomeScreen } from "../components/screens/HomeScreen";
import { useVendor } from "../contexts/VendorContext";

export default function HomePage() {
  const { pdv, receipts } = useVendor();
  const navigate = useNavigate();

  if (!pdv) return <Navigate to="/login" replace />;

  return (
    <HomeScreen
      pdv={pdv}
      receipts={receipts}
      onNew={() => navigate("/amount")}
    />
  );
}
