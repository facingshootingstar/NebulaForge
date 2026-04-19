"use client";

import { Zap, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-glass-border)]">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
          <Zap className="w-4 h-4 text-[var(--color-neon-cyan)]" />
          <span className="font-semibold gradient-text">NebulaForge</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
          Built with <Heart className="w-3.5 h-3.5 text-red-400 mx-1" /> and Python
        </div>
      </div>
    </footer>
  );
}
