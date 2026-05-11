"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { WheelOption } from "@/lib/types";
import { drawWheel, easeOut } from "@/lib/wheelUtils";

interface WheelProps {
  options: WheelOption[];
  onSpinEnd: (result: WheelOption) => void;
}

export default function Wheel({ options, onSpinEnd }: WheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const rotationRef = useRef(0);
  const animFrameRef = useRef<number>(0);

  const draw = useCallback(() => {
    if (canvasRef.current) {
      drawWheel(canvasRef.current, options, rotationRef.current);
    }
  }, [options]);

  useEffect(() => {
    draw();
  }, [draw]);

  const spin = () => {
    if (isSpinning || options.length < 2) return;
    setIsSpinning(true);

    const totalSpins = 5 + Math.random() * 5; // 5-10 full rotations
    const extraAngle = Math.random() * 2 * Math.PI;
    const totalRotation = totalSpins * 2 * Math.PI + extraAngle;
    const duration = 4000 + Math.random() * 1000;
    const startTime = performance.now();
    const startRotation = rotationRef.current;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);

      rotationRef.current = startRotation + totalRotation * eased;
      draw();

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        // Find winner: pointer is at top (−π/2), calculate which slice is there
        const arc = (2 * Math.PI) / options.length;
        const normalizedAngle = (((-rotationRef.current - Math.PI / 2) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const winnerIndex = Math.floor(normalizedAngle / arc) % options.length;
        onSpinEnd(options[winnerIndex]);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Wheel Container */}
      <div className="relative">
        {/* Outer glow ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, #7c6af7, #f7706a, #6af7c8, #f7c86a, #7c6af7)",
            filter: "blur(20px)",
            opacity: isSpinning ? 0.5 : 0.2,
            transition: "opacity 0.3s ease",
            transform: "scale(1.05)",
          }}
        />

        {/* Pointer */}
        <div
          className="absolute top-0 left-1/2 z-20"
          style={{
            transform: "translateX(-50%) translateY(-8px)",
            filter: "drop-shadow(0 4px 8px rgba(124,106,247,0.6))",
          }}
        >
          <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
            <path d="M12 32 L0 8 Q12 0 24 8 Z" fill="#7c6af7" />
            <path d="M12 28 L2 10 Q12 4 22 10 Z" fill="#9b8af9" />
            <circle cx="12" cy="6" r="4" fill="#c4b9ff" />
          </svg>
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={380}
          height={380}
          className="relative rounded-full"
          style={{
            filter: "drop-shadow(0 0 40px rgba(124,106,247,0.2))",
          }}
        />
      </div>

      {/* Spin Button */}
      <button
        onClick={spin}
        disabled={isSpinning || options.length < 2}
        className="relative px-12 py-4 rounded-2xl font-black text-white text-lg disabled:opacity-40 disabled:cursor-not-allowed overflow-hidden transition-all duration-300"
        style={{
          fontFamily: "Syne, sans-serif",
          background: isSpinning
            ? "rgba(124,106,247,0.3)"
            : "linear-gradient(135deg, #7c6af7 0%, #9b8af9 100%)",
          border: "1px solid rgba(124,106,247,0.5)",
          letterSpacing: "0.05em",
          boxShadow: isSpinning ? "none" : "0 8px 30px rgba(124,106,247,0.4)",
          transform: isSpinning ? "scale(0.97)" : "scale(1)",
        }}
      >
        {isSpinning ? (
          <span className="flex items-center gap-3">
            <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            Spinning...
          </span>
        ) : (
          <span>🎡 SPIN!</span>
        )}
      </button>

      {options.length < 2 && (
        <p className="text-sm text-center" style={{ color: "var(--muted)" }}>
          Add at least 2 options to spin
        </p>
      )}
    </div>
  );
}