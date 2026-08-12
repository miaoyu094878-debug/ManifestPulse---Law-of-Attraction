import React from "react";

export const Stardust: React.FC = () => {
  const stars = [
    { top: "8%", left: "12%", delay: "0s", size: "14px", opacity: 0.7 },
    { top: "15%", left: "85%", delay: "0.8s", size: "18px", opacity: 0.9 },
    { top: "28%", left: "22%", delay: "1.4s", size: "12px", opacity: 0.6 },
    { top: "35%", left: "75%", delay: "0.3s", size: "20px", opacity: 0.8 },
    { top: "45%", left: "10%", delay: "1.9s", size: "16px", opacity: 0.75 },
    { top: "52%", left: "90%", delay: "1.1s", size: "14px", opacity: 0.65 },
    { top: "62%", left: "18%", delay: "0.5s", size: "22px", opacity: 0.85 },
    { top: "70%", left: "82%", delay: "2.2s", size: "12px", opacity: 0.7 },
    { top: "78%", left: "30%", delay: "1.6s", size: "18px", opacity: 0.9 },
    { top: "85%", left: "68%", delay: "0.2s", size: "15px", opacity: 0.6 },
    { top: "18%", left: "48%", delay: "2.5s", size: "11px", opacity: 0.5 },
    { top: "40%", left: "55%", delay: "1.2s", size: "16px", opacity: 0.8 },
    { top: "65%", left: "45%", delay: "0.7s", size: "13px", opacity: 0.7 },
    { top: "90%", left: "15%", delay: "1.8s", size: "19px", opacity: 0.85 },
    { top: "93%", left: "88%", delay: "0.4s", size: "14px", opacity: 0.75 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {stars.map((s, idx) => (
        <span
          key={idx}
          className="absolute text-[#E8B86D] animate-twinkle select-none"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            fontSize: s.size,
            opacity: s.opacity,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
};
