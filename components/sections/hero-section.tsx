"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

/**
 * HeroSection — Dia browser / Apple-inspired premium hero.
 *
 * Features:
 * - Massive centered typography with serif accent on "knows"
 * - Soft elliptical glow background (mint/cyan/blue)
 * - Glassmorphism floating UI cards showing product previews
 * - Subtle parallax on mouse movement
 * - Clean CTAs
 */

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Parallax mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Background glow — soft elliptical shape */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-[900px] h-[600px] rounded-full opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, rgba(134,239,172,0.15) 0%, rgba(103,232,249,0.1) 30%, rgba(147,197,253,0.05) 60%, transparent 80%)",
            transform: `translate(${mouse.x * 10}px, ${mouse.y * 10}px)`,
            transition: "transform 0.3s ease-out",
          }}
        />
      </div>

      {/* Floating UI Cards */}
      <FloatingCards mouse={mouse} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
        {/* Navigation pill */}
        <motion.div
          className="mb-12 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-5 py-2.5"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <span className="text-xs sm:text-sm text-white/70 font-medium">Adaptive Learning</span>
          <span className="text-white/30">•</span>
          <span className="text-xs sm:text-sm text-white/70 font-medium">Viva AI</span>
          <span className="text-white/30">•</span>
          <span className="text-xs sm:text-sm text-white/70 font-medium">Parent Insights</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-[clamp(48px,10vw,128px)] font-extrabold leading-[0.95] tracking-tight text-white"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="block">Learning that</span>
          <span className="block font-[var(--font-playfair)] italic text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-300" style={{ fontFamily: "var(--font-playfair)" }}>
            knows
          </span>
          <span className="block">your child</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="mt-8 max-w-xl text-lg sm:text-xl text-white/60 font-normal leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          An AI learning companion for Classes VI–XII. Built for NCERT, Gujarat Board and ICSE.
        </motion.p>

        {/* CTA Section */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
        >
          <Button variant="gradient" size="xl" render={<a href="/signup" />}>
            Start Learning Free
          </Button>
          <a
            href="#homi-intro"
            className="text-white/60 hover:text-white text-sm font-medium transition-colors flex items-center gap-1"
          >
            Meet Homi <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Floating glassmorphism cards showing product UI previews.
 * Subtle parallax movement based on mouse position.
 */
function FloatingCards({ mouse }: { mouse: { x: number; y: number } }) {
  const cards = [
    {
      position: "top-[12%] left-[5%] sm:left-[8%]",
      delay: 0.6,
      parallax: { x: -15, y: -10 },
      content: (
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Boards</p>
          <div className="flex gap-2">
            <span className="text-xs bg-white/10 rounded-full px-2 py-0.5 text-white/80">NCERT</span>
            <span className="text-xs bg-white/10 rounded-full px-2 py-0.5 text-white/80">Gujarat</span>
            <span className="text-xs bg-white/10 rounded-full px-2 py-0.5 text-white/80">ICSE</span>
          </div>
        </div>
      ),
    },
    {
      position: "top-[10%] right-[5%] sm:right-[8%]",
      delay: 0.8,
      parallax: { x: 15, y: -8 },
      content: (
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Viva AI Coach</p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">87%</span>
            </div>
            <span className="text-xs text-white/70">Confidence</span>
          </div>
        </div>
      ),
    },
    {
      position: "bottom-[18%] left-[3%] sm:left-[10%]",
      delay: 1.0,
      parallax: { x: -12, y: 12 },
      content: (
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Ask Homi</p>
          <p className="text-xs text-white/80 leading-snug">&ldquo;Explain photosynthesis simply&rdquo;</p>
          <p className="text-[10px] text-emerald-400/80">✓ Solved</p>
        </div>
      ),
    },
    {
      position: "bottom-[16%] right-[3%] sm:right-[8%]",
      delay: 1.2,
      parallax: { x: 14, y: 10 },
      content: (
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Parent Dashboard</p>
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-xs text-white/80">Math</span>
              <div className="w-16 h-1 rounded bg-white/10 mt-0.5">
                <div className="w-3/4 h-full rounded bg-emerald-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-white/80">Science</span>
              <div className="w-16 h-1 rounded bg-white/10 mt-0.5">
                <div className="w-1/2 h-full rounded bg-cyan-400" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      position: "bottom-[38%] right-[15%] sm:right-[20%]",
      delay: 1.4,
      parallax: { x: 8, y: 5 },
      content: (
        <div className="flex items-center gap-1.5">
          <span className="text-amber-400 text-xs">🔥</span>
          <span className="text-xs text-white/80 font-medium">14-Day Learning Streak</span>
        </div>
      ),
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          className={`absolute ${card.position} hidden sm:block`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: card.delay, ease: "easeOut" }}
          style={{
            transform: `translate(${mouse.x * card.parallax.x}px, ${mouse.y * card.parallax.y}px)`,
            transition: "transform 0.4s ease-out",
          }}
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-4 py-3 shadow-2xl shadow-black/20">
            {card.content}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
