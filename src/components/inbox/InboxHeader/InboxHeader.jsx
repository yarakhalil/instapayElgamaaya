// src/components/inbox/InboxHeader/InboxHeader.jsx
import { MessageCircle, Search, Bell, User, ChevronDown, Menu } from "lucide-react";
import FilterBar from "./FilterBar";

function InboxHeader({
  user,
  notifications = 0,
  onMenuClick,
  search,
  onSearchChange,
  filters,
  onFiltersChange,
}) {
  return (
    <header className="bg-white px-6 py-4 border-b border-slate-100 space-y-3">
      <div className="flex items-center gap-6">
        {/* زرار فتح القايمة */}
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <Menu size={20} />
        </button>

        {/* أيقونة واتساب والعنوان */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center">
            <MessageCircle size={26} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">WhatsApp Inbox</h1>
            <p className="text-xs text-slate-500">
              View and manage all customer messages and payment proofs
            </p>
          </div>
        </div>

        {/* البحث */}
        <div className="relative flex-1 max-w-xl mx-auto">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by customer name, phone or message..."
            className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-green-500"
          />
        </div>

        {/* الجرس والمستخدم */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full hover:bg-slate-100">
            <Bell size={20} className="text-slate-600" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {notifications}
              </span>
            )}
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
              <User size={20} className="text-slate-600" />
            </div>
            <div className="text-sm">
              <div className="font-semibold text-slate-900">{user.name}</div>
              <div className="text-xs text-slate-500">{user.role}</div>
            </div>
            <ChevronDown size={16} className="text-slate-400" />
          </div>
        </div>
      </div>

      <FilterBar values={filters} onChange={onFiltersChange} />
    </header>
  );
}

export default InboxHeader;