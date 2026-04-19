"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Send, Sparkles, Mail, User, MessageSquare } from "lucide-react";

function createConfetti() {
  const colors = ["#00f0ff", "#a855f7", "#ec4899", "#10b981", "#f59e0b", "#3b82f6"];
  const pieces: HTMLDivElement[] = [];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.left = `${Math.random() * 100}vw`;
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    el.style.width = `${Math.random() * 8 + 4}px`;
    el.style.height = `${Math.random() * 8 + 4}px`;
    el.style.animationDuration = `${Math.random() * 2 + 2}s`;
    el.style.animationDelay = `${Math.random() * 0.5}s`;
    document.body.appendChild(el);
    pieces.push(el);
  }
  setTimeout(() => pieces.forEach((p) => p.remove()), 4000);
}

export default function ContactSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMagneticMove = useCallback((e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btnRef.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  }, []);

  const handleMagneticLeave = useCallback(() => {
    if (btnRef.current) btnRef.current.style.transform = "translate(0, 0)";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    createConfetti();
  };

  return (
    <section id="contact" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="section-label"><Mail className="w-3 h-3" /> Contact</div>
          <h2 className="section-title">Let&apos;s build <span className="gradient-text">something great</span></h2>
          <p className="section-subtitle mb-12">Have a project in mind? I&apos;d love to hear about it. Send me a message and I&apos;ll get back within 24 hours.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-2xl mx-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2 text-[var(--color-text-secondary)]">
                    <User className="w-3.5 h-3.5" /> Name
                  </label>
                  <input type="text" className="input-field" placeholder="John Doe" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2 text-[var(--color-text-secondary)]">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </label>
                  <input type="email" className="input-field" placeholder="john@example.com" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-2 text-[var(--color-text-secondary)]">
                  <MessageSquare className="w-3.5 h-3.5" /> Message
                </label>
                <textarea className="input-field" placeholder="Tell me about your project..." required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
              </div>
              <div className="magnetic-wrap" onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave}>
                <button ref={btnRef} type="submit" className="btn-primary w-full justify-center" data-hover style={{ transition: "transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.3s" }}>
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </div>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-12 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }} className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-500 to-purple-600">
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-[var(--color-text-secondary)]">Thanks for reaching out. I&apos;ll get back to you soon.</p>
              <button onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", message: "" }); }} className="btn-secondary mt-6" data-hover>Send another</button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
