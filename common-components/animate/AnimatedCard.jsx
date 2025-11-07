import { useState,useEffect } from "react";

export function AnimatedCard({ label, value, unit, visible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (visible) {
      let start = 0;
      const end = value;
      const duration = 1200;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [visible, value]);

  return (
    <div
      className={`bg-gray-950 border border-gray-600/50 rounded-lg p-4 text-center transition-all duration-700 ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
      }`}
    >
      <div className="text-gray-500 text-xs mb-2 font-semibold">{label}</div>
      <div className="text-2xl md:text-3xl font-bold text-emerald-400 mb-1">
        {Math.floor(count).toLocaleString()}
      </div>
      <div className="text-gray-500 text-xs">{unit}</div>
    </div>
  );
}

export function AnimatedTextCard({ label, text, subText, visible }) {
  return (
    <div
      className={`bg-gray-950 border border-gray-600/50 rounded-lg p-4 text-center transition-all duration-700 ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
      }`}
    >
      <div className="text-gray-500 text-xs mb-2 font-semibold">{label}</div>
      <div className="text-2xl md:text-3xl font-bold text-emerald-400 mb-1">
        {text}
      </div>
      <div className="text-gray-500 text-xs">{subText}</div>
    </div>
  );
}
