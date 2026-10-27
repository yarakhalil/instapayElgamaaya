// src/components/payments/RecordPaymentModal.jsx
import { useState } from "react";
import { X, Info } from "lucide-react";

export const METHOD_OPTIONS = ["Vodafone Cash", "InstaPay", "Bank transfer", "Card"];
const STATUS_OPTIONS = ["Pending", "Confirmed", "Under review", "Rejected"];

function RecordPaymentModal({ customers, onClose, onSave }) {
  const [form, setForm] = useState({
    customer: "",
    amount: "",
    method: "Vodafone Cash",
    status: "Pending",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (key) => (e) =>
    setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.customer.trim()) newErrors.customer = "Customer name is required";
    if (!form.amount || Number(form.amount) <= 0)
      newErrors.amount = "Enter an amount greater than 0";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSave({
      customer: form.customer.trim(),
      amount: Number(form.amount),
      method: form.method,
      status: form.status,
    });
  };

  const inputClass = (key) =>
    `w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-500 ${
      errors[key] ? "border-red-400" : "border-slate-200"
    }`;

  const renderSelect = (key, label, options) => (
    <div>
      <label className="block text-xs text-slate-500 mb-1">{label}</label>
      <select
        value={form[key]}
        onChange={handleChange(key)}
        className={inputClass(key)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* الخلفية المعتمة */}
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />

      <div className="relative w-full max-w-md bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Record payment</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* توضيح للمستخدم */}
        <div className="flex gap-2 bg-blue-50 text-blue-700 rounded-lg p-3 mb-5 text-xs">
          <Info size={16} className="shrink-0 mt-0.5" />
          <span>
            Payments received on WhatsApp are added automatically. Use this form
            only for payments received outside WhatsApp.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Customer</label>
            <input
              list="payment-customers-list"
              value={form.customer}
              onChange={handleChange("customer")}
              placeholder="Choose or type a customer name"
              className={inputClass("customer")}
            />
            <datalist id="payment-customers-list">
              {customers.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            {errors.customer && (
              <p className="text-xs text-red-500 mt-1">{errors.customer}</p>
            )}
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Amount (EGP)
            </label>
            <input
              type="number"
              min="0"
              value={form.amount}
              onChange={handleChange("amount")}
              placeholder="0"
              className={inputClass("amount")}
            />
            {errors.amount && (
              <p className="text-xs text-red-500 mt-1">{errors.amount}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {renderSelect("method", "Payment method", METHOD_OPTIONS)}
            {renderSelect("status", "Status", STATUS_OPTIONS)}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-sm border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-sm bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg px-4 py-2"
            >
              Save payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RecordPaymentModal;