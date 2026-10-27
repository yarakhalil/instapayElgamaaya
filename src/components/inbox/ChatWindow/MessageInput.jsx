// src/components/inbox/ChatWindow/MessageInput.jsx
import { useState } from "react";
import { Paperclip, Camera, Send } from "lucide-react";

function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend?.(text);
    setText("");
  };

  return (
    <div className="flex items-center gap-3 border-t border-slate-100 bg-white p-4">
      <button className="w-10 h-10 shrink-0 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50">
        <Paperclip size={18} />
      </button>
      <button className="w-10 h-10 shrink-0 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50">
        <Camera size={18} />
      </button>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Type a message..."
        className="flex-1 min-w-0 border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-green-500"
      />

      <button
        onClick={handleSend}
        className="w-11 h-11 shrink-0 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center"
      >
        <Send size={18} />
      </button>
    </div>
  );
}

export default MessageInput;