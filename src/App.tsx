import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { PhoneLayout } from "./components/layout/PhoneLayout";
import { VendorProvider } from "./contexts/VendorContext";
import "./index.css";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import QrPage from "./pages/QrPage";

export default function App() {
  return (
    <HashRouter>
      <VendorProvider>
        <Routes>
          <Route element={<PhoneLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/qrcode" element={<QrPage />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Route>
        </Routes>
      </VendorProvider>
    </HashRouter>
  );
}
