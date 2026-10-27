// src/components/settings/SettingsNav.jsx
import { User, Building2, MessageCircle, CreditCard, Bell, Lock, Languages, Database } from "lucide-react";

export const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "company", label: "Company", icon: Building2 },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { id: "payments", label: "Payment methods", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "language", label: "Language", icon: Languages },
  { id: "data", label: "Data", icon: Database },
];

function SettingsNav({ active, onChange }) {
  return (
    <nav className="flex flex-col gap-1">
      {sections.map((s) => {
        const Icon = s.icon;
        return (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left ${
              active === s.id
                ? "bg-green-50 text-green-700 font-medium"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Icon size={16} />
            {s.label}
          </button>
        );
      })}
    </nav>
  );
}

export default SettingsNav;