// src/components/payments/MethodChips.jsx
function MethodChips({ methods, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {methods.map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={`text-xs rounded-full px-3 py-1.5 border ${
            active === m
              ? "bg-green-50 text-green-700 border-green-300 font-medium"
              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
          }`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}

export default MethodChips;