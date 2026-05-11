"use client";

import { useState } from "react";
import Wheel from "@/components/Wheel";
import OptionsList from "@/components/OptionsList";
import ResultModal from "@/components/ResultModal";
import { WheelOption } from "@/lib/types";
import { WHEEL_COLORS } from "@/lib/wheelUtils";

const DEFAULT_OPTIONS: WheelOption[] = [
  { id: "1", label: "Option 1", color: WHEEL_COLORS[0] },
  { id: "2", label: "Option 2", color: WHEEL_COLORS[1] },
  { id: "3", label: "Option 3", color: WHEEL_COLORS[2] },
  { id: "4", label: "Option 4", color: WHEEL_COLORS[3] },
];

export default function Home() {
  const [options, setOptions] = useState<WheelOption[]>(DEFAULT_OPTIONS);
  const [result, setResult] = useState<WheelOption | null>(null);
  const [history, setHistory] = useState<{ option: WheelOption; time: string }[]>([]);

  const handleSpinEnd = (winner: WheelOption) => {
    setResult(winner);
    setHistory((prev) => [
      { option: winner, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 9),
    ]);
  };

  return (
    <>
      <div className="bg-mesh" />
      <div className="relative z-10 min-h-screen">

        {/* Header */}
        <header className="text-center pt-12 pb-8 px-4">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-3">
            <span className="shimmer-text">Spin</span>
            <span style={{ color: "var(--text)" }}>It</span>
          </h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Add your options. Let fate decide. 🎡
          </p>
        </header>

        {/* Main */}
        <main className="max-w-5xl mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* Wheel - center */}
            <div className="lg:col-span-3 flex justify-center">
              <Wheel options={options} onSpinEnd={handleSpinEnd} />
            </div>

            {/* Right Panel */}
            <div className="lg:col-span-2 space-y-5">
              {/* Options Panel */}
              <div className="glass rounded-3xl p-6">
                <h2 className="text-sm font-bold mb-4" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "0.08em", color: "var(--text)" }}>
                  ⚙ WHEEL OPTIONS
                </h2>
                <OptionsList options={options} onOptionsChange={setOptions} />
              </div>

              {/* History */}
              {history.length > 0 && (
                <div className="glass rounded-3xl p-6">
                  <h2 className="text-sm font-bold mb-4" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "0.08em", color: "var(--text)" }}>
                    📜 SPIN HISTORY
                  </h2>
                  <div className="space-y-2">
                    {history.map((h, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 py-2 px-3 rounded-xl"
                        style={{
                          background: "var(--surface2)",
                          border: "1px solid var(--border)",
                          opacity: 1 - i * 0.08,
                        }}
                      >
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: h.option.color }}
                        />
                        <span className="flex-1 text-sm font-medium" style={{ color: "var(--text)" }}>
                          {h.option.label}
                        </span>
                        <span className="text-xs" style={{ color: "var(--muted)", fontFamily: "DM Sans, sans-serif" }}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Result Modal */}
        <ResultModal
          result={result}
          history={history}
          onClose={() => setResult(null)}
        />
      </div>
    </>
  );
}