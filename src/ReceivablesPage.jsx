// src/ReceivablesPage.jsx
import { useState } from "react";
import { Receipt, Plus, Upload, Search } from "lucide-react";
import SideBar from "./components/SideBar/SideBar";
import PageHeader from "./components/common/PageHeader";
import MetricCard from "./components/common/MetricCard";
import AgingBar from "./components/receivables/AgingBar";
import StatusTabs from "./components/receivables/StatusTabs";
import ReceivablesTable from "./components/receivables/ReceivablesTable";
import AddInvoiceModal from "./components/receivables/AddInvoiceModal";
import { useData } from "./context/DataContext";

const remaining = (i) => i.amount - i.paid;
const fmt = (n) => n.toLocaleString("en-US");

function ReceivablesPage() {
  const { invoices, payments, aging, addInvoice } = useData();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [remindedIds, setRemindedIds] = useState([]);

  // شريط التوزيع بيتحسب من الفواتير المتأخرة الفعلية
  const agingBuckets = [
    { label: "Under 7 days", amount: aging.lt7.amount, color: "bg-amber-300" },
    { label: "7 to 30 days", amount: aging.d7to30.amount, color: "bg-amber-600" },
    { label: "Over 30 days", amount: aging.gt30.amount, color: "bg-red-500" },
  ];

  // أسماء العملاء من الفواتير والدفعات (من غير تكرار)
  const customerNames = [
    ...new Set([
      ...invoices.map((i) => i.customer),
      ...payments.map((p) => p.customer),
    ]),
  ];

  const handleAddInvoice = (data) => {
    addInvoice(data);
    setActiveTab("all");
    setSearch("");
    setModalOpen(false);
  };

  // الأرقام بتحسب المتبقي على كل فاتورة
  const sumRemaining = (status) =>
    invoices.filter((i) => i.status === status).reduce((t, i) => t + remaining(i), 0);

  const unpaidTotal = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((t, i) => t + remaining(i), 0);

  const collected = invoices.reduce((t, i) => t + i.paid, 0);

  const tabs = [
    { id: "all", label: "All", count: invoices.length },
    ...["Overdue", "Due soon", "Pending", "Paid"].map((s) => ({
      id: s,
      label: s,
      count: invoices.filter((i) => i.status === s).length,
    })),
  ];

  const visible = invoices
    .filter((i) => activeTab === "all" || i.status === activeTab)
    .filter((i) => {
      const q = search.trim().toLowerCase();
      return (
        !q ||
        i.id.toLowerCase().includes(q) ||
        i.customer.toLowerCase().includes(q)
      );
    });

  const handleRemind = (id) => setRemindedIds([...remindedIds, id]);

  return (
    <div dir="ltr" className="flex min-h-screen bg-slate-50">
      <SideBar drawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <PageHeader
          icon={Receipt}
          title="Receivables"
          subtitle="Track invoices and what customers owe"
          onMenuClick={() => setSidebarOpen(true)}
        >
          <button className="flex items-center gap-2 text-sm border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50">
            <Upload size={16} /> Import
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 text-sm bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg px-3 py-2"
          >
            <Plus size={16} /> Add invoice
          </button>
        </PageHeader>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard label="Total receivables" value={fmt(unpaidTotal)} />
            <MetricCard label="Overdue" value={fmt(sumRemaining("Overdue"))} tone="danger" />
            <MetricCard label="Due soon" value={fmt(sumRemaining("Due soon"))} />
            <MetricCard label="Collected" value={fmt(collected)} tone="success" />
          </div>

          <AgingBar buckets={agingBuckets} />

          <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-2 pr-4">
              <StatusTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

              <div className="relative shrink-0">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search invoices"
                  className="w-44 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-green-500"
                />
              </div>
            </div>

            <ReceivablesTable
              invoices={visible}
              remindedIds={remindedIds}
              onRemind={handleRemind}
            />
          </div>
        </div>
      </div>

      {modalOpen && (
        <AddInvoiceModal
          customers={customerNames}
          onClose={() => setModalOpen(false)}
          onSave={handleAddInvoice}
        />
      )}
    </div>
  );
}

export default ReceivablesPage;