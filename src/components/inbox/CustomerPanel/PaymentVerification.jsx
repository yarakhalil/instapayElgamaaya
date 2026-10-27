// src/components/inbox/CustomerPanel/PaymentVerification.jsx
import { Check, CheckCircle, Eye } from "lucide-react";
import { useData } from "../../../context/DataContext";
import PaymentStatusBadge from "../../payments/PaymentStatusBadge";

const fmt = (n) => n.toLocaleString("en-US");

function PaymentVerification({ payment }) {
  const { approvePayment, markForReview } = useData();

  if (!payment) {
    return (
      <div className="bg-white rounded-xl border border-slate-100 p-5">
        <h3 className="font-bold text-slate-900">Payment Verification</h3>
        <p className="text-sm text-slate-500 mt-2">
          No payments from this customer yet.
        </p>
      </div>
    );
  }

  const confirmed = payment.status === "Confirmed";
  const open = payment.status === "Pending" || payment.status === "Under review";
  const currentStep = confirmed ? 7 : 3; // 7 يعني كل الخطوات خلصت

  const steps = [
    { label: "Received" },
    { label: "Extracted", sub: `(${fmt(payment.amount)} EGP)` },
    { label: "Pending Verification" },
    { label: "Matched" },
    { label: "Posted" },
    { label: "Completed" },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-slate-900">Payment Verification</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{payment.id}</span>
          <PaymentStatusBadge status={payment.status} />
        </div>
      </div>

      {/* الخطوات */}
      <div className="flex items-start">
        {steps.map((step, i) => {
          const number = i + 1;
          const done = number < currentStep;
          const current = number === currentStep;

          return (
            <div key={step.label} className="flex-1 flex flex-col items-center relative">
              {i > 0 && (
                <div
                  className={`absolute top-4 right-1/2 w-full h-0.5 -z-0 ${
                    number <= currentStep ? "bg-green-500" : "bg-slate-200"
                  }`}
                />
              )}

              <div
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  done
                    ? "bg-green-500 text-white"
                    : current
                    ? "bg-blue-600 text-white ring-4 ring-blue-100"
                    : "bg-white border border-slate-300 text-slate-400"
                }`}
              >
                {done ? <Check size={14} /> : number}
              </div>

              <div
                className={`text-[11px] text-center mt-2 leading-tight ${
                  current ? "font-bold text-slate-900" : "text-slate-500"
                }`}
              >
                {step.label}
                {step.sub && <div>{step.sub}</div>}
              </div>
            </div>
          );
        })}
      </div>

      {/* نتيجة التأكيد */}
      {confirmed && (
        <div className="mt-5 text-xs bg-green-50 text-green-700 rounded-lg p-3">
          {payment.applied?.length > 0
            ? `Applied to ${payment.applied
                .map((a) => `${a.invoiceId} (${fmt(a.amount)} EGP)`)
                .join(", ")}.`
            : "Payment confirmed."}
          {payment.leftover > 0 &&
            ` ${fmt(payment.leftover)} EGP is left as credit (no open invoice).`}
        </div>
      )}

      {/* الزرارين */}
      <div className="grid grid-cols-2 gap-3 mt-5">
        <button
          onClick={() => approvePayment(payment.id)}
          disabled={!open}
          className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold rounded-lg py-3 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <CheckCircle size={16} />
          Approve Payment
        </button>
        <button
          onClick={() => markForReview(payment.id)}
          disabled={payment.status !== "Pending"}
          className="flex items-center justify-center gap-2 border border-green-600 text-green-700 hover:bg-green-50 text-sm font-semibold rounded-lg py-3 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Eye size={16} />
          Mark for Review
        </button>
      </div>
    </div>
  );
}

export default PaymentVerification;