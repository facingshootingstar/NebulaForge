"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Activity, Bot, Cpu, TrendingUp, Zap, BarChart3 } from "lucide-react";

function generateData() {
  return Array.from({ length: 20 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.floor(Math.random() * 80 + 20),
  }));
}

function MiniChart({ data, color }: { data: { value: number }[]; color: string }) {
  const max = Math.max(...data.map((d) => d.value));
  const w = 200, h = 60;
  const points = data.map((d, i) => `${(i / (data.length - 1)) * w},${h - (d.value / max) * h}`).join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-16">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${points} ${w},${h}`} fill={`url(#grad-${color})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AIDemoSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [taskCount, setTaskCount] = useState(1247);
  const [successRate, setSuccessRate] = useState(98.7);
  const [activeAgents, setActiveAgents] = useState(12);
  const [chartData, setChartData] = useState(generateData());
  const [logs, setLogs] = useState([
    { time: "19:01:23", msg: "Agent-7 completed scraping task #4521", type: "success" },
    { time: "19:01:20", msg: "Processing batch: 2,847 records", type: "info" },
    { time: "19:01:18", msg: "ML model accuracy: 97.3%", type: "info" },
    { time: "19:01:15", msg: "New data source connected: API-v3", type: "success" },
  ]);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setTaskCount((v) => v + Math.floor(Math.random() * 3 + 1));
      setSuccessRate((v) => Math.min(99.9, v + (Math.random() - 0.4) * 0.1));
      setActiveAgents((v) => Math.max(8, Math.min(16, v + Math.floor(Math.random() * 3 - 1))));
      setChartData(generateData());
      setLogs((prev) => {
        const msgs = [
          "Agent completed data extraction task",
          "Pipeline processed 1.2K records",
          "Anomaly detected - auto-resolved",
          "Model retrained with new dataset",
          "Webhook delivered successfully",
          "Cache refreshed for faster queries",
        ];
        const types: ("success" | "info" | "warning")[] = ["success", "info", "info", "success", "info", "warning"];
        const idx = Math.floor(Math.random() * msgs.length);
        const now = new Date();
        const time = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;
        return [{ time, msg: msgs[idx], type: types[idx] }, ...prev.slice(0, 5)];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [inView]);

  const stats = [
    { label: "Tasks Processed", value: taskCount.toLocaleString(), icon: Zap, color: "var(--color-neon-cyan)" },
    { label: "Success Rate", value: `${successRate.toFixed(1)}%`, icon: TrendingUp, color: "#10b981" },
    { label: "Active Agents", value: activeAgents.toString(), icon: Bot, color: "var(--color-neon-purple)" },
    { label: "Avg Latency", value: "23ms", icon: Activity, color: "#f59e0b" },
  ];

  return (
    <section id="ai-demo" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="section-label"><Cpu className="w-3 h-3" /> Live Demo</div>
          <h2 className="section-title">AI Automation <span className="gradient-text">in action</span></h2>
          <p className="section-subtitle mb-10">Watch my automation engine process data in real-time. This is a simulated preview of actual production systems.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="glass-card p-6 md:p-8">
          {/* Top Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="dash-widget">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                  <span className="text-xs text-[var(--color-text-muted)]">{stat.label}</span>
                </div>
                <div className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart */}
            <div className="dash-widget">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-[var(--color-neon-cyan)]" />
                <span className="text-sm font-medium">Processing Throughput</span>
                <span className="ml-auto text-xs text-green-400">▲ 12.4%</span>
              </div>
              <MiniChart data={chartData} color="#00f0ff" />
            </div>

            {/* Logs */}
            <div className="dash-widget font-mono text-xs">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-[var(--color-neon-purple)]" />
                <span className="text-sm font-medium font-sans">Live Activity Feed</span>
                <span className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {logs.map((log, i) => (
                  <motion.div key={`${log.time}-${i}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3 py-1.5 border-b border-[var(--color-glass-border)]">
                    <span className="text-[var(--color-text-muted)] shrink-0">{log.time}</span>
                    <span className={log.type === "success" ? "text-green-400" : log.type === "warning" ? "text-yellow-400" : "text-[var(--color-text-secondary)]"}>{log.msg}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
