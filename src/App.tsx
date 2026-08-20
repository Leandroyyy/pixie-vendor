import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PhoneLayout } from "./components/layout/PhoneLayout";
import { VendorProvider } from "./contexts/VendorContext";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import AmountPage from "./pages/AmountPage";
import QrPage from "./pages/QrPage";
import SuccessPage from "./pages/SuccessPage";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <VendorProvider>
        <Routes>
          <Route element={<PhoneLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/amount" element={<AmountPage />} />
            <Route path="/qrcode" element={<QrPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Route>
        </Routes>
      </VendorProvider>
    </BrowserRouter>
  );
}
