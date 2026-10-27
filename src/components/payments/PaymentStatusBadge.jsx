// src/components/payments/PaymentStatusBadge.jsx
const styles = {
  Confirmed: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-600",
  "Under review": "bg-blue-50 text-blue-600",
  Rejected: "bg-red-50 text-red-600",
};

function PaymentStatusBadge({ status }) {
  return (
    <span
      className={`text-xs font-semibold rounded-md px-2.5 py-1 whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default PaymentStatusBadge;