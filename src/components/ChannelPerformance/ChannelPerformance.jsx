// src/components/ChannelPerformance/ChannelPerformance.jsx
import { MessageCircle, PenLine } from "lucide-react";
import Card from "../Card/Card";
import { useData } from "../../context/DataContext";

const channels = [
  { key: "WhatsApp", name: "WhatsApp", icon: MessageCircle, iconBg: "bg-green-500", barColor: "bg-green-500" },
  { key: "Manual", name: "Manual Entry", icon: PenLine, iconBg: "bg-purple-500", barColor: "bg-purple-500" },
];

function ChannelPerformance() {
  const { payments } = useData();
  const total = payments.length || 1;

  const rows = channels.map((ch) => {
    const count = payments.filter((p) => p.source === ch.key).length;
    return { ...ch, count, percent: Math.round((count / total) * 100) };
  });

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <select className="text-sm border border-slate-200 rounded-lg px-2 py-1">
          <option>هذا الشهر</option>
          <option>الشهر الماضي</option>
        </select>
        <h2 className="font-bold text-slate-900">أداء التحصيل حسب القنوات</h2>
      </div>

      <div className="space-y-4">
        {rows.map((ch) => {
          const Icon = ch.icon;
          return (
            <div key={ch.key} className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-white ${ch.iconBg}`}
              >
                <Icon size={18} />
              </div>

              <span className="w-24 text-sm text-slate-700">{ch.name}</span>

              <span className="w-10 text-sm font-semibold text-slate-900">
                {ch.percent}%
              </span>

              <div dir="ltr" className="flex-1 h-2 bg-slate-100 rounded-full">
                <div
                  className={`h-2 rounded-full ${ch.barColor}`}
                  style={{ width: `${ch.percent}%` }}
                />
              </div>

              <span className="text-xs text-slate-400 w-14 text-left">
                {ch.count} دفعة
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default ChannelPerformance;