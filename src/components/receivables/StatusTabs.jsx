// src/components/receivables/StatusTabs.jsx
function StatusTabs({ tabs, active, onChange }) {
  return (
    <div className="flex overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap border-b-2 ${
            active === tab.id
              ? "border-green-600 text-green-700 font-medium"
              : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
        >
          {tab.label}
          <span className="text-xs bg-slate-100 text-slate-600 rounded-full px-2">
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
}

export default StatusTabs;