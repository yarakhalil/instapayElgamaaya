// src/components/PaymentMethodsChart/PaymentMethodsChart.jsx
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import Card from "../Card/Card";
import { useData } from "../../context/DataContext";

const METHODS = [
  { key: "Vodafone Cash", name: "فودافون كاش", color: "#16a34a" },
  { key: "InstaPay", name: "إنستا باي", color: "#6366f1" },
  { key: "Bank transfer", name: "تحويل بنكي", color: "#3b82f6" },
  { key: "Card", name: "بطاقة بنكية", color: "#f59e0b" },
];

function PaymentMethodsChart() {
  const { payments } = useData();

  const confirmed = payments.filter((p) => p.status === "Confirmed");
  const total = confirmed.reduce((t, p) => t + p.amount, 0);

  const methods = METHODS.map((m) => {
    const value = confirmed
      .filter((p) => p.method === m.key)
      .reduce((t, p) => t + p.amount, 0);
    return { ...m, value, percent: total ? Math.round((value / total) * 100) : 0 };
  });

  // الدونات بتعرض الطرق اللي عليها مبالغ بس
  const chartData = methods.filter((m) => m.value > 0);

  return (
    <Card>
      <h2 className="font-bold text-slate-900 mb-4">طرق الدفع</h2>

      <div className="flex items-center gap-4">
        <div className="relative w-40 h-40 shrink-0" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={2}
                stroke="none"
              >
                {chartData.map((m) => (
                  <Cell key={m.key} fill={m.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-slate-500">إجمالي المدفوعات</span>
            <span className="font-bold text-slate-900">
              {total.toLocaleString("en-US")}
            </span>
            <span className="text-xs text-slate-500">EGP</span>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          {methods.map((m) => (
            <div key={m.key} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: m.color }}
                />
                <span className="text-slate-700">{m.name}</span>
              </div>
              <span className="font-semibold text-slate-900">{m.percent}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default PaymentMethodsChart;