// src/components/inbox/ChatWindow/ChatWindow.jsx
import { useData } from "../../../context/DataContext";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function ChatWindow({ customer }) {
  const { addMessage } = useData();

  return (
    <div className="bg-white rounded-xl border border-slate-100 flex flex-col overflow-hidden h-full min-w-0">
      <ChatHeader customer={customer} />
      <MessageList messages={customer.messages} />
      <MessageInput onSend={(text) => addMessage(customer.id, text)} />
    </div>
  );
}

export default ChatWindow;