import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useVendor } from "../../contexts/VendorContext";
import { Header } from "./Header";

// ---------------------------------------------------------------------------
// PhoneLayout — phone shell with Header + <Outlet />
// Shows Header on all routes except /login
// ---------------------------------------------------------------------------

export function PhoneLayout() {
  const { pdv, handleLogout } = useVendor();
  const location = useLocation();
  const navigate = useNavigate();
  const isLogin = location.pathname === "/" || location.pathname === "/login";

  const onLogout = () => {
    handleLogout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen w-full items-stretch justify-center bg-stone-200 sm:items-center sm:p-6">
      <div className="pixie-vendor relative flex h-full w-full sm:max-h-[820px] sm:max-w-[420px] flex-col overflow-hidden bg-white sm:rounded-3xl sm:border sm:border-stone-300 sm:shadow-2xl">
        {!isLogin && pdv && <Header pdv={pdv} onLogout={onLogout} />}

        <div className="relative flex-1 overflow-hidden">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
