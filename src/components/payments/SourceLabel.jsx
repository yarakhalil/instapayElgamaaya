// src/components/payments/SourceLabel.jsx
import { MessageCircle, PenLine } from "lucide-react";

const sources = {
  WhatsApp: {
    label: "WhatsApp (AI)",
    icon: MessageCircle,
    color: "text-green-600",
  },
  Manual: {
    label: "Manual",
    icon: PenLine,
    color: "text-purple-600",
  },
};

function SourceLabel({ source }) {
  const { label, icon: Icon, color } = sources[source];

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
      <Icon size={14} className={color} />
      {label}
    </span>
  );
}

export default SourceLabel;