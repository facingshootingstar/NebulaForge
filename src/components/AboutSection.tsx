"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  Cpu,
  Database,
  Globe,
  Layers,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const skills = [
  { name: "Python / FastAPI", level: 95, icon: Terminal },
  { name: "AI / Machine Learning", level: 90, icon: Brain },
  { name: "Web Scraping & Data", level: 92, icon: Database },
  { name: "Automation Systems", level: 88, icon: Zap },
  { name: "LLM Integration", level: 85, icon: Sparkles },
  { name: "Cloud & DevOps", level: 80, icon: Globe },
];

const techStack = [
  { name: "Python", icon: Terminal, color: "#3776AB" },
  { name: "TensorFlow", icon: Brain, color: "#FF6F00" },
  { name: "Scrapy", icon: Database, color: "#60A839" },
  { name: "FastAPI", icon: Zap, color: "#009688" },
  { name: "Docker", icon: Layers, color: "#2496ED" },
  { name: "React", icon: Globe, color: "#61DAFB" },
  { name: "LangChain", icon: Sparkles, color: "#1C3C3C" },
  { name: "PostgreSQL", icon: Cpu, color: "#4169E1" },
];

export default function AboutSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  return (
    <section id="about" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={itemVariants}>
            <div className="section-label">
              <Sparkles className="w-3 h-3" /> About Me
            </div>
            <h2 className="section-title">
              Engineering the{" "}
              <span className="gradient-text">impossible</span>
            </h2>
            <p className="section-subtitle mb-12">
              With 5+ years building intelligent systems, I turn complex business
              challenges into elegant, automated solutions. From data pipelines
              to AI agents — I make machines work harder so you don&apos;t have to.
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Skills Card - spans 2 cols */}
            <motion.div
              variants={itemVariants}
              className="glass-card p-6 md:col-span-2 lg:col-span-2"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[var(--color-neon-cyan)]" />
                Core Skills
              </h3>
              <div className="space-y-5">
                {skills.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-4 h-4 text-[var(--color-neon-cyan)] opacity-60" />
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--color-text-muted)] font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar-track">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ scaleX: 0 }}
                        animate={inView ? { scaleX: skill.level / 100 } : { scaleX: 0 }}
                        transition={{
                          duration: 1.5,
                          delay: 0.5 + i * 0.1,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div variants={itemVariants} className="glass-card p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Brain className="w-4 h-4 text-[var(--color-neon-purple)]" />
                By the Numbers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "50+", label: "Projects" },
                  { value: "5+", label: "Years Exp" },
                  { value: "30+", label: "Clients" },
                  { value: "99%", label: "Uptime" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 rounded-xl bg-[rgba(255,255,255,0.02)]">
                    <div className="text-2xl font-black gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[var(--color-text-muted)] mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tech Stack Card - spans full width */}
            <motion.div
              variants={itemVariants}
              className="glass-card p-6 md:col-span-2 lg:col-span-3"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[var(--color-neon-cyan)]" />
                Tech Stack
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {techStack.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    whileHover={{ y: -5, scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-glass-border)] hover:border-[rgba(0,240,255,0.15)] transition-colors cursor-default"
                    data-hover
                  >
                    <motion.div
                      initial={{ rotateY: 0 }}
                      animate={inView ? { rotateY: 360 } : { rotateY: 0 }}
                      transition={{ duration: 1, delay: 1 + i * 0.1, ease: "easeOut" }}
                    >
                      <tech.icon
                        className="w-6 h-6"
                        style={{ color: tech.color }}
                      />
                    </motion.div>
                    <span className="text-xs text-[var(--color-text-secondary)] font-medium text-center">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
