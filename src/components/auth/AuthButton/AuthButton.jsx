// src/components/auth/AuthButton/AuthButton.jsx
import { ArrowRight } from "lucide-react";

function AuthButton({ children, onClick, type = "button", arrow = true }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg py-3 transition-colors"
    >
      {children}
      {arrow && <ArrowRight size={16} />}
    </button>
  );
}

export default AuthButton;