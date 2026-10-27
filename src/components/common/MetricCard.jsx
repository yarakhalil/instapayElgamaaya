// src/components/common/MetricCard.jsx
const tones = {
  default: "text-slate-900",
  danger: "text-red-600",
  success: "text-green-600",
};

function MetricCard({ label, value, tone = "default" }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`text-2xl font-bold mt-1 ${tones[tone]}`}>{value}</div>
    </div>
  );
}

export default MetricCard;