// src/components/settings/WhatsAppSection.jsx
import { useState } from "react";
import Card from "../Card/Card";
import ToggleRow from "./ToggleRow";

function WhatsAppSection() {
  const [autoVerify, setAutoVerify] = useState(true);
  const [autoReply, setAutoReply] = useState(true);

  return (
    <Card>
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-bold text-slate-900">WhatsApp integration</h2>
        <span className="text-xs font-semibold text-green-700 bg-green-100 rounded-full px-3 py-1">
          Connected
        </span>
      </div>

      <div className="flex items-center justify-between py-3 border-t border-slate-100">
        <div>
          <div className="text-sm text-slate-800">Business number</div>
          <div className="text-xs text-slate-500">+20 10 1234 5678</div>
        </div>
        <button className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-50">
          Reconnect
        </button>
      </div>

      <ToggleRow
        title="Auto verification"
        description="Extract amounts from receipts automatically"
        checked={autoVerify}
        onChange={setAutoVerify}
      />
      <ToggleRow
        title="Auto reply"
        description="Confirm receipt to the customer"
        checked={autoReply}
        onChange={setAutoReply}
      />
    </Card>
  );
}

export default WhatsAppSection;