"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const projects = [
  {
    number: "01",
    title: "AI Smart Attendance System",
    description:
      "AI-powered employee attendance and security system combining real-time face recognition with unauthorized personnel detection. Generates automated daily reports and integrates with access control hardware.",
    tags: ["Python", "Flutter", "Computer Vision", "OpenCV", "AI"],
    highlights: [
      "Real-time face detection & recognition",
      "Unauthorized access alerts",
      "Automated reporting dashboard",
      "Mobile companion app (Flutter)",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="8" r="4"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        <circle cx="19" cy="8" r="2"/>
        <path d="M22 13c-1-.5-2-.7-3-.7"/>
      </svg>
    ),
    accent: "var(--accent)",
  },
  {
    number: "02",
    title: "ATM Control Application",
    description:
      "Secure desktop application for banking operations teams to manage and configure ATM system parameters. Features real-time status monitoring, audit logging, and role-based access control.",
    tags: ["Python", "Desktop", "GUI", "Banking"],
    highlights: [
      "ATM parameter configuration",
      "Real-time status monitoring",
      "Audit trail & logging",
      "Role-based access control",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
        <path d="M7 15h.01M12 15h.01M17 15h.01"/>
      </svg>
    ),
    accent: "var(--accent)",
  },
  {
    number: "03",
    title: "CRM Auto Dial System",
    description:
      "Flutter mobile app that eliminates manual dialing for sales teams. Integrates with CRM data to create intelligent call queues, tracks call outcomes, and syncs results back automatically.",
    tags: ["Flutter", "Dart", "CRM", "Mobile", "Automation"],
    highlights: [
      "Automated CRM call queuing",
      "One-tap intelligent dialing",
      "Live call outcome tracking",
      "CRM data sync",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L9.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 23 17v-.08z"/>
      </svg>
    ),
    accent: "var(--accent)",
  },
  {
    number: "04",
    title: "Flight Booking & CO₂ Tracker",
    description:
      "Web application for searching and booking flight tickets that also calculates the carbon dioxide emissions of each flight. Helps eco-conscious travellers compare routes by environmental impact.",
    tags: ["HTML", "CSS", "JavaScript", "CO₂ Calculator"],
    highlights: [
      "Flight search & ticket booking",
      "Real-time CO₂ emission calculator",
      "Route comparison by carbon footprint",
      "Clean, responsive UI",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M22 2L11 13"/>
        <path d="M22 2L15 22l-4-9-9-4 22-7z"/>
      </svg>
    ),
    accent: "var(--accent)",
  },
  {
    number: "05",
    title: "Linux Process Sentinel",
    description:
      "System-level desktop utility for Linux that monitors running processes, detects anomalous CPU/memory spikes, and triggers configurable alerts or automated kill rules — keeping servers stable without manual babysitting.",
    tags: ["Python", "Linux", "Automation", "System"],
    highlights: [
      "Real-time process monitoring",
      "Anomaly detection with thresholds",
      "Auto-kill & restart rules",
      "Desktop + terminal modes",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
        <path d="M7 8h.01M7 11h.01M11 8l2 1.5L11 11"/>
      </svg>
    ),
    accent: "var(--accent)",
  },
  {
    number: "06",
    title: "Smart Inventory Manager",
    description:
      "Cross-platform desktop + mobile solution for warehouse and retail inventory management. Uses computer vision to scan barcodes/QR codes, tracks stock levels, and sends low-stock push notifications.",
    tags: ["Python", "Flutter", "Computer Vision", "SQLite"],
    highlights: [
      "Barcode & QR code scanning",
      "Real-time stock level tracking",
      "Low-stock push notifications",
      "Desktop + mobile sync",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    accent: "var(--accent)",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <span className="section-label block mb-4">03 — Projects</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-lg text-4xl md:text-5xl mb-4">
            Selected{" "}
            <span style={{ color: "var(--accent)" }}>Work</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="body-text mb-14 max-w-xl">
            Real-world systems built to solve operational challenges — spanning AI,
            automation, mobile, and the web.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <Reveal key={project.number} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-2xl p-6 flex flex-col h-full group cursor-default relative overflow-hidden"
              >
                {/* subtle top-left glow on hover */}
                <div
                  className="absolute -top-10 -left-10 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "var(--accent-glow)", filter: "blur(24px)" }}
                />

                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: "var(--accent-glow)",
                      border: "1px solid var(--accent)",
                      color: "var(--accent)",
                    }}
                  >
                    {project.icon}
                  </div>
                  <span className="mono-text text-xs font-medium" style={{ color: "var(--accent)" }}>
                    {project.number}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-display font-bold text-base mb-2.5 group-hover:text-[var(--accent)] transition-colors duration-200 leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "var(--text-secondary)" }}>
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{
                        background: "var(--accent-glow)",
                        color: "var(--accent)",
                        fontFamily: "var(--font-jetbrains)",
                        border: "1px solid rgba(0,255,135,0.15)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
