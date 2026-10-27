// src/components/auth/BackLink/BackLink.jsx
import { ArrowLeft } from "lucide-react";

function BackLink({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
    >
      <ArrowLeft size={16} />
      {children}
    </button>
  );
}

export default BackLink;