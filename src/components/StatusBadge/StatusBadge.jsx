const styles = {
  confirmed: "bg-green-100 text-green-700",
  review: "bg-amber-100 text-amber-700",
};

const labels = {
  confirmed: "مؤكد",
  review: "قيد المراجعة",
};

function StatusBadge({ status }) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default StatusBadge;