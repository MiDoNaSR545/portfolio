"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Automation Systems",
  "AI & Computer Vision",
  "Desktop Applications",
  "Android Development",
  "Web Tools",
];

const floatingChips = [
  { label: "Python", x: "8%",  y: "22%", delay: 0.6 },
  { label: "Flutter", x: "82%", y: "18%", delay: 0.9 },
  { label: "OpenCV", x: "78%", y: "72%", delay: 1.1 },
  { label: "Linux",  x: "10%", y: "70%", delay: 0.8 },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 52);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 28);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.11 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 26 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">

      {/* Ambient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, var(--accent-glow) 0%, transparent 68%)", filter: "blur(72px)" }}
      />

      {/* Floating tech chips — desktop only */}
      {floatingChips.map((chip) => (
        <motion.div
          key={chip.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: chip.delay, duration: 0.55, ease: "backOut" }}
          className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card"
          style={{ left: chip.x, top: chip.y, fontSize: "0.72rem", fontFamily: "var(--font-jetbrains)", color: "var(--accent)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
          {chip.label}
        </motion.div>
      ))}

      {/* Corner code tags */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        className="absolute top-24 left-8 mono-text opacity-25 hidden md:block select-none"
        style={{ fontSize: "0.72rem" }}
      >
        &lt;developer&gt;
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-24 right-8 mono-text opacity-25 hidden md:block select-none"
        style={{ fontSize: "0.72rem" }}
      >
        &lt;/developer&gt;
      </motion.div>

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative max-w-4xl mx-auto px-6 pt-20 text-center"
      >
        {/* Status */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-2.5 mb-9">
          <span className="glow-dot" />
          <span className="mono-text" style={{ color: "var(--accent)", fontSize: "0.75rem", letterSpacing: "0.14em" }}>
            OPEN TO OPPORTUNITIES
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={itemVariants} className="heading-xl mb-3" style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}>
          Mohamed{" "}
          <span
            style={{
              color: "var(--accent)",
              textShadow: "0 0 40px var(--accent-glow)",
            }}
          >
            Ahmed
          </span>
          <br />
          Nasr
        </motion.h1>

        {/* Subtitle */}
        <motion.div variants={itemVariants} className="mono-text mb-6" style={{ color: "var(--text-muted)", letterSpacing: "0.06em", fontSize: "0.8rem" }}>
          SOFTWARE DEVELOPER · AUTOMATION & SYSTEM APPLICATIONS
        </motion.div>

        {/* Typing role */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mb-7 h-8">
          <span style={{ color: "var(--text-secondary)", fontWeight: 400, fontSize: "1.05rem" }}>
            Building —
          </span>
          <span
            className="font-semibold"
            style={{ color: "var(--text-primary)", fontSize: "1.05rem", fontFamily: "var(--font-syne)", minWidth: "2ch" }}
          >
            {displayed}
          </span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.65, ease: "steps(1)" }}
            className="w-0.5 h-5 inline-block rounded-sm"
            style={{ background: "var(--accent)", flexShrink: 0 }}
          />
        </motion.div>

        {/* Intro */}
        <motion.p variants={itemVariants} className="body-text max-w-2xl mx-auto mb-10" style={{ fontSize: "1rem" }}>
          I build intelligent and practical software solutions across platforms — from
          AI-powered systems and desktop applications to automation tools that solve
          real operational problems.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3 mb-16">
          <a
            href="#projects"
            className="px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105"
            style={{
              background: "var(--accent)",
              color: "#060609",
              fontFamily: "var(--font-syne)",
              boxShadow: "0 0 28px var(--accent-glow), 0 2px 8px rgba(0,0,0,0.2)",
              letterSpacing: "0.01em",
            }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105"
            style={{
              background: "transparent",
              color: "var(--text-primary)",
              border: "1px solid var(--border)",
              fontFamily: "var(--font-syne)",
              letterSpacing: "0.01em",
            }}
          >
            Get In Touch
          </a>
          <a
            href="https://github.com/MiDoNaSR545"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 flex items-center gap-2"
            style={{
              background: "var(--bg-secondary)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border)",
              fontFamily: "var(--font-syne)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
            GitHub
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="mono-text" style={{ fontSize: "0.62rem", opacity: 0.4, letterSpacing: "0.16em" }}>SCROLL</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-px h-9"
            style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
