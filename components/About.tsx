"use client";

import Reveal from "./Reveal";

const stats = [
  { value: "3+", label: "Years Building" },
  { value: "3", label: "Major Projects" },
  { value: "4", label: "Tech Domains" },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <Reveal>
              <span className="section-label block mb-4">01 — About</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="heading-lg text-4xl md:text-5xl mb-6">
                Developer &amp;{" "}
                <span style={{ color: "var(--accent)" }}>Problem Solver</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="body-text mb-4">
                I am a software developer focused on building automation-driven and
                system-level applications across multiple platforms. My work spans
                AI-powered solutions, desktop tools, and mobile applications, with a
                strong emphasis on solving real-world operational problems.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="body-text mb-8">
                I have experience working with Python, C++, and Flutter, and I enjoy
                developing systems that combine intelligent logic with practical
                usability.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <a
                href="mailto:ahmednasr1973913@gmail.com"
                className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:gap-3"
                style={{
                  color: "var(--accent)",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                <span>Get in touch</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </Reveal>
          </div>

          {/* Right: stats + card */}
          <div className="space-y-4">
            {/* Stats row */}
            <Reveal delay={0.2} direction="right">
              <div
                className="glass-card rounded-2xl p-6 grid grid-cols-3 gap-4"
              >
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div
                      className="font-display text-3xl font-bold mb-1"
                      style={{ color: "var(--accent)" }}
                    >
                      {s.value}
                    </div>
                    <div className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Discipline card */}
            <Reveal delay={0.35} direction="right">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "var(--accent-glow)", border: "1px solid var(--accent)" }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                      <path d="M2 17l10 5 10-5"/>
                      <path d="M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm mb-1.5" style={{ color: "var(--text-primary)" }}>
                      Core Focus
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      Automation · AI Systems · Cross-Platform Development
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Location card */}
            <Reveal delay={0.45} direction="right">
              <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--accent-glow)", border: "1px solid var(--accent)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                    <circle cx="12" cy="9" r="2.5"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>BASED IN</p>
                  <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>Egypt</p>
                </div>
                <div className="ml-auto mono-text text-xs opacity-50">UTC+2</div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
