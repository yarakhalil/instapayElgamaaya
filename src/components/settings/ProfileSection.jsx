// src/components/settings/ProfileSection.jsx
import { useState } from "react";
import { User } from "lucide-react";
import Card from "../Card/Card";

const fields = [
  { key: "name", label: "Full name" },
  { key: "role", label: "Role" },
  { key: "email", label: "Email", type: "email" },
  { key: "phone", label: "Phone" },
];

function ProfileSection() {
  const [form, setForm] = useState({
    name: "Ahmed Mohamed",
    role: "Collection Manager",
    email: "ahmed@company.com",
    phone: "+20 101 234 5678",
  });

  const handleChange = (key) => (e) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <Card>
      <h2 className="font-bold text-slate-900 mb-4">Profile</h2>

      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center">
          <User size={26} className="text-slate-500" />
        </div>
        <button className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-50">
          Change photo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-xs text-slate-500 mb-1">{f.label}</label>
            <input
              type={f.type || "text"}
              value={form[f.key]}
              onChange={handleChange(f.key)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-500"
            />
          </div>
        ))}
      </div>
    </Card>
  );
}

export default ProfileSection;