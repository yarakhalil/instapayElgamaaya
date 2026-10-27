// src/components/OverdueCard/OverdueCard.jsx
import { Clock } from "lucide-react";
import Card from "../Card/Card";
import { useData } from "../../context/DataContext";

const rows = [
  { key: "lt7", label: "أقل من 7 أيام" },
  { key: "d7to30", label: "من 7 إلى 30 يوم" },
  { key: "gt30", label: "أكثر من 30 يوم" },
];

const fmt = (n) => `${n.toLocaleString("en-US")} EGP`;

function OverdueCard() {
  const { aging } = useData();

  const total = rows.reduce((t, r) => t + aging[r.key].amount, 0);

  return (
    <Card>
      <div className="flex items-center justify-start gap-2 mb-3">
        <Clock size={20} className="text-slate-700" />
        <h2 className="font-bold text-slate-900">المستحقات المتأخرة</h2>
      </div>

      <div className="mb-4 flex items-baseline gap-3">
        <div className="text-3xl font-bold text-slate-900">
          {total.toLocaleString("en-US")} <span className="text-base">EGP</span>
        </div>
        <div className="text-sm text-slate-500">إجمالي المتأخرات</div>
      </div>

      <div className="divide-y divide-slate-100">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center justify-between py-2 text-sm">
            <span className="text-slate-500">{row.label}</span>
            <span className="text-xs text-slate-400">
              {aging[row.key].count} فاتورة
            </span>
            <span className="font-semibold text-slate-900">
              {fmt(aging[row.key].amount)}
            </span>
          </div>
        ))}
      </div>

      <a href="/receivables" className="block mt-3 text-sm text-teal-700 font-semibold">
        عرض جميع المستحقات
      </a>
    </Card>
  );
}

export default OverdueCard;