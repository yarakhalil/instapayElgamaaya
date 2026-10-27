// src/components/inbox/CustomerPanel/RelatedReceivables.jsx
const statusStyles = {
  Overdue: "bg-red-50 text-red-600",
  "Due soon": "bg-amber-50 text-amber-600",
  Pending: "bg-slate-100 text-slate-600",
  Paid: "bg-green-50 text-green-700",
};

function RelatedReceivables({ invoices }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-slate-900">Related Receivables</h3>
        <a href="#" className="text-sm font-semibold text-blue-600">View All</a>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 bg-slate-50">
            <th className="font-medium p-2">Invoice #</th>
            <th className="font-medium p-2">Amount</th>
            <th className="font-medium p-2">Due Date</th>
            <th className="font-medium p-2">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td className="p-2 text-slate-700">{inv.id}</td>
              <td className="p-2 text-slate-700">{inv.amount}</td>
              <td className="p-2 text-slate-700">{inv.dueDate}</td>
              <td className="p-2">
                <span className={`text-xs font-semibold rounded-md px-2 py-1 ${statusStyles[inv.status]}`}>
                  {inv.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RelatedReceivables;