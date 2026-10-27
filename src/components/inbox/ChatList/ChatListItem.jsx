// src/components/inbox/ChatList/ChatListItem.jsx
import { User } from "lucide-react";

function ChatListItem({ chat, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-start gap-3 px-4 py-4 cursor-pointer border-b border-slate-100 ${
        active ? "bg-green-50" : "hover:bg-slate-50"
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
        <User size={22} className="text-slate-500" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-sm text-slate-900 truncate">
            {chat.name}
          </span>
          <span className="text-xs font-semibold text-green-700 bg-green-100 rounded-full px-2 py-0.5 shrink-0">
            {chat.amount}
          </span>
        </div>

        <div className="text-xs text-slate-500">{chat.phone}</div>

        <div dir="rtl" className="text-xs text-slate-400 truncate mt-1 text-right">
          {chat.lastMessage}
        </div>
      </div>

      {/* الوقت والعداد */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <span className="text-xs text-slate-400">{chat.time}</span>
        {chat.unread > 0 && (
          <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
            {chat.unread}
          </span>
        )}
      </div>
    </div>
  );
}

export default ChatListItem;