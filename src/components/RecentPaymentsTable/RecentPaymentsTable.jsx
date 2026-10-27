import Card from "../Card/Card";
import StatusBadge from "../StatusBadge/StatusBadge";
const payments = [
  { id: 1, customer: "محمد علي", amount: "5,000 EGP", method: "فودافون كاش", date: "28 Apr, 10:42 AM", status: "confirmed" },
  { id: 2, customer: "شركة النور", amount: "12,500 EGP", method: "إنستا باي", date: "28 Apr, 09:17 AM", status: "confirmed" },
  { id: 3, customer: "أحمد السيد", amount: "3,200 EGP", method: "تحويل بنكي", date: "28 Apr, 08:23 AM", status: "review" },
  { id: 4, customer: "نورهان خالد", amount: "8,750 EGP", method: "فودافون كاش", date: "28 Apr, 07:11 AM", status: "confirmed" },
];

function RecentPaymentsTable() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <a href="#" className="text-sm text-teal-700 font-semibold">عرض الكل</a>
        <h2 className="font-bold text-slate-900">آخر المدفوعات</h2>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-slate-400 text-xs">
            <th className="text-right font-medium pb-2">العميل</th>
            <th className="text-right font-medium pb-2">المبلغ</th>
            <th className="text-right font-medium pb-2">طريقة الدفع</th>
            <th className="text-right font-medium pb-2">التاريخ</th>
            <th className="text-right font-medium pb-2">الحالة</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {payments.map((p) => (
            <tr key={p.id}>
              <td className="py-3 font-semibold text-slate-900">{p.customer}</td>
              <td className="py-3 text-slate-700">{p.amount}</td>
              <td className="py-3 text-slate-700">{p.method}</td>
              <td className="py-3 text-slate-500">{p.date}</td>
              <td className="py-3"><StatusBadge status={p.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export default RecentPaymentsTable;