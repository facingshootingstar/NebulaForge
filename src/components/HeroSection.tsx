"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Globe, Link2, Mail } from "lucide-react";

const lines = [
  '> Initializing NebulaForge Engine...',
  '> Loading AI modules ████████████ 100%',
  '> Neural networks: ONLINE',
  '> Automation pipelines: ACTIVE',
  '> Status: Ready to build the future',
];

export default function HeroSection() {
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Terminal typing effect
  useEffect(() => {
    if (currentLine >= lines.length) return;

    const line = lines[currentLine];
    if (currentChar < line.length) {
      const timer = setTimeout(() => {
        setTypedLines((prev) => {
          const updated = [...prev];
          updated[currentLine] = line.substring(0, currentChar + 1);
          return updated;
        });
        setCurrentChar((c) => c + 1);
      }, 30);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
        setTypedLines((prev) => [...prev, ""]);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar]);

  // Mouse tracking for orb
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Ambient gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: mousePos.x * 100 - 50,
            y: mousePos.y * 100 - 50,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
          className="absolute top-[10%] left-[15%] w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(0,240,255,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <motion.div
          animate={{
            x: -mousePos.x * 80 + 40,
            y: -mousePos.y * 80 + 40,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
          className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Interactive Orb */}
      <motion.div
        animate={{
          x: (mousePos.x - 0.5) * 60,
          y: (mousePos.y - 0.5) * 60,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="absolute right-[10%] top-[25%] hidden lg:block"
      >
        <div className="relative w-64 h-64">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border border-[rgba(0,240,255,0.15)] animate-spin-slow" />
          <div className="absolute inset-4 rounded-full border border-[rgba(168,85,247,0.15)] animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "15s" }} />
          {/* Core orb */}
          <div className="absolute inset-8 rounded-full animate-pulse-glow" style={{
            background: "radial-gradient(circle at 35% 35%, rgba(0,240,255,0.4), rgba(168,85,247,0.3), rgba(236,72,153,0.2), transparent)",
            boxShadow: "0 0 60px rgba(0,240,255,0.2), 0 0 120px rgba(168,85,247,0.1), inset 0 0 60px rgba(0,240,255,0.1)",
          }} />
          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-[var(--color-neon-cyan)]"
              style={{
                top: `${20 + Math.sin(i * 1.05) * 40}%`,
                left: `${20 + Math.cos(i * 1.05) * 40}%`,
                opacity: 0.6,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="section-label mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for work
          </motion.div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6">
            <span className="block text-[var(--color-text-primary)]">I build</span>
            <span className="block gradient-text-glow mt-2">
              AI systems
            </span>
            <span className="block text-[var(--color-text-primary)] mt-2">
              that think.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-xl leading-relaxed mb-10">
            Python engineer crafting intelligent automation, data pipelines, and
            AI-powered tools that transform how businesses operate.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <a href="#projects" className="btn-primary no-underline" data-hover>
              View my work
              <ArrowDown className="w-4 h-4" />
            </a>
            <a href="#contact" className="btn-secondary no-underline" data-hover>
              Let&apos;s talk
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Globe, href: "https://github.com", label: "GitHub" },
              { icon: Link2, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: "mailto:hello@nebulaforge.dev", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-neon-cyan)] hover:border-[rgba(0,240,255,0.2)] transition-all no-underline"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 terminal-window max-w-lg"
        >
          <div className="terminal-header">
            <div className="terminal-dot bg-[#ff5f57]" />
            <div className="terminal-dot bg-[#febc2e]" />
            <div className="terminal-dot bg-[#28c840]" />
            <span className="ml-3 text-xs text-[var(--color-text-muted)] font-mono">
              nebulaforge ~ system
            </span>
          </div>
          <div className="terminal-body">
            {typedLines.map((line, i) => (
              <div key={i} className="flex">
                <span
                  className={
                    line.includes("ONLINE") || line.includes("ACTIVE") || line.includes("Ready")
                      ? "text-green-400"
                      : line.includes("████")
                      ? "text-[var(--color-neon-purple)]"
                      : ""
                  }
                >
                  {line}
                </span>
                {i === currentLine && currentLine < lines.length && (
                  <span className="inline-block w-2 h-4 bg-[var(--color-neon-cyan)] ml-1 animate-typing-cursor" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[var(--color-glass-border)] flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-[var(--color-neon-cyan)]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
