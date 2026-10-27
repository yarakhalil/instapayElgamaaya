// src/components/inbox/ChatWindow/MessageList.jsx
import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import PaymentProofCard from "./PaymentProofCard";

function MessageList({ messages }) {
  const listRef = useRef(null);

  // انزل لآخر رسالة لما المحادثة تتفتح أو تيجي رسالة جديدة
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={listRef}
      className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50 p-5 space-y-4"
    >
      <div className="flex justify-center">
        <span className="text-xs bg-white border border-slate-200 text-slate-500 rounded-full px-3 py-1">
          Today
        </span>
      </div>

      {messages.map((m) =>
        m.type === "image" ? (
          <PaymentProofCard key={m.id} message={m} />
        ) : (
          <MessageBubble key={m.id} message={m} />
        )
      )}
    </div>
  );
}

export default MessageList;