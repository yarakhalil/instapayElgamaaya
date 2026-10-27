// src/components/receivables/AddInvoiceModal.jsx
import { useState } from "react";
import { X } from "lucide-react";

const STATUSES = ["Pending", "Due soon", "Overdue", "Paid"];

function AddInvoiceModal({ customers, onClose, onSave }) {
  const [form, setForm] = useState({
    customer: "",
    amount: "",
    dueDate: "",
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
    if (!form.dueDate) newErrors.dueDate = "Due date is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSave({
      customer: form.customer.trim(),
      amount: Number(form.amount),
      dueDate: form.dueDate, // بصيغة yyyy-mm-dd، والصفحة بتحولها
      status: form.status,
    });
  };

  const inputClass = (key) =>
    `w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-500 ${
      errors[key] ? "border-red-400" : "border-slate-200"
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* الخلفية المعتمة */}
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />

      <div className="relative w-full max-w-md bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-900">Add invoice</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Customer</label>
            <input
              list="customers-list"
              value={form.customer}
              onChange={handleChange("customer")}
              placeholder="Choose or type a customer name"
              className={inputClass("customer")}
            />
            <datalist id="customers-list">
              {customers.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            {errors.customer && (
              <p className="text-xs text-red-500 mt-1">{errors.customer}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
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

            <div>
              <label className="block text-xs text-slate-500 mb-1">Due date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={handleChange("dueDate")}
                className={inputClass("dueDate")}
              />
              {errors.dueDate && (
                <p className="text-xs text-red-500 mt-1">{errors.dueDate}</p>
              )}
            </div>
          </div>

          {/* الحالة */}
          <div>
            <label className="block text-xs text-slate-500 mb-1">Status</label>
            <select
              value={form.status}
              onChange={handleChange("status")}
              className={inputClass("status")}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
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
              Save invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddInvoiceModal;