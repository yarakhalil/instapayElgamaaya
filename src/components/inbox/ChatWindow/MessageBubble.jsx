// src/components/inbox/ChatWindow/MessageBubble.jsx
import { CheckCheck } from "lucide-react";

function MessageBubble({ message }) {
  const isMine = message.from === "me";

  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
      <div
        dir="rtl"
        className={`max-w-[75%] rounded-xl px-4 py-3 text-sm text-slate-800 shadow-sm ${
          isMine ? "bg-green-100" : "bg-white"
        }`}
      >
        <p className="leading-relaxed">{message.text}</p>

        <div dir="ltr" className="flex items-center justify-end gap-1 mt-1 text-xs text-slate-400">
          {message.time}
          {isMine && <CheckCheck size={14} className="text-blue-500" />}
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;