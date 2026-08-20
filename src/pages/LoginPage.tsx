import { useNavigate } from "react-router-dom";
import { LoginScreen } from "../components/screens/LoginScreen";
import { useVendor } from "../contexts/VendorContext";

export default function LoginPage() {
  const { handleLogin } = useVendor();
  const navigate = useNavigate();

  return (
    <LoginScreen
      onSuccess={(account) => {
        handleLogin(account);
        navigate("/home");
      }}
    />
  );
}
