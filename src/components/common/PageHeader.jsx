// src/components/common/PageHeader.jsx
import { Menu } from "lucide-react";

function PageHeader({ icon: Icon, title, subtitle, onMenuClick, children }) {
  return (
    <header className="flex items-center gap-4 bg-white px-6 py-4 border-b border-slate-100">
      <button
        onClick={onMenuClick}
        className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
      >
        <Menu size={20} />
      </button>

      <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center shrink-0">
        <Icon size={20} />
      </div>

      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2">{children}</div>
    </header>
  );
}

export default PageHeader;