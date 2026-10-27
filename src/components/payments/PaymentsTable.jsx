// src/components/payments/PaymentsTable.jsx
import PaymentStatusBadge from "./PaymentStatusBadge";
import SourceLabel from "./SourceLabel";

function PaymentsTable({ payments }) {
  if (payments.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        No payments for this method.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 bg-slate-50">
            <th className="font-medium p-3">Payment</th>
            <th className="font-medium p-3">Customer</th>
            <th className="font-medium p-3">Amount</th>
            <th className="font-medium p-3">Method</th>
            <th className="font-medium p-3">Source</th>
            <th className="font-medium p-3">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {payments.map((p) => (
            <tr key={p.id}>
              <td className="p-3">
                <div className="font-semibold text-slate-900">{p.id}</div>
                <div className="text-xs text-slate-500">{p.date}</div>
              </td>
              <td className="p-3 text-slate-700">{p.customer}</td>
              <td className="p-3 text-slate-700">
                {p.amount.toLocaleString("en-US")} EGP
              </td>
              <td className="p-3 text-slate-700">{p.method}</td>
              <td className="p-3">
                <SourceLabel source={p.source} />
              </td>
              <td className="p-3">
                <PaymentStatusBadge status={p.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentsTable;