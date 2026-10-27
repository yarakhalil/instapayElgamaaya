// src/components/SideBar/SideBar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageCircle,
  Receipt,
  CreditCard,
  Settings,
  X,
} from "lucide-react";
import { useData } from "../../context/DataContext";

const items = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
  { label: "WhatsApp Inbox", icon: MessageCircle, to: "/inbox", badgeKey: "unread" },
  { label: "Receivables", icon: Receipt, to: "/receivables" },
  { label: "Payments", icon: CreditCard, to: "/payments" },
  { label: "Settings", icon: Settings, to: "/settings" },
];

function SideBar({ drawer = false, open = false, onClose }) {
  const { unreadTotal } = useData();

  // لو drawer: يطلع فوق الصفحة وينزلق. لو لأ: ثابت.
  const positionClasses = drawer
    ? `fixed top-0 left-0 z-40 h-screen transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`
    : "min-h-screen";

  return (
    <>
      {/* الخلفية المعتمة (في وضع الـ drawer بس) */}
      {drawer && open && (
        <div onClick={onClose} className="fixed inset-0 bg-black/40 z-30" />
      )}

      <aside
        className={`w-64 bg-slate-900 text-white flex flex-col p-4 ${positionClasses}`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="text-xl font-bold">CollectionOS</div>
          {drawer && (
            <button onClick={onClose} className="p-1 rounded hover:bg-slate-800">
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const badge = item.badgeKey === "unread" ? unreadTotal : 0;

            return (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={drawer ? onClose : undefined}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-lg ${
                    isActive ? "bg-teal-700" : "hover:bg-slate-800"
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {badge > 0 && (
                  <span className="bg-red-500 text-xs px-2 rounded-full">
                    {badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-700 pt-4 text-sm">
          <div>Al-Mustakbal Trading Co.</div>
          <div className="text-slate-400">Main Branch</div>
        </div>
      </aside>
    </>
  );
}

export default SideBar;


