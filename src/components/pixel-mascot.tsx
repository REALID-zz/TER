"use client";

import { motion } from "framer-motion";

export function PixelMascot() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0], opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 5.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      className="relative mx-auto h-[320px] w-full max-w-[380px] overflow-hidden rounded-[2rem] border border-white/50 bg-[radial-gradient(circle_at_top,_rgba(210,255,234,0.9),_rgba(250,246,244,0.75)_34%,_rgba(244,236,240,0.88)_70%)] shadow-[0_20px_80px_rgba(170,200,190,0.25)]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.38),transparent_22%,transparent_78%,rgba(255,255,255,0.24))]" />
      <div className="absolute left-1/2 top-12 flex -translate-x-1/2 gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-2 text-xs font-medium text-zinc-500 shadow-sm backdrop-blur">
        <span className="rounded-full border border-zinc-200 px-3 py-1">pass</span>
        <span className="rounded-full border border-zinc-200 px-3 py-1">now</span>
        <span className="rounded-full border border-zinc-200 px-3 py-1">future</span>
      </div>

      <div className="pixel glow absolute left-[27%] top-[35%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[33%] top-[35%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[39%] top-[35%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[45%] top-[35%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[51%] top-[35%] h-6 w-6 rounded-[6px]" />

      <div className="pixel glow absolute left-[27%] top-[41%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[51%] top-[41%] h-6 w-6 rounded-[6px]" />

      <div className="pixel glow absolute left-[27%] top-[47%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[33%] top-[47%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[39%] top-[47%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[45%] top-[47%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[51%] top-[47%] h-6 w-6 rounded-[6px]" />

      <div className="pixel eye absolute left-[35%] top-[41.8%] h-2.5 w-6 rounded-full" />
      <div className="pixel eye absolute left-[45%] top-[41.8%] h-2.5 w-6 rounded-full" />
      <div className="pixel eye absolute left-[41.5%] top-[46.2%] h-2.5 w-2.5 rounded-full" />

      <div className="pixel glow absolute left-[37%] top-[54%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[37%] top-[60%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[37%] top-[66%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[43%] top-[60%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[49%] top-[60%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[55%] top-[60%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[61%] top-[60%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[61%] top-[66%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[61%] top-[72%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[67%] top-[78%] h-6 w-6 rounded-[6px]" />
      <div className="pixel glow absolute left-[73%] top-[72%] h-6 w-6 rounded-[6px]" />

      <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/60 bg-white/55 p-4 text-sm text-zinc-600 backdrop-blur">
        <p className="font-medium text-zinc-800">Mood: operational, barely.</p>
        <p className="mt-1">A resident of FVFC. Still glowing. Still not rushing.</p>
      </div>
    </motion.div>
  );
}
