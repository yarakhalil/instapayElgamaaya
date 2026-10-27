// src/PaymentsPage.jsx
import { useState } from "react";
import { CreditCard, Plus, Download } from "lucide-react";
import SideBar from "./components/SideBar/SideBar";
import PageHeader from "./components/common/PageHeader";
import MetricCard from "./components/common/MetricCard";
import MethodChips from "./components/payments/MethodChips";
import PaymentsTable from "./components/payments/PaymentsTable";
import RecordPaymentModal, {
  METHOD_OPTIONS,
} from "./components/payments/RecordPaymentModal";
import { useData } from "./context/DataContext";

const methods = ["All methods", ...METHOD_OPTIONS];
const fmt = (n) => n.toLocaleString("en-US");

function PaymentsPage() {
  const { payments, invoices, addPayment } = useData();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [method, setMethod] = useState("All methods");

  const customerNames = [
    ...new Set([
      ...invoices.map((i) => i.customer),
      ...payments.map((p) => p.customer),
    ]),
  ];

  const handleRecordPayment = (data) => {
    addPayment(data);
    setMethod("All methods");
    setModalOpen(false);
  };

  const confirmed = payments.filter((p) => p.status === "Confirmed");
  const collected = confirmed.reduce((t, p) => t + p.amount, 0);
  const pendingCount = payments.filter((p) => p.status === "Pending").length;
  const reviewCount = payments.filter((p) => p.status === "Under review").length;

  // Auto verified = المؤكدة اللي جت من واتساب (الـ AI)
  const autoRate = confirmed.length
    ? Math.round(
        (confirmed.filter((p) => p.source === "WhatsApp").length / confirmed.length) * 100
      )
    : 0;

  const visible = payments.filter(
    (p) => method === "All methods" || p.method === method
  );

  return (
    <div dir="ltr" className="flex min-h-screen bg-slate-50">
      <SideBar drawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <PageHeader
          icon={CreditCard}
          title="Payments"
          subtitle="All payments received and their verification status"
          onMenuClick={() => setSidebarOpen(true)}
        >
          <button className="flex items-center gap-2 text-sm border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50">
            <Download size={16} /> Export
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 text-sm bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg px-3 py-2"
          >
            <Plus size={16} /> Record payment
          </button>
        </PageHeader>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard label="Collected" value={fmt(collected)} tone="success" />
            <MetricCard label="Pending verification" value={pendingCount} />
            <MetricCard label="Needs review" value={reviewCount} />
            <MetricCard label="Auto verified" value={`${autoRate}%`} />
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <MethodChips methods={methods} active={method} onChange={setMethod} />

            <select className="border border-slate-200 rounded-lg bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-green-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Today</option>
            </select>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <PaymentsTable payments={visible} />
          </div>
        </div>
      </div>

      {modalOpen && (
        <RecordPaymentModal
          customers={customerNames}
          onClose={() => setModalOpen(false)}
          onSave={handleRecordPayment}
        />
      )}
    </div>
  );
}

export default PaymentsPage;