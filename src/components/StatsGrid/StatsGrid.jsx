
import { MessageSquare, Wallet, Clock, Users } from "lucide-react";
import StatCard from "../StatCard/StatCard";


const stats = [
  {
    id: 1,
    icon: MessageSquare,
    title: "إجمالي الرسائل المستلمة",
    value: "248",
    trend: 12,
    compareLabel: "مقارنة بالأمس",
    bg: "bg-blue-50",
    iconBg: "bg-blue-500",
  },
  {
    id: 2,
    icon: Wallet,
    title: "المدفوعات المؤكدة",
    value: "162,450",
    unit: "EGP",
    compareLabel: "مقارنة بالأمس",
    bg: "bg-green-50",
    iconBg: "bg-green-500",
  },
  {
    id: 3,
    icon: Clock,
    title: "المتأخرات",
    value: "101,130",
    unit: "EGP",
    trend: -6,
    compareLabel: "مقارنة بالأمس",
    bg: "bg-orange-50",
    iconBg: "bg-orange-500",
  },
  {
    id: 4,
    icon: Users,
    title: "عدد العملاء النشطين",
    value: "1,248",
    trend: 9,
    compareLabel: "مقارنة بالأسبوع الماضي",
    bg: "bg-purple-50",
    iconBg: "bg-purple-500",
  },
];

function StatsGrid() {
  return (
    <div dir="rtl" className="grid grid-cols-4 gap-4 p-6">
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </div>
  );
}

export default StatsGrid;