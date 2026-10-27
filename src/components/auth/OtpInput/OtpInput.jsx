// src/components/auth/OtpInput/OtpInput.jsx
import { useRef } from "react";

function OtpInput({ length = 6, value, onChange }) {
  const inputsRef = useRef([]);

  // value نص زي "4829" وبنحوله لمصفوفة خانات
  const digits = Array.from({ length }, (_, i) => value[i] || "");

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1); // رقم واحد بس
    const newDigits = [...digits];
    newDigits[index] = digit;
    onChange(newDigits.join(""));

    if (digit && index < length - 1) {
      inputsRef.current[index + 1].focus(); // انقلي للخانة اللي بعدها
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1].focus(); // ارجعي للي قبلها
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pasted);
    inputsRef.current[Math.min(pasted.length, length - 1)].focus();
  };

  return (
    <div className="flex justify-center gap-3" dir="ltr">
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          onPaste={handlePaste}
          className="w-12 h-14 text-center text-lg font-semibold text-slate-900 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      ))}
    </div>
  );
}

export default OtpInput;