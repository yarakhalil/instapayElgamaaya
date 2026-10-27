import { Bell, Calendar, User, Menu } from "lucide-react";

function Header({ user, date, notifications, onMenuClick }) {
  return (
    <header
      dir="rtl"
      className="flex items-center justify-between bg-white px-6 py-4 border-b border-slate-100"
    >
      <div className="flex items-center gap-6">
        <div className="text-sm">
          <div className="font-semibold text-slate-900">{user.name}</div>
          <div className="text-slate-500">{user.role}</div>
        </div>

        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
          <User size={20} className="text-slate-600" />
        </div>

        <button className="relative p-2 rounded-full hover:bg-slate-100">
          <Bell size={20} className="text-slate-600" />
          {notifications > 0 && (
            <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {notifications}
            </span>
          )}
        </button>

        <div className="flex items-center gap-3">
          <Calendar size={18} className="text-slate-500" />
          <div className="text-sm text-slate-500">{date}</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className="text-xl font-bold text-slate-900">
            👋 مرحباً {user.firstName}
          </h1>
          <p className="text-sm text-slate-500">
            إليك ملخص أداء التحصيل اليومي
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;

