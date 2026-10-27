// src/SettingsPage.jsx
import { useState } from "react";
import { Menu, Settings } from "lucide-react";
import SideBar from "./components/SideBar/SideBar";
import Card from "./components/Card/Card";
import SettingsNav, { sections } from "./components/settings/SettingsNav";
import ProfileSection from "./components/settings/ProfileSection";
import WhatsAppSection from "./components/settings/WhatsAppSection";
import NotificationsSection from "./components/settings/NotificationsSection";
import DataSection from "./components/settings/DataSection";

function ComingSoon({ title }) {
  return (
    <Card>
      <h2 className="font-bold text-slate-900 mb-1">{title}</h2>
      <p className="text-sm text-slate-500">This section is coming soon.</p>
    </Card>
  );
}

function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [active, setActive] = useState("profile");

  const current = sections.find((s) => s.id === active);

  const renderSection = () => {
    switch (active) {
      case "profile":
        return <ProfileSection />;
      case "whatsapp":
        return <WhatsAppSection />;
      case "notifications":
        return <NotificationsSection />;
      case "data":
        return <DataSection />;
      default:
        return <ComingSoon title={current.label} />;
    }
  };

  return (
    <div dir="ltr" className="flex min-h-screen bg-slate-50">
      <SideBar drawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* الهيدر */}
        <header className="flex items-center gap-4 bg-white px-6 py-4 border-b border-slate-100">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <Menu size={20} />
          </button>
          <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
            <Settings size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Settings</h1>
            <p className="text-xs text-slate-500">
              Manage your account, company, and integrations
            </p>
          </div>
        </header>

        {/* القايمة + المحتوى */}
        <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-6 p-6 max-w-5xl">
          <SettingsNav active={active} onChange={setActive} />

          <div className="space-y-4">
            {renderSection()}

            {active !== "data" && (
              <div className="flex justify-end gap-3">
                <button className="text-sm border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-50">
                  Cancel
                </button>
                <button className="text-sm bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg px-4 py-2">
                  Save changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;