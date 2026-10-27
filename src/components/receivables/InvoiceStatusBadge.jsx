// src/components/receivables/InvoiceStatusBadge.jsx
const styles = {
  Overdue: "bg-red-50 text-red-600",
  "Due soon": "bg-amber-50 text-amber-600",
  Pending: "bg-slate-100 text-slate-600",
  Paid: "bg-green-50 text-green-700",
};

function InvoiceStatusBadge({ status }) {
  return (
    <span
      className={`text-xs font-semibold rounded-md px-2.5 py-1 whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default InvoiceStatusBadge;