"use client";

import { WheelOption } from "@/lib/types";
import { useEffect } from "react";

interface ResultModalProps {
  result: WheelOption | null;
  history: { option: WheelOption; time: string }[];
  onClose: () => void;
}

export default function ResultModal({ result, history, onClose }: ResultModalProps) {
  useEffect(() => {
    if (result) {
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }
  }, [result, onClose]);

  if (!result) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(10,10,15,0.85)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      <div
        className="relative max-w-sm w-full rounded-3xl p-8 text-center"
        style={{
          background: "var(--surface)",
          border: `2px solid ${result.color}40`,
          boxShadow: `0 0 60px ${result.color}30`,
          animation: "popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Color burst */}
        <div
          className="absolute inset-0 rounded-3xl opacity-5"
          style={{ background: result.color }}
        />

        {/* Emoji */}
        <div className="text-6xl mb-4" style={{ animation: "bounce 0.6s ease 0.3s both" }}>
          🎉
        </div>

        <p className="text-xs font-bold mb-2" style={{ fontFamily: "Syne, sans-serif", color: "var(--muted)", letterSpacing: "0.1em" }}>
          THE WHEEL HAS SPOKEN
        </p>

        <div
          className="py-4 px-6 rounded-2xl mb-6"
          style={{ background: `${result.color}15`, border: `1px solid ${result.color}30` }}
        >
          <h2
            className="text-3xl font-black"
            style={{ fontFamily: "Syne, sans-serif", color: result.color }}
          >
            {result.label}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl font-bold text-white"
          style={{
            fontFamily: "Syne, sans-serif",
            background: `linear-gradient(135deg, ${result.color}, ${result.color}99)`,
            boxShadow: `0 8px 20px ${result.color}30`,
          }}
        >
          Spin Again!
        </button>
      </div>

      <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.7) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0) rotate(0); }
          30% { transform: translateY(-15px) rotate(-10deg); }
          60% { transform: translateY(-8px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}