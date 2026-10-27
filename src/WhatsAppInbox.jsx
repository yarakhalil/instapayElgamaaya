// src/WhatsAppInbox.jsx
import { useEffect, useState } from "react";
import SideBar from "./components/SideBar/SideBar";
import InboxHeader from "./components/inbox/InboxHeader/InboxHeader";
import ChatList from "./components/inbox/ChatList/ChatList";
import ChatWindow from "./components/inbox/ChatWindow/ChatWindow";
import CustomerPanel from "./components/inbox/CustomerPanel/CustomerPanel";
import { useData } from "./context/DataContext";

const user = { name: "Ahmed Mohamed", role: "Collection Manager" };

function WhatsAppInbox() {
  const { customers, markRead, attentionCount } = useData();
  const [selectedId, setSelectedId] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    branch: "All Branches",
    status: "All Statuses",
    date: "Last 7 days",
  });

  const selected = customers.find((c) => c.id === selectedId) || customers[0];

  // أي محادثة تتفتح، رسايلها الجديدة تبقى مقروءة
  useEffect(() => {
    markRead(selectedId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  return (
    <div dir="ltr" className="flex h-screen bg-slate-50">
      <SideBar
        drawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <InboxHeader
          user={user}
          notifications={attentionCount}
          onMenuClick={() => setSidebarOpen(true)}
          search={search}
          onSearchChange={setSearch}
          filters={filters}
          onFiltersChange={setFilters}
        />

        <div className="flex-1 min-h-0 grid grid-cols-[320px_minmax(0,1fr)_360px] gap-3 p-3">
          <ChatList
            selectedId={selected.id}
            onSelect={setSelectedId}
            search={search}
            filters={filters}
          />
          <ChatWindow key={`chat-${selected.id}`} customer={selected} />
          <CustomerPanel key={`panel-${selected.id}`} customer={selected} />
        </div>
      </div>
    </div>
  );
}

export default WhatsAppInbox;