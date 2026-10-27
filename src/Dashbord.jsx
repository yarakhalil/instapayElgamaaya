// src/Dashbord.jsx
import { useState } from "react";
import ChannelPerformance from "./components/ChannelPerformance/ChannelPerformance";
import CollectionTrendChart from "./components/CollectionTrendChart/CollectionTrendChart";
import Header from "./components/Header/Header";
import PaymentMethodsChart from "./components/PaymentMethodsChart/PaymentMethodsChart";
import SideBar from "./components/SideBar/SideBar";
import StatsGrid from "./components/StatsGrid/StatsGrid";
import RecentPaymentsTable from "./components/RecentPaymentsTable/RecentPaymentsTable";
import InsightsCard from "./components/InsightsCard/InsightsCard";
import OverdueCard from "./components/OverdueCard/OverdueCard";
import { useData } from "./context/DataContext";

const user = {
  firstName: "أحمد",
  name: "أحمد محمد",
  role: "Admin",
  avatar: "/avatar.jpg",
};

function Dashbord() {
  const { attentionCount } = useData();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div dir="ltr" className="flex">
      <SideBar
        drawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0">
        <Header
          notifications={attentionCount}
          date="الاثنين، 28 أبريل 2025"
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <StatsGrid />

        <div dir="rtl" className="grid grid-cols-3 gap-4 px-6">
          <ChannelPerformance />
          <PaymentMethodsChart />
          <CollectionTrendChart />
        </div>

        <div dir="rtl" className="grid grid-cols-3 gap-4 px-6 mt-4 pb-6">
          <OverdueCard />
          <InsightsCard />
          <RecentPaymentsTable />
        </div>
      </div>
    </div>
  );
}

export default Dashbord;