"use client";

import React from "react";
import { motion } from "framer-motion";
import { PromptInputBox } from "@/components/ui/ai-prompt-box";
import { QuoteDisplay } from "@/components/ui/quote-display";

interface QuoteData {
  quote: string;
  author: string;
  vibe: string;
}

export default function Home() {
  const [quote, setQuote] = React.useState<QuoteData | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [lastMood, setLastMood] = React.useState("");

  const fetchQuote = async (mood: string) => {
    setIsLoading(true);
    setLastMood(mood);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood }),
      });
      const data = await res.json();
      setQuote(data);
    } catch {
      console.error("Failed to fetch quote");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (message: string) => {
    if (!message.trim() || isLoading) return;
    fetchQuote(message);
  };

  const handleRefresh = () => {
    if (lastMood) fetchQuote(lastMood);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0d0d10]">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-violet-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-rose-900/10 blur-[100px]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col items-center gap-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Soul Sync</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20" />
          </div>
          <h1 className="text-3xl md:text-4xl font-light text-white/80 tracking-tight mb-2">
            How are you feeling?
          </h1>
          <p className="text-white/30 text-sm tracking-wide">
            Share what&apos;s on your mind — receive a quote just for you
          </p>
        </motion.div>

        {/* Quote display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full min-h-[120px] flex items-center justify-center"
        >
          <QuoteDisplay data={quote} isLoading={isLoading} onRefresh={quote ? handleRefresh : undefined} />
        </motion.div>

        {/* Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="w-full"
        >
          <PromptInputBox
            onSend={handleSend}
            isLoading={isLoading}
            placeholder="Tell me what's on your mind or how you're feeling..."
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-white/15 text-xs text-center"
        >
          Press Enter or click send — your quote will appear above
        </motion.p>
      </div>
    </main>
  );
}
