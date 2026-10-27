// src/TwoFactorPage.jsx  (جنب LoginPage.jsx)
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import AuthLayout from "./components/auth/AuthLayout/AuthLayout";
import Logo from "./components/auth/Logo/Logo";
import AuthButton from "./components/auth/AuthButton/AuthButton";
import BackLink from "./components/auth/BackLink/BackLink";
import OtpInput from "./components/auth/OtpInput/OtpInput";
import ResendTimer from "./components/auth/ResendTimer/ResendTimer";

function TwoFactorPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  return (
    <AuthLayout
      dark
      panel={
        <>
          <Logo dark />

          <h2 className="text-3xl font-bold mt-16">Extra layer of security</h2>
          <p className="text-slate-300 mt-4 max-w-sm text-sm leading-relaxed">
            We've sent a verification code to your mobile number
            <br />
            <span className="font-semibold text-white">+20 10 1234 5678</span>.
            Please enter the 6-digit code below to continue.
          </p>
        </>
      }
    >
      <BackLink onClick={() => navigate("/login")}>Back</BackLink>

      <div className="flex flex-col items-center text-center mt-8">
        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
          <ShieldCheck size={28} className="text-blue-600" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mt-4">
          Two-factor authentication
        </h1>
        <p className="text-slate-500 mt-2 mb-8">
          Enter the 6-digit code sent to your mobile number
        </p>
      </div>

      <div className="space-y-6">
        <OtpInput value={code} onChange={setCode} />

        <ResendTimer seconds={45} />

        <AuthButton onClick={() => navigate("/dashboard")}>Verify</AuthButton>

        <div className="text-center">
          <a href="#" className="text-sm text-blue-600 hover:underline">
            Use a different method
          </a>
        </div>
      </div>
    </AuthLayout>
  );
}

export default TwoFactorPage;