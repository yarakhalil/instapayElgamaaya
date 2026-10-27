// src/components/inbox/CustomerPanel/CustomerPanel.jsx
import { useState } from "react";
import { useData } from "../../../context/DataContext";
import CustomerInfoCard from "./CustomerInfoCard";
import RelatedReceivables from "./RelatedReceivables";
import PaymentVerification from "./PaymentVerification";

const tabs = ["Customer Details", "Payment Info", "History"];

const fmt = (n) => `${n.toLocaleString("en-US")} EGP`;

function CustomerPanel({ customer }) {
  const { invoices, payments } = useData();
  const [activeTab, setActiveTab] = useState("Customer Details");

  const customerInvoices = invoices.filter((i) => i.customer === customer.name);
  const total = customerInvoices.reduce((t, i) => t + i.amount, 0);
  const paid = customerInvoices.reduce((t, i) => t + i.paid, 0);

  const info = {
    ...customer,
    totalDue: fmt(total),
    paid: fmt(paid),
    outstanding: fmt(total - paid),
  };

  // الجدول بيعرض المتبقي على كل فاتورة
  const invoiceRows = customerInvoices.map((i) => ({
    ...i,
    amount: fmt(i.amount - i.paid),
  }));

  // الدفعة المفتوحة (لو فيه)، وإلا أحدث دفعة للعميل
  const customerPayments = payments.filter((p) => p.customer === customer.name);
  const payment =
    customerPayments.find((p) => p.status === "Pending" || p.status === "Under review") ||
    customerPayments[0];

  return (
    <div className="space-y-4 overflow-y-auto h-full">
      <div className="flex gap-6 border-b border-slate-200 px-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 text-sm font-medium border-b-2 ${
              activeTab === tab
                ? "border-green-600 text-green-700"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <CustomerInfoCard customer={info} />
      <RelatedReceivables invoices={invoiceRows} />
      <PaymentVerification payment={payment} />
    </div>
  );
}

export default CustomerPanel;