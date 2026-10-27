// src/components/receivables/AgingBar.jsx
import Card from "../Card/Card";

function AgingBar({ buckets }) {
  return (
    <Card>
      <h3 className="text-sm font-bold text-slate-900 mb-3">Overdue by age</h3>

      <div className="flex h-2.5 gap-0.5 rounded-full overflow-hidden">
        {buckets.map((b) => (
          <div
            key={b.label}
            className={b.color}
            style={{ flex: b.amount }}
          />
        ))}
      </div>

      <div className="flex justify-between mt-2 text-xs text-slate-500">
        {buckets.map((b) => (
          <span key={b.label}>
            {b.label}: {b.amount.toLocaleString("en-US")}
          </span>
        ))}
      </div>
    </Card>
  );
}

export default AgingBar;