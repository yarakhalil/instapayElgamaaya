// src/components/receivables/ReceivablesTable.jsx
import { MessageCircle, Check, MoreHorizontal } from "lucide-react";
import InvoiceStatusBadge from "./InvoiceStatusBadge";

function ReceivablesTable({ invoices, remindedIds, onRemind }) {
  if (invoices.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        No invoices match your search.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 bg-slate-50">
            <th className="font-medium p-3">Invoice</th>
            <th className="font-medium p-3">Customer</th>
            <th className="font-medium p-3">Amount</th>
            <th className="font-medium p-3">Due date</th>
            <th className="font-medium p-3">Status</th>
            <th className="p-3" />
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {invoices.map((inv) => {
            const reminded = remindedIds.includes(inv.id);
            return (
              <tr key={inv.id}>
                <td className="p-3 font-semibold text-slate-900">{inv.id}</td>
                <td className="p-3 text-slate-700">{inv.customer}</td>
                <td className="p-3 text-slate-700">
                  {inv.amount.toLocaleString("en-US")} EGP
                  {inv.paid > 0 && inv.status !== "Paid" && (
                    <div className="text-xs text-green-600">
                      Paid {inv.paid.toLocaleString("en-US")}
                    </div>
                  )}
                </td>
                <td className="p-3 text-slate-700">{inv.dueDate}</td>
                <td className="p-3">
                  <InvoiceStatusBadge status={inv.status} />
                </td>
                <td className="p-3 text-right">
                  {inv.status === "Paid" ? (
                    <MoreHorizontal size={18} className="inline text-slate-400" />
                  ) : reminded ? (
                    <span className="inline-flex items-center gap-1 text-xs text-green-700">
                      <Check size={14} /> Sent
                    </span>
                  ) : (
                    <button
                      onClick={() => onRemind(inv.id)}
                      className="inline-flex items-center gap-1 text-xs border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-50"
                    >
                      <MessageCircle size={14} className="text-green-600" />
                      Remind
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ReceivablesTable;