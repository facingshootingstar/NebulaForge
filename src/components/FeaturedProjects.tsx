"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Globe, Bot, BarChart3, Brain, Sparkles } from "lucide-react";

const projects = [
  {
    title: "SentinelScraper",
    subtitle: "Intelligent Web Scraping Platform",
    description: "Enterprise-grade distributed scraping engine with anti-detection, proxy rotation, and AI-powered data extraction.",
    tags: ["Python", "Scrapy", "Redis", "Docker"],
    icon: Bot,
    gradient: "from-cyan-500 to-blue-600",
    metrics: { pages: "100K+/day", accuracy: "99.7%", uptime: "99.9%" },
  },
  {
    title: "NeuralFlow",
    subtitle: "AI Pipeline Orchestrator",
    description: "Visual AI/ML pipeline builder with drag-and-drop workflow design, automatic model training, and one-click deployment.",
    tags: ["FastAPI", "TensorFlow", "Celery", "React"],
    icon: Brain,
    gradient: "from-purple-500 to-pink-600",
    metrics: { models: "200+", latency: "<50ms", deploys: "500+" },
  },
  {
    title: "DataForge Analytics",
    subtitle: "Real-time Business Intelligence",
    description: "Automated BI dashboard with ML-based anomaly detection and actionable insights via NLG.",
    tags: ["Streamlit", "Plotly", "PostgreSQL", "LLM"],
    icon: BarChart3,
    gradient: "from-emerald-500 to-cyan-600",
    metrics: { sources: "50+", alerts: "Real-time", reports: "Auto" },
  },
];

export default function FeaturedProjects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="section-label"><Sparkles className="w-3 h-3" /> Featured Work</div>
          <h2 className="section-title">Projects that <span className="gradient-text">push boundaries</span></h2>
          <p className="section-subtitle mb-12">A curated selection of my most impactful projects.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }} whileHover={{ y: -8 }} className="glass-card overflow-hidden group" data-hover>
              <div className={`h-44 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center"><project.icon className="w-16 h-16 text-white/30" /></div>
                <div className="absolute bottom-3 right-3 px-3 py-1 bg-black/40 backdrop-blur-sm rounded-lg text-xs text-white/80 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />Live Preview
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div><h3 className="text-lg font-bold">{project.title}</h3><p className="text-xs text-[var(--color-text-muted)]">{project.subtitle}</p></div>
                  <div className="flex gap-2">
                    <a href="#" data-hover className="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-neon-cyan)] transition-all"><Globe className="w-3.5 h-3.5" /></a>
                    <a href="#" data-hover className="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-neon-cyan)] transition-all"><ExternalLink className="w-3.5 h-3.5" /></a>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{project.description}</p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center p-2 rounded-lg bg-[rgba(255,255,255,0.02)]">
                      <div className="text-sm font-bold text-[var(--color-neon-cyan)]">{value}</div>
                      <div className="text-[10px] text-[var(--color-text-muted)] capitalize">{key}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (<span key={tag} className="px-2.5 py-1 text-[10px] font-medium text-[var(--color-text-secondary)] bg-[rgba(255,255,255,0.04)] border border-[var(--color-glass-border)] rounded-md">{tag}</span>))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
