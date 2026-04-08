"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const skillGroups = [
  {
    label: "Languages",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    skills: [
      { name: "Python", level: 90 },
      { name: "C++", level: 72 },
      { name: "Dart (Flutter)", level: 78 },
    ],
  },
  {
    label: "Domains",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    skills: [
      { name: "Android Systems", level: 80 },
      { name: "Desktop Applications", level: 85 },
      { name: "Automation Systems", level: 92 },
      { name: "AI / Computer Vision", level: 82 },
    ],
  },
  {
    label: "Tools & Infra",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "GitHub Actions", level: 75 },
      { name: "Linux", level: 80 },
      { name: "Virtual Machines", level: 73 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium" style={{ color: "var(--text-primary)", fontFamily: "var(--font-dm-sans)" }}>
          {name}
        </span>
        <span className="mono-text text-xs" style={{ color: "var(--accent)" }}>
          {level}%
        </span>
      </div>
      <div
        className="w-full h-1.5 rounded-full overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, var(--accent) 0%, var(--accent-dim, #00cc6a) 100%)`,
            boxShadow: "0 0 8px var(--accent-glow)",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--accent-glow), transparent)",
          opacity: 0.05,
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <span className="section-label block mb-4">02 — Skills</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-lg text-4xl md:text-5xl mb-14">
            Technical{" "}
            <span style={{ color: "var(--accent)" }}>Arsenal</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.12}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card rounded-2xl p-6 h-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span style={{ color: "var(--accent)" }}>{group.icon}</span>
                  <span
                    className="font-display font-semibold text-sm uppercase tracking-wider"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {group.label}
                  </span>
                </div>
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={gi * 0.1 + si * 0.08 + 0.2}
                  />
                ))}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
