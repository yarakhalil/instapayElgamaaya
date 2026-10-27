// src/components/auth/ResendTimer/ResendTimer.jsx
import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

function ResendTimer({ seconds = 45, onResend }) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft === 0) return;
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");

  if (timeLeft === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          setTimeLeft(seconds);
          onResend?.();
        }}
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        Resend code
      </button>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
      <Clock size={16} />
      Resend code in {mm}:{ss}
    </div>
  );
}

export default ResendTimer;