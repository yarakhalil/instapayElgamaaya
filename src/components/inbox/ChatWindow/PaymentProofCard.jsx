// src/components/inbox/ChatWindow/PaymentProofCard.jsx
import { Image } from "lucide-react";

function PaymentProofCard({ message }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[60%] rounded-xl bg-green-100 border-2 border-green-300 p-2 shadow-sm">
        {message.image ? (
          <img src={message.image} alt="payment proof" className="rounded-lg w-full" />
        ) : (
          <div className="h-56 w-64 rounded-lg bg-white flex flex-col items-center justify-center text-slate-400 gap-2">
            <Image size={32} />
            <span className="text-xs">Payment receipt</span>
          </div>
        )}
        <div className="text-xs text-slate-400 text-right mt-1">{message.time}</div>
      </div>
    </div>
  );
}

export default PaymentProofCard;