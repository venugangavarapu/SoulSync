"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw } from "lucide-react";

interface QuoteData {
  quote: string;
  author: string;
  vibe: string;
}

const vibeColors: Record<string, { from: string; to: string; accent: string; glow: string }> = {
  Serenity:   { from: "#e0f2fe", to: "#bfdbfe", accent: "#3b82f6", glow: "rgba(59,130,246,0.25)" },
  Resilience: { from: "#fce7f3", to: "#fbcfe8", accent: "#ec4899", glow: "rgba(236,72,153,0.25)" },
  Hope:       { from: "#fef9c3", to: "#fde68a", accent: "#f59e0b", glow: "rgba(245,158,11,0.25)" },
  Clarity:    { from: "#d1fae5", to: "#a7f3d0", accent: "#10b981", glow: "rgba(16,185,129,0.25)" },
  Warmth:     { from: "#ffedd5", to: "#fed7aa", accent: "#f97316", glow: "rgba(249,115,22,0.25)" },
  Courage:    { from: "#ede9fe", to: "#ddd6fe", accent: "#8b5cf6", glow: "rgba(139,92,246,0.25)" },
  Peace:      { from: "#e0f7fa", to: "#b2ebf2", accent: "#06b6d4", glow: "rgba(6,182,212,0.25)" },
  default:    { from: "#f0fdf4", to: "#dcfce7", accent: "#22c55e", glow: "rgba(34,197,94,0.25)" },
};

function getVibeStyle(vibe: string) {
  return vibeColors[vibe] ?? vibeColors.default;
}

interface QuoteDisplayProps {
  data: QuoteData | null;
  isLoading: boolean;
  onRefresh?: () => void;
}

export function QuoteDisplay({ data, isLoading, onRefresh }: QuoteDisplayProps) {
  const style = data ? getVibeStyle(data.vibe) : vibeColors.default;

  return (
    <div className="w-full flex justify-center">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center gap-3 py-10"
          >
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-white/50"
                  animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
            <p className="text-white/40 text-sm tracking-widest uppercase">Crafting your quote</p>
          </motion.div>
        )}

        {!isLoading && data && (
          <motion.div
            key={data.quote}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl"
          >
            <div
              className="relative rounded-3xl p-8 overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${style.from}10, ${style.to}18)`,
                border: `1px solid ${style.accent}30`,
                boxShadow: `0 0 60px ${style.glow}, 0 20px 60px rgba(0,0,0,0.3)`,
              }}
            >
              {/* Soft ambient orb */}
              <div
                className="absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ background: style.accent }}
              />
              <div
                className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full blur-3xl opacity-15 pointer-events-none"
                style={{ background: style.to }}
              />

              {/* Vibe badge */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-1.5 mb-6"
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: style.accent }} />
                <span
                  className="text-xs font-semibold tracking-[0.2em] uppercase"
                  style={{ color: style.accent }}
                >
                  {data.vibe}
                </span>
              </motion.div>

              {/* Quote mark */}
              <div
                className="text-7xl leading-none font-serif mb-2 opacity-20 select-none"
                style={{ color: style.accent }}
              >
                &ldquo;
              </div>

              {/* Quote text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-xl md:text-2xl font-light leading-relaxed tracking-wide text-white/90 mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {data.quote}
              </motion.p>

              {/* Author */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-px w-8 opacity-40"
                    style={{ background: style.accent }}
                  />
                  <span className="text-sm text-white/50 italic">— {data.author}</span>
                </div>

                {onRefresh && (
                  <button
                    onClick={onRefresh}
                    className="group flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
                  >
                    <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                    new quote
                  </button>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}

        {!isLoading && !data && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-10"
          >
            <p className="text-white/25 text-sm tracking-wide">
              Share what&apos;s on your mind to receive your quote
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
