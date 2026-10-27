// src/LoginPage.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { User, Lock, Eye, EyeOff, MessageCircle, ShieldCheck, BarChart3 } from "lucide-react";
import AuthLayout from "./components/auth/AuthLayout/AuthLayout";
import Logo from "./components/auth/Logo/Logo";
import AuthInput from "./components/auth/AuthInput/AuthInput";
import AuthButton from "./components/auth/AuthButton/AuthButton";
import GoogleButton from "./components/auth/GoogleButton/GoogleButton";
import FeatureItem from "./components/auth/FeatureItem/FeatureItem";

const features = [
  { icon: MessageCircle, title: "WhatsApp Integration", description: "Get payments, not just messages." },
  { icon: ShieldCheck, title: "Automated Verification", description: "Less manual work, more accuracy." },
  { icon: BarChart3, title: "Real-time Insights", description: "Make faster, smarter decisions." },
];

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  return (
    <AuthLayout
      dark
      panel={
        <>
          <Logo dark />

          <h2 className="text-3xl font-bold mt-16 leading-snug">
            Simplify Collections,
            <br />
            Accelerate Growth
          </h2>
          <p className="text-slate-300 mt-3 max-w-sm">
            Manage your receivables, verify payments, and keep your cash flow
            healthy — all in one place.
          </p>

          <div className="space-y-6 mt-12">
            {features.map((f) => (
              <FeatureItem key={f.title} {...f} />
            ))}
          </div>
        </>
      }
    >
      <Logo />

      <h1 className="text-2xl font-bold text-slate-900 mt-8">Welcome back</h1>
      <p className="text-slate-500 mb-6">Log in to your account to continue</p>

      <div className="space-y-4">
        <AuthInput
          label="Email or Phone Number"
          icon={User}
          placeholder="ahmed@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          label="Password"
          icon={Lock}
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          endIcon={
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 accent-blue-600"
            />
            Remember me
          </label>
          <Link to="/reset-password" className="text-blue-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <AuthButton onClick={() => navigate("/two-factor")}>Log in</AuthButton>

        {/* الفاصل or */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="flex-1 h-px bg-slate-200" />
          or
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        <GoogleButton />

        <p className="text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Contact your administrator
          </a>
        </p>
      </div>
    </AuthLayout>
  );
}

export default LoginPage;