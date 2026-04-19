"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Globe, Sparkles, Search, Database, Bot, Brain, Shield } from "lucide-react";

const allProjects = [
  { title: "AutoLeadGen", desc: "Automated B2B lead generation with AI scoring and CRM integration.", tags: ["Python", "OpenAI", "HubSpot"], icon: Bot, color: "#00f0ff" },
  { title: "PriceWatcher", desc: "Real-time competitive pricing intelligence across 500+ e-commerce sites.", tags: ["Scrapy", "Redis", "React"], icon: Search, color: "#a855f7" },
  { title: "DocuMind AI", desc: "Intelligent document processing with OCR, NER, and auto-classification.", tags: ["LangChain", "Tesseract", "FastAPI"], icon: Brain, color: "#ec4899" },
  { title: "CloudSentry", desc: "Multi-cloud security monitoring with ML-powered threat detection.", tags: ["AWS", "TensorFlow", "Grafana"], icon: Shield, color: "#10b981" },
  { title: "SocialPulse", desc: "Social media analytics engine with sentiment analysis and trend prediction.", tags: ["NLP", "Streamlit", "PostgreSQL"], icon: Globe, color: "#f59e0b" },
  { title: "DataBridge ETL", desc: "High-performance ETL pipeline processing 10M+ records daily.", tags: ["Apache Spark", "Airflow", "S3"], icon: Database, color: "#3b82f6" },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -15;
    const rotateY = (x - 0.5) * 15;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={`tilt-card ${className || ""}`} style={{ transform, transition: "transform 0.15s ease-out" }} data-hover>
      {children}
    </div>
  );
}

export default function PortfolioGrid() {
  const [sectionRef, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="portfolio" className="relative">
      <div className="section-container" ref={sectionRef}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="section-label"><Sparkles className="w-3 h-3" /> Portfolio</div>
          <h2 className="section-title">Full <span className="gradient-text">project archive</span></h2>
          <p className="section-subtitle mb-12">Every project is a story of problem-solving and innovation.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}>
              <TiltCard className="glass-card p-6 h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}>
                    <project.icon className="w-5 h-5" style={{ color: project.color }} />
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-neon-cyan)] transition-all"><Globe className="w-3 h-3" /></a>
                    <a href="#" className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-neon-cyan)] transition-all"><ExternalLink className="w-3 h-3" /></a>
                  </div>
                </div>
                <h3 className="text-base font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (<span key={tag} className="px-2 py-0.5 text-[10px] font-medium text-[var(--color-text-secondary)] bg-[rgba(255,255,255,0.04)] border border-[var(--color-glass-border)] rounded-md">{tag}</span>))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
