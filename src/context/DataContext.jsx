// src/context/DataContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const DataContext = createContext(null);

// "النهارده" في الداتا التجريبية (ثابت عشان أعمار الفواتير تفضل منطقية).
// لما نوصل لداتا حقيقية بدّليه بـ new Date()
const TODAY = new Date(2025, 9, 15);

// مفاتيح الحفظ في المتصفح. لو غيّرتي شكل الداتا بعد كده، زوّدي رقم النسخة (v1 ← v2)
const KEYS = {
  customers: "collectionos:v1:customers",
  invoices: "collectionos:v1:invoices",
  payments: "collectionos:v1:payments",
};

// useState بتحفظ قيمتها في localStorage وتقراها أول ما الصفحة تفتح
function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // لو التخزين ممتلئ أو ممنوع، التطبيق يكمل شغال من غير حفظ
    }
  }, [key, value]);

  return [value, setValue];
}

const txt = (id, from, text, time) => ({ id, from, type: "text", text, time });
const img = (id, time) => ({ id, from: "them", type: "image", time });

const initialCustomers = [
  {
    id: 1, name: "Mohamed Ali", phone: "+20 101 234 5678", email: "mohamed.ali@email.com",
    branch: "Cairo Branch", since: "Jan 2024", status: "Active",
    tags: ["VIP Customer", "Business", "Cairo Branch"], unread: 2,
    messages: [
      txt(1, "them", "السلام عليكم، تم التحويل من فودافون كاش. الصورة مرفقة", "10:32 AM"),
      img(2, "10:33 AM"),
      txt(3, "me", "شكراً لك أستاذ محمد، تم استلام الإيصال وسيتم مراجعة المبلغ خلال دقائق وتأكيد الدفع لك فوراً", "10:35 AM"),
      txt(4, "them", "تمام، شكراً 🙏", "10:36 AM"),
    ],
  },
  {
    id: 2, name: "Rana Hassan", phone: "+20 112 345 6789", email: "rana.hassan@email.com",
    branch: "Cairo Branch", since: "Mar 2024", status: "Active",
    tags: ["Retail", "Cairo Branch"], unread: 1,
    messages: [img(1, "Yesterday"), txt(2, "them", "هل وصل التحويل؟", "Yesterday")],
  },
  {
    id: 3, name: "Ahmed Samir", phone: "+20 100 987 6543", email: "ahmed.samir@email.com",
    branch: "Alexandria Branch", since: "Jun 2023", status: "Active",
    tags: ["Business", "Alexandria Branch"], unread: 0,
    messages: [img(1, "08:22 AM"), txt(2, "them", "إيصال الدفع مرفق", "08:23 AM")],
  },
  {
    id: 4, name: "Company Egypt", phone: "+20 122 334 5566", email: "accounts@companyegypt.com",
    branch: "Cairo Branch", since: "Aug 2022", status: "Active",
    tags: ["Corporate", "Cairo Branch"], unread: 0,
    messages: [img(1, "07:10 AM"), txt(2, "them", "تم الدفع. شكراً لكم", "07:11 AM")],
  },
  {
    id: 5, name: "Nour Khaled", phone: "+20 113 556 7788", email: "nour.khaled@email.com",
    branch: "Cairo Branch", since: "Feb 2025", status: "Active",
    tags: ["Retail", "Cairo Branch"], unread: 0,
    messages: [img(1, "06:51 AM"), txt(2, "them", "أرسلت صورة التحويل", "06:52 AM")],
  },
  {
    id: 6, name: "Tarek Fathy", phone: "+20 115 667 8899", email: "tarek.fathy@email.com",
    branch: "Alexandria Branch", since: "Nov 2023", status: "Active",
    tags: ["Business", "Alexandria Branch"], unread: 1,
    messages: [img(1, "05:42 AM"), txt(2, "them", "تم الدفع من بنك مصر", "05:43 AM")],
  },
  {
    id: 7, name: "Laila Mostafa", phone: "+20 101 998 7766", email: "laila.mostafa@email.com",
    branch: "Cairo Branch", since: "Apr 2024", status: "Active",
    tags: ["Retail", "Cairo Branch"], unread: 0,
    messages: [txt(1, "them", "ممكن أتابع على الدفع؟", "Yesterday")],
  },
  {
    id: 8, name: "Omar Khaled", phone: "+20 120 445 7788", email: "omar.khaled@email.com",
    branch: "Cairo Branch", since: "Sep 2024", status: "Active",
    tags: ["Retail", "Cairo Branch"], unread: 0,
    messages: [txt(1, "them", "تم التحويل بنجاح", "Yesterday")],
  },
  {
    id: 9, name: "Zeinab Ahmed", phone: "+20 111 222 3344", email: "zeinab.ahmed@email.com",
    branch: "Alexandria Branch", since: "Jan 2025", status: "Active",
    tags: ["Retail", "Alexandria Branch"], unread: 0,
    messages: [txt(1, "them", "إرسال إيصال السداد", "Yesterday")],
  },
];

const initialInvoices = [
  { id: "INV-1023", customer: "Mohamed Ali", amount: 10000, paid: 0, dueDate: "05 Oct 2025", status: "Overdue" },
  { id: "INV-1024", customer: "Mohamed Ali", amount: 8000, paid: 0, dueDate: "15 Oct 2025", status: "Due soon" },
  { id: "INV-1025", customer: "Mohamed Ali", amount: 7000, paid: 0, dueDate: "25 Oct 2025", status: "Pending" },
  { id: "INV-1026", customer: "Rana Hassan", amount: 7000, paid: 0, dueDate: "25 Oct 2025", status: "Pending" },
  { id: "INV-1020", customer: "Company Egypt", amount: 8750, paid: 0, dueDate: "02 Sep 2025", status: "Overdue" },
  { id: "INV-1021", customer: "Nour Khaled", amount: 2400, paid: 0, dueDate: "10 Oct 2025", status: "Overdue" },
  { id: "INV-1022", customer: "Tarek Fathy", amount: 15000, paid: 0, dueDate: "30 Oct 2025", status: "Pending" },
  { id: "INV-1019", customer: "Ahmed Samir", amount: 12500, paid: 12500, dueDate: "01 Oct 2025", status: "Paid" },
  { id: "INV-1018", customer: "Laila Mostafa", amount: 6500, paid: 6500, dueDate: "28 Sep 2025", status: "Paid" },
];

const initialPayments = [
  { id: "PAY-2041", date: "28 Apr, 10:42 AM", customer: "Mohamed Ali", amount: 5000, method: "Vodafone Cash", source: "WhatsApp", status: "Pending", applied: [], leftover: 0 },
  { id: "PAY-2040", date: "28 Apr, 09:17 AM", customer: "Company Egypt", amount: 12500, method: "InstaPay", source: "WhatsApp", status: "Confirmed", applied: [], leftover: 0 },
  { id: "PAY-2039", date: "28 Apr, 08:23 AM", customer: "Ahmed Samir", amount: 3200, method: "Bank transfer", source: "Manual", status: "Under review", applied: [], leftover: 0 },
  { id: "PAY-2038", date: "28 Apr, 07:11 AM", customer: "Nour Khaled", amount: 8750, method: "Vodafone Cash", source: "Manual", status: "Rejected", applied: [], leftover: 0 },
  { id: "PAY-2037", date: "28 Apr, 06:52 AM", customer: "Tarek Fathy", amount: 15000, method: "Bank transfer", source: "WhatsApp", status: "Confirmed", applied: [], leftover: 0 },
  { id: "PAY-2036", date: "28 Apr, 05:43 AM", customer: "Laila Mostafa", amount: 6500, method: "InstaPay", source: "WhatsApp", status: "Confirmed", applied: [], leftover: 0 },
  { id: "PAY-2035", date: "27 Apr, 04:20 PM", customer: "Omar Khaled", amount: 9000, method: "Card", source: "Manual", status: "Confirmed", applied: [], leftover: 0 },
  { id: "PAY-2034", date: "27 Apr, 02:05 PM", customer: "Zeinab Ahmed", amount: 4750, method: "Vodafone Cash", source: "WhatsApp", status: "Pending", applied: [], leftover: 0 },
  { id: "PAY-2033", date: "27 Apr, 11:30 AM", customer: "Rana Hassan", amount: 3200, method: "InstaPay", source: "WhatsApp", status: "Pending", applied: [], leftover: 0 },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "05 Oct 2025" ← Date (بقراءة صريحة، مش بتعتمد على المتصفح)
const parseDate = (value) => {
  const [day, month, year] = value.split(" ");
  return new Date(Number(year), MONTHS.indexOf(month), Number(day));
};

// "2025-10-15" ← "15 Oct 2025"
const formatDate = (value) => {
  const [year, month, day] = value.split("-");
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
};

// الوقت دلوقتي: "10:42 AM"
const formatTime = (d = new Date()) => {
  const hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return `${hours % 12 || 12}:${minutes} ${hours >= 12 ? "PM" : "AM"}`;
};

// تاريخ ووقت دلوقتي: "28 Apr, 10:42 AM"
const formatNow = () => {
  const d = new Date();
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${formatTime(d)}`;
};

// بيوزع مبلغ دفعة على فواتير العميل المفتوحة، من الأقدم للأحدث
const applyToInvoices = (list, customer, amount) => {
  let remaining = amount;
  const applied = [];
  const updated = list.map((i) => ({ ...i }));

  const openIds = updated
    .filter((i) => i.customer === customer && i.status !== "Paid")
    .sort((a, b) => parseDate(a.dueDate) - parseDate(b.dueDate))
    .map((i) => i.id);

  openIds.forEach((id) => {
    if (remaining <= 0) return;
    const inv = updated.find((i) => i.id === id);
    const take = Math.min(inv.amount - inv.paid, remaining);

    inv.paid += take;
    remaining -= take;
    applied.push({ invoiceId: id, amount: take });
    if (inv.paid >= inv.amount) inv.status = "Paid";
  });

  return { invoices: updated, applied, leftover: remaining };
};

// بيوزع الفواتير المتأخرة حسب عمرها (المتبقي عليها بس)
const computeAging = (invoices) => {
  const buckets = {
    lt7: { amount: 0, count: 0 },
    d7to30: { amount: 0, count: 0 },
    gt30: { amount: 0, count: 0 },
  };

  invoices
    .filter((i) => i.status === "Overdue")
    .forEach((i) => {
      const days = Math.floor((TODAY - parseDate(i.dueDate)) / 86400000);
      const key = days < 7 ? "lt7" : days <= 30 ? "d7to30" : "gt30";
      buckets[key].amount += i.amount - i.paid;
      buckets[key].count += 1;
    });

  return buckets;
};

// رقم جديد = أكبر رقم موجود + 1
const nextId = (list, prefix) => {
  const last = Math.max(0, ...list.map((i) => Number(i.id.replace(`${prefix}-`, ""))));
  return `${prefix}-${last + 1}`;
};

export function DataProvider({ children }) {
  const [customers, setCustomers] = usePersistentState(KEYS.customers, initialCustomers);
  const [invoices, setInvoices] = usePersistentState(KEYS.invoices, initialInvoices);
  const [payments, setPayments] = usePersistentState(KEYS.payments, initialPayments);

  const addInvoice = ({ customer, amount, dueDate, status }) => {
    const invoice = {
      id: nextId(invoices, "INV"),
      customer,
      amount,
      paid: status === "Paid" ? amount : 0,
      dueDate: formatDate(dueDate),
      status,
    };
    setInvoices([invoice, ...invoices]);
  };

  // بيأكد الدفعة ويوزعها على الفواتير، ويرجّع الدفعة بعد التحديث
  const confirmPayment = (payment) => {
    const result = applyToInvoices(invoices, payment.customer, payment.amount);
    setInvoices(result.invoices);
    return {
      ...payment,
      status: "Confirmed",
      applied: result.applied,
      leftover: result.leftover,
    };
  };

  const addPayment = ({ customer, amount, method, status }) => {
    let payment = {
      id: nextId(payments, "PAY"),
      date: formatNow(),
      customer,
      amount,
      method,
      source: "Manual",
      status,
      applied: [],
      leftover: 0,
    };
    if (status === "Confirmed") payment = confirmPayment(payment);
    setPayments([payment, ...payments]);
  };

  const approvePayment = (id) => {
    const payment = payments.find((p) => p.id === id);
    if (!payment || !["Pending", "Under review"].includes(payment.status)) return;
    const updated = confirmPayment(payment);
    setPayments(payments.map((p) => (p.id === id ? updated : p)));
  };

  const markForReview = (id) =>
    setPayments(
      payments.map((p) =>
        p.id === id && p.status === "Pending" ? { ...p, status: "Under review" } : p
      )
    );

  // رسالة جديدة مننا لعميل
  const addMessage = (customerId, text) =>
    setCustomers((list) =>
      list.map((c) =>
        c.id === customerId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: Math.max(0, ...c.messages.map((m) => m.id)) + 1,
                  from: "me",
                  type: "text",
                  text,
                  time: formatTime(),
                },
              ],
            }
          : c
      )
    );

  // لما نفتح محادثة، الرسايل الجديدة تبقى مقروءة
  const markRead = (customerId) =>
    setCustomers((list) =>
      list.map((c) => (c.id === customerId && c.unread > 0 ? { ...c, unread: 0 } : c))
    );

  // يرجّع الداتا التجريبية الأصلية ويمسح المحفوظ
  const resetData = () => {
    Object.values(KEYS).forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // مفيش مشكلة
      }
    });
    setCustomers(initialCustomers);
    setInvoices(initialInvoices);
    setPayments(initialPayments);
  };

  // أرقام التنبيهات (بتتحسب من الداتا)
  const unreadTotal = customers.reduce((t, c) => t + c.unread, 0);
  const attentionCount = payments.filter(
    (p) => p.status === "Pending" || p.status === "Under review"
  ).length;

  return (
    <DataContext.Provider
      value={{
        customers,
        invoices,
        payments,
        aging: computeAging(invoices),
        unreadTotal,
        attentionCount,
        addInvoice,
        addPayment,
        approvePayment,
        markForReview,
        addMessage,
        markRead,
        resetData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside DataProvider");
  return ctx;
};