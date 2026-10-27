// src/components/settings/NotificationsSection.jsx
import { useState } from "react";
import Card from "../Card/Card";
import ToggleRow from "./ToggleRow";

const options = [
  { key: "proof", title: "New payment proof" },
  { key: "overdue", title: "Overdue reminders" },
  { key: "daily", title: "Daily summary email" },
];

function NotificationsSection() {
  const [values, setValues] = useState({ proof: true, overdue: true, daily: false });

  return (
    <Card>
      <h2 className="font-bold text-slate-900 mb-2">Notifications</h2>

      {options.map((o) => (
        <ToggleRow
          key={o.key}
          title={o.title}
          checked={values[o.key]}
          onChange={(v) => setValues({ ...values, [o.key]: v })}
        />
      ))}
    </Card>
  );
}

export default NotificationsSection;