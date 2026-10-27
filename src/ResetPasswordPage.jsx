// src/ResetPasswordPage.jsx  (جنب LoginPage.jsx)
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail } from "lucide-react";
import AuthLayout from "./components/auth/AuthLayout/AuthLayout";
import Logo from "./components/auth/Logo/Logo";
import AuthInput from "./components/auth/AuthInput/AuthInput";
import AuthButton from "./components/auth/AuthButton/AuthButton";
import BackLink from "./components/auth/BackLink/BackLink";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  return (
    <AuthLayout
      dark={false}
      panel={
        <>
          <Logo />

          <div className="flex-1 flex flex-col justify-end">
            <h2 className="text-2xl font-bold text-slate-900">
              Reset your password
            </h2>
            <p className="text-sm text-slate-500 mt-2 max-w-xs">
              Enter your email address and we'll send you a link to reset your
              password.
            </p>
          </div>
        </>
      }
    >
      <BackLink onClick={() => navigate("/login")}>Back to login</BackLink>

      <h1 className="text-2xl font-bold text-slate-900 mt-8">Reset password</h1>
      <p className="text-slate-500 mt-2 mb-6">
        Enter your email address and we'll send you a link to reset your
        password.
      </p>

      <div className="space-y-4">
        <AuthInput
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="ahmed@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthButton>Send reset link</AuthButton>

        <p className="text-center text-sm text-slate-500">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default ResetPasswordPage;