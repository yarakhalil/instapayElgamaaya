// src/components/inbox/InboxHeader/FilterBar.jsx
import { Building2, Filter, Calendar, ChevronDown } from "lucide-react";

const filters = [
  { id: "branch", icon: Building2, options: ["All Branches", "Cairo Branch", "Alexandria Branch"] },
  { id: "status", icon: Filter, options: ["All Statuses", "Confirmed", "Pending Review"] },
  { id: "date", icon: Calendar, options: ["Last 7 days", "Last 30 days", "Today"] },
];

function FilterBar({ values, onChange }) {
  return (
    <div className="flex items-center justify-end gap-3">
      {filters.map((f) => {
        const Icon = f.icon;
        return (
          <div key={f.id} className="relative">
            <Icon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
            />
            <select
              value={values[f.id]}
              onChange={(e) => onChange({ ...values, [f.id]: e.target.value })}
              className="appearance-none bg-white border border-slate-200 rounded-lg pl-9 pr-9 py-2.5 text-sm text-slate-700 outline-none focus:border-green-500"
            >
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
            />
          </div>
        );
      })}
    </div>
  );
}

export default FilterBar;