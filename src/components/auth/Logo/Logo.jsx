// src/components/auth/Logo/Logo.jsx
import { Hexagon } from "lucide-react";

function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <Hexagon size={40} className="text-blue-500 fill-blue-500/20" strokeWidth={2} />

      <div>
        <div className={`text-xl font-bold ${dark ? "text-white" : "text-slate-900"}`}>
          CollectionOS
        </div>
        <div className={`text-[10px] ${dark ? "text-slate-300" : "text-slate-500"}`}>
          Smarter Collections. Faster Results.
        </div>
      </div>
    </div>
  );
}

export default Logo;