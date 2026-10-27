import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./LoginPage";
import ResetPasswordPage from "./ResetPasswordPage";
import TwoFactorPage from "./TwoFactorPage";
import Dashbord from "./Dashbord";
import WhatsAppInbox from "./WhatsAppInbox";
import SettingsPage from "./SettingsPage";
import ReceivablesPage from "./ReceivablesPage";
import PaymentsPage from "./PaymentsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/two-factor" element={<TwoFactorPage />} />
      <Route path="/dashboard" element={<Dashbord />} />
      <Route path="/inbox" element={<WhatsAppInbox />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/receivables" element={<ReceivablesPage />} />
      <Route path="/payments" element={<PaymentsPage />} />
    </Routes>
  );
}

export default App;