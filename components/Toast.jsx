"use client";
import { useState, useEffect } from "react";
import { CheckCircle, Info } from "lucide-react";

export default function Toast() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const handleToast = (e) => {
      // Extract message from event
      const msg = e.detail;
      setMessage(msg);
      
      // If it says "Removed", maybe we show a different style
      setIsError(msg.toLowerCase().includes("removed"));
      
      setVisible(true);

      // Auto-hide
      const timer = setTimeout(() => {
        setVisible(false);
      }, 3000);

      return () => clearTimeout(timer);
    };

    // We listen to both window AND document just to be 100% sure
    window.addEventListener("showToast", handleToast);
    document.addEventListener("showToast", handleToast);

    return () => {
      window.removeEventListener("showToast", handleToast);
      document.removeEventListener("showToast", handleToast);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-10 right-4 md:right-10 z-[1000] animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border ${
        isError ? "bg-zinc-900 border-white/10 text-white" : "bg-white text-black border-gray-200"
      }`}>
        {isError ? <Info className="text-gray-400" size={20} /> : <CheckCircle className="text-red-600" size={20} />}
        <span className="font-bold text-sm">{message}</span>
      </div>
    </div>
  );
}