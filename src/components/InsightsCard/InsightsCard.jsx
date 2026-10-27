// src/components/InsightsCard/InsightsCard.jsx
import { Lightbulb, Plus } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
} from "recharts";
import Card from "../Card/Card";
import { useData } from "../../context/DataContext";

const METHOD_NAMES = {
  "Vodafone Cash": "فودافون كاش",
  InstaPay: "إنستا باي",
  "Bank transfer": "تحويل بنكي",
  Card: "بطاقة بنكية",
};

function InsightsCard() {
  const { payments, invoices } = useData();

  const confirmed = payments.filter((p) => p.status === "Confirmed");
  const confirmedTotal = confirmed.reduce((t, p) => t + p.amount, 0);

  // نسبة الدفعات المؤكدة من كل الدفعات
  const confirmRate = payments.length
    ? Math.round((confirmed.length / payments.length) * 100)
    : 0;

  // أعلى طريقة دفع (بالمبلغ) ونسبتها
  const byMethod = {};
  confirmed.forEach((p) => {
    byMethod[p.method] = (byMethod[p.method] || 0) + p.amount;
  });
  const top = Object.entries(byMethod).sort((a, b) => b[1] - a[1])[0];
  const topName = top ? METHOD_NAMES[top[0]] : "—";
  const topShare = top && confirmedTotal ? Math.round((top[1] / confirmedTotal) * 100) : 0;

  // عدد العملاء المتأخرين
  const overdueCustomers = new Set(
    invoices.filter((i) => i.status === "Overdue").map((i) => i.customer)
  ).size;

  const data = [
    { name: "دفعات مؤكدة %", value: confirmRate, color: "#16a34a" },
    { name: `${topName} %`, value: topShare, color: "#0891b2" },
    { name: "عملاء متأخرين", value: overdueCustomers, color: "#f59e0b" },
  ];

  return (
    <Card className="bg-green-50/50 flex flex-col">
      <div className="flex items-center justify-end gap-2 mb-4">
        <h2 className="font-bold text-slate-900">أهم المؤشرات والرؤى</h2>
        <Lightbulb size={20} className="text-amber-500" />
      </div>

      <div className="h-52 flex-1" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.04)" }}
              formatter={(v) => [v, "القيمة"]}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={36}>
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p dir="rtl" className="text-xs text-slate-500 mt-3">
        {overdueCustomers > 0
          ? `يوجد ${overdueCustomers} عميل متأخر عن السداد، يمكنك إرسال تذكير تلقائي لهم.`
          : "لا يوجد عملاء متأخرين حالياً."}
      </p>

      <button className="mt-4 flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white text-sm rounded-lg py-2 px-4">
        <Plus size={16} />
        عرض التقرير التفصيلي
      </button>
    </Card>
  );
}

export default InsightsCard;