"use client";

import { WheelOption } from "@/lib/types";
import { WHEEL_COLORS } from "@/lib/wheelUtils";
import { useState } from "react";

interface OptionsListProps {
  options: WheelOption[];
  onOptionsChange: (options: WheelOption[]) => void;
}

const PRESETS = [
  {
    name: "🍕 Food",
    items: ["Pizza", "Sushi", "Burger", "Tacos", "Pasta", "Salad"],
  },
  {
    name: "🎮 Games",
    items: ["Chess", "Minecraft", "FIFA", "Fortnite", "Valorant", "Among Us"],
  },
  {
    name: "💼 Tasks",
    items: ["Email", "Code Review", "Meeting", "Design", "Research", "Break"],
  },
  {
    name: "🎬 Movies",
    items: ["Action", "Comedy", "Horror", "Romance", "Sci-Fi", "Drama"],
  },
];

export default function OptionsList({ options, onOptionsChange }: OptionsListProps) {
  const [newOption, setNewOption] = useState("");

  const addOption = () => {
    if (!newOption.trim() || options.length >= 12) return;
    const id = Date.now().toString();
    const color = WHEEL_COLORS[options.length % WHEEL_COLORS.length];
    onOptionsChange([...options, { id, label: newOption.trim(), color }]);
    setNewOption("");
  };

  const removeOption = (id: string) => {
    onOptionsChange(options.filter((o) => o.id !== id));
  };

  const loadPreset = (items: string[]) => {
    const newOptions = items.map((label, i) => ({
      id: `${Date.now()}-${i}`,
      label,
      color: WHEEL_COLORS[i % WHEEL_COLORS.length],
    }));
    onOptionsChange(newOptions);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") addOption();
  };

  return (
    <div className="space-y-5">
      {/* Presets */}
      <div>
        <p className="text-xs font-semibold mb-2" style={{ fontFamily: "Syne, sans-serif", color: "var(--muted)", letterSpacing: "0.08em" }}>
          QUICK PRESETS
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => loadPreset(preset.items)}
              className="text-xs py-2 px-3 rounded-xl text-left transition-all duration-200"
              style={{
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                color: "var(--muted)",
                fontFamily: "DM Sans, sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLElement).style.color = "var(--text)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.color = "var(--muted)";
              }}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Add Option */}
      <div>
        <p className="text-xs font-semibold mb-2" style={{ fontFamily: "Syne, sans-serif", color: "var(--muted)", letterSpacing: "0.08em" }}>
          ADD OPTION ({options.length}/12)
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={newOption}
            onChange={(e) => setNewOption(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type an option..."
            className="input-field flex-1 rounded-xl px-4 py-2.5 text-sm"
            style={{ fontFamily: "DM Sans, sans-serif" }}
            maxLength={30}
          />
          <button
            onClick={addOption}
            disabled={!newOption.trim() || options.length >= 12}
            className="px-4 py-2.5 rounded-xl font-bold text-sm disabled:opacity-40 transition-all duration-200"
            style={{
              background: "rgba(124,106,247,0.15)",
              border: "1px solid rgba(124,106,247,0.3)",
              color: "var(--accent)",
              fontFamily: "Syne, sans-serif",
            }}
          >
            + Add
          </button>
        </div>
      </div>

      {/* Options List */}
      {options.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold" style={{ fontFamily: "Syne, sans-serif", color: "var(--muted)", letterSpacing: "0.08em" }}>
            OPTIONS ON WHEEL
          </p>
          <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            {options.map((option, i) => (
              <div
                key={option.id}
                className="flex items-center gap-3 py-2.5 px-3 rounded-xl"
                style={{
                  background: "var(--surface2)",
                  border: "1px solid var(--border)",
                  animation: "fadeUp 0.3s ease forwards",
                  animationDelay: `${i * 0.03}s`,
                  opacity: 0,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ background: option.color, boxShadow: `0 0 8px ${option.color}50` }}
                />
                <span className="flex-1 text-sm truncate" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--text)" }}>
                  {option.label}
                </span>
                <button
                  onClick={() => removeOption(option.id)}
                  className="text-xs w-5 h-5 flex items-center justify-center rounded-full transition-all duration-200 flex-shrink-0"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--accent2)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(247,112,106,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clear All */}
      {options.length > 0 && (
        <button
          onClick={() => onOptionsChange([])}
          className="w-full py-2 rounded-xl text-xs font-medium transition-all duration-200"
          style={{
            background: "rgba(247,112,106,0.05)",
            border: "1px solid rgba(247,112,106,0.15)",
            color: "var(--accent2)",
            fontFamily: "Syne, sans-serif",
          }}
        >
          Clear All Options
        </button>
      )}
    </div>
  );
}