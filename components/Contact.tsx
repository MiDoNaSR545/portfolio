"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

export default function Contact() {
  const [form, setForm] = useState({ email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.email || !form.message) return;
    setStatus("loading");

    try {
      const res = await fetch("https://formspree.io/f/xkgjpear", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: form.email, message: form.message }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    color: "var(--text-primary)",
    fontFamily: "var(--font-dm-sans)",
  };

  return (
    <section id="contact" className="py-28 relative">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, var(--accent-glow), transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 relative">
        <Reveal>
          <span className="section-label block mb-4">05 — Contact</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-lg text-4xl md:text-5xl mb-4">
            Let&apos;s{" "}
            <span style={{ color: "var(--accent)" }}>Connect</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="body-text mb-12 max-w-lg">
            Have a project idea, a role you think I&apos;d fit, or just want to say hi?
            Send a message and I&apos;ll get back to you soon.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Form */}
          <Reveal delay={0.2} className="md:col-span-3">
            <div className="glass-card rounded-2xl p-7 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs mb-2 font-medium"
                  style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}
                >
                  YOUR EMAIL
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 placeholder:opacity-40 focus:border-[var(--accent)]"
                  style={inputStyle}
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs mb-2 font-medium"
                  style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}
                >
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none placeholder:opacity-40 focus:border-[var(--accent)]"
                  style={inputStyle}
                />
              </div>

              <motion.button
                onClick={handleSubmit}
                disabled={status === "loading"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-60"
                style={{
                  background: "var(--accent)",
                  color: "#050507",
                  fontFamily: "var(--font-dm-sans)",
                  boxShadow: "0 0 20px var(--accent-glow)",
                }}
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.3"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                    </svg>
                    Sending...
                  </span>
                ) : "Send Message"}
              </motion.button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl"
                    style={{
                      background: "rgba(0,255,135,0.08)",
                      border: "1px solid rgba(0,255,135,0.25)",
                      color: "var(--accent)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Message sent! I&apos;ll be in touch soon.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm px-4 py-3 rounded-xl"
                    style={{
                      background: "rgba(255,80,80,0.08)",
                      border: "1px solid rgba(255,80,80,0.2)",
                      color: "#ff5050",
                    }}
                  >
                    Something went wrong. Try emailing directly.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Contact Info */}
          <Reveal delay={0.3} direction="right" className="md:col-span-2">
            <div className="space-y-4">
              <div className="glass-card rounded-2xl p-5">
                <p className="mono-text text-xs mb-2" style={{ opacity: 0.6 }}>EMAIL</p>
                <a
                  href="mailto:ahmednasr1973913@gmail.com"
                  className="text-sm font-medium break-all transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--text-primary)" }}
                >
                  ahmednasr1973913@gmail.com
                </a>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <p className="mono-text text-xs mb-2" style={{ opacity: 0.6 }}>GITHUB</p>
                <a
                  href="https://github.com/MiDoNaSR545"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--text-primary)" }}
                >
                  @MiDoNaSR545
                </a>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <p className="mono-text text-xs mb-3" style={{ opacity: 0.6 }}>AVAILABILITY</p>
                <div className="flex items-center gap-2">
                  <span className="glow-dot" />
                  <span className="text-sm" style={{ color: "var(--text-primary)" }}>
                    Open to opportunities
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
