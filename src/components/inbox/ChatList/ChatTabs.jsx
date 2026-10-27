// src/components/inbox/ChatList/ChatTabs.jsx
function ChatTabs({ tabs, activeTab, onChange }) {
  return (
    <div className="flex border-b border-slate-100 px-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 ${
            activeTab === tab.id
              ? "border-green-600 text-green-700"
              : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
        >
          {tab.label}
          <span className="text-xs bg-slate-100 text-slate-600 rounded-full px-2">
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
}

export default ChatTabs;