import { Database } from "lucide-react";
import Card from "../Card/Card";
import { useData } from "../../context/DataContext";

function DataSection() {
  const { resetData } = useData();

  const handleReset = () => {
    const ok = window.confirm(
      "This will delete all changes and restore the demo data. Continue?"
    );
    if (ok) resetData();
  };

  return (
    <Card>
      <div className="flex items-center gap-2 mb-2">
        <Database size={18} className="text-slate-500" />
        <h2 className="font-bold text-slate-900">Data</h2>
      </div>

      <p className="text-sm text-slate-500 mb-4">
        Your invoices, payments, and messages are saved in this browser only.
        Resetting brings back the original demo data.
      </p>

      <button
        onClick={handleReset}
        className="text-sm border border-red-200 text-red-600 hover:bg-red-50 rounded-lg px-4 py-2"
      >
        Reset demo data
      </button>
    </Card>
  );
}

export default DataSection;