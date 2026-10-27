// src/components/inbox/ChatWindow/ChatHeader.jsx
import { User, Phone, Video, MoreVertical } from "lucide-react";

function ChatHeader({ customer }) {
  return (
    <div className="border-b border-slate-100 bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 shrink-0 rounded-full bg-slate-200 flex items-center justify-center">
          <User size={22} className="text-slate-500" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-900 truncate">{customer.name}</div>
          <div className="text-sm text-slate-500 truncate">{customer.phone}</div>
          <div className="text-xs text-green-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Active now
          </div>
        </div>

        <div className="flex items-center gap-2 text-green-600 shrink-0">
          <button className="p-2 rounded-lg hover:bg-green-50"><Phone size={18} /></button>
          <button className="p-2 rounded-lg hover:bg-green-50"><Video size={18} /></button>
          <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"><MoreVertical size={18} /></button>
        </div>
      </div>

      {/* التاجز */}
      <div className="flex flex-wrap gap-2 mt-3">
        {customer.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-blue-50 text-blue-600 rounded-full px-3 py-1 whitespace-nowrap"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ChatHeader;