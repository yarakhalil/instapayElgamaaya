// src/components/inbox/CustomerPanel/CustomerInfoCard.jsx
import { User, Mail, MapPin, Calendar, FileText, CheckSquare, AlertCircle, MoreHorizontal } from "lucide-react";

function CustomerInfoCard({ customer }) {
  const boxes = [
    { label: "Total Due", value: customer.totalDue, icon: FileText, bg: "bg-blue-50", iconColor: "text-blue-600" },
    { label: "Paid", value: customer.paid, icon: CheckSquare, bg: "bg-green-50", iconColor: "text-green-600" },
    { label: "Outstanding", value: customer.outstanding, icon: AlertCircle, bg: "bg-red-50", iconColor: "text-red-500" },
  ];

  const details = [
    { label: "Email", value: customer.email, icon: Mail },
    { label: "Branch", value: customer.branch, icon: MapPin },
    { label: "Customer Since", value: customer.since, icon: Calendar },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-5">
      {/* الصورة والاسم */}
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
          <User size={28} className="text-slate-500" />
        </div>

        <div className="flex-1">
          <div className="font-bold text-slate-900">{customer.name}</div>
          <div className="text-sm text-slate-500">{customer.phone}</div>
        </div>

        <span className="text-xs font-semibold text-green-700 bg-green-100 rounded-full px-3 py-1">
          {customer.status}
        </span>
        <button className="p-1 rounded-lg border border-slate-200 text-slate-500">
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* التلات مربعات */}
      <div className="grid grid-cols-3 gap-3 mt-5">
        {boxes.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.label} className={`rounded-lg p-3 ${b.bg}`}>
              <div className="flex items-center gap-2">
                <Icon size={16} className={b.iconColor} />
                <span className="text-xs text-slate-500">{b.label}</span>
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">{b.value}</div>
            </div>
          );
        })}
      </div>

      {/* التفاصيل */}
      <div className="mt-5 space-y-3">
        {details.map((d) => {
          const Icon = d.icon;
          return (
            <div key={d.label} className="flex items-center text-sm">
              <Icon size={16} className="text-slate-400" />
              <span className="ml-3 w-36 text-slate-500">{d.label}</span>
              <span className="text-slate-800">{d.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CustomerInfoCard;