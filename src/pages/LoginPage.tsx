import { Navigate, useNavigate } from "react-router-dom";
import { LoginScreen } from "../components/screens/LoginScreen";
import { useVendor } from "../contexts/VendorContext";

export default function LoginPage() {
  const { handleLogin, isLoading, pdv } = useVendor();
  const navigate = useNavigate();

  if (isLoading)
    return (
      <div className="flex h-full items-center justify-center bg-stone-50 text-stone-400">
        Carregando...
      </div>
    );
  if (pdv) return <Navigate to="/home" replace />;

  const rememberedStore = localStorage.getItem("pixie-vendor-store") || null;

  return (
    <LoginScreen
      rememberedStore={rememberedStore}
      onSuccess={(session, account, pdv, readiness, rememberStore) => {
        handleLogin(session, account, pdv, readiness, rememberStore);
        navigate("/home");
      }}
    />
  );
}
