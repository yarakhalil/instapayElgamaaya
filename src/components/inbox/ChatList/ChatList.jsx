// src/components/inbox/ChatList/ChatList.jsx
import { useState } from "react";
import { useData } from "../../../context/DataContext";
import ChatTabs from "./ChatTabs";
import ChatListItem from "./ChatListItem";

const fmt = (n) => `${n.toLocaleString("en-US")} EGP`;

const lastMessageText = (m) =>
  !m ? "" : m.type === "image" ? "صورة إيصال الدفع" : m.text;

function ChatList({ selectedId, onSelect, search, filters }) {
  const { customers, payments, invoices } = useData();
  const [activeTab, setActiveTab] = useState("all");

  const chats = customers.map((c) => {
    const last = c.messages[c.messages.length - 1];
    const latestPayment = payments.find((p) => p.customer === c.name);
    const outstanding = invoices
      .filter((i) => i.customer === c.name)
      .reduce((t, i) => t + i.amount - i.paid, 0);
    const needsReview = payments.some(
      (p) =>
        p.customer === c.name &&
        (p.status === "Pending" || p.status === "Under review")
    );

    // نص البحث: الاسم والرقم وكل رسايل المحادثة
    const searchText = [
      c.name,
      c.phone,
      ...c.messages.map((m) => m.text || ""),
    ]
      .join(" ")
      .toLowerCase();

    return {
      id: c.id,
      name: c.name,
      phone: c.phone,
      branch: c.branch,
      amount: fmt(latestPayment ? latestPayment.amount : outstanding),
      time: last ? last.time : "",
      unread: c.unread,
      lastMessage: lastMessageText(last),
      needsReview,
      paymentStatus: latestPayment ? latestPayment.status : null,
      searchText,
    };
  });

  const tabs = [
    { id: "all", label: "All", count: chats.length },
    { id: "unread", label: "Unread", count: chats.filter((c) => c.unread > 0).length },
    { id: "pending", label: "Pending Review", count: chats.filter((c) => c.needsReview).length },
  ];

  const q = search.trim().toLowerCase();

  const visible = chats.filter(
    (c) =>
      // التاب
      (activeTab === "all" ||
        (activeTab === "unread" && c.unread > 0) ||
        (activeTab === "pending" && c.needsReview)) &&
      // البحث
      (!q || c.searchText.includes(q)) &&
      // فلتر الفرع
      (filters.branch === "All Branches" || c.branch === filters.branch) &&
      // فلتر الحالة
      (filters.status === "All Statuses" ||
        (filters.status === "Confirmed" && c.paymentStatus === "Confirmed") ||
        (filters.status === "Pending Review" && c.needsReview))
  );

  return (
    <div className="bg-white rounded-xl border border-slate-100 flex flex-col overflow-hidden">
      <ChatTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div className="flex-1 overflow-y-auto">
        {visible.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No conversations match.
          </div>
        ) : (
          visible.map((chat) => (
            <ChatListItem
              key={chat.id}
              chat={chat}
              active={chat.id === selectedId}
              onClick={() => onSelect(chat.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ChatList;