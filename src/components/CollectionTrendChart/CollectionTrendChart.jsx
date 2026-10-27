import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import Card from "../Card/Card";
const data = [
  { day: "22 Apr", amount: 82000 },
  { day: "23 Apr", amount: 48000 },
  { day: "24 Apr", amount: 78500 },
  { day: "25 Apr", amount: 92000 },
  { day: "26 Apr", amount: 68000 },
  { day: "27 Apr", amount: 118000 },
  { day: "28 Apr", amount: 124000 },
];

function CollectionTrendChart() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-700">حجم التحصيل خلال آخر 7 أيام</h2>
        <select className="text-sm/8 border border-slate-200 rounded-lg px-2 py-1">
          <option>المبالغ (EGP)</option>
        </select>
      </div>

      <div className="h-56" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="fillTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0891b2" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#0891b2" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v / 1000}K`}
            />
            <Tooltip formatter={(v) => [`${v.toLocaleString()} EGP`, "المبلغ"]} />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="#0891b2"
              strokeWidth={2}
              fill="url(#fillTeal)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export default CollectionTrendChart;