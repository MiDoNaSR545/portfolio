"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Reveal from "./Reveal";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
}

const langColors: Record<string, string> = {
  Python: "#3572A5",
  Dart: "#00B4AB",
  "C++": "#f34b7d",
  JavaScript: "#f1e05a",
  TypeScript: "#2b7489",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Kotlin: "#A97BFF",
};

// Filter out kernel/low-signal repos; prefer diverse, meaningful ones
function pickBestRepos(repos: Repo[]): Repo[] {
  const SKIP_KEYWORDS = [
    "sm6150", "kernel", "android_kernel", "msm", "sdm", "techpack",
    "clang", "toolchain", "vendor_", "device_", "platform_",
  ];

  const isSkippable = (r: Repo) =>
    SKIP_KEYWORDS.some(
      (kw) =>
        r.name.toLowerCase().includes(kw) ||
        (r.description ?? "").toLowerCase().includes(kw)
    );

  // Split into good and fallback buckets
  const good = repos.filter((r) => !isSkippable(r));
  const fallback = repos.filter((r) => isSkippable(r));

  // Score: stars × 3 + forks + has_description × 2 + has_language
  const score = (r: Repo) =>
    r.stargazers_count * 3 +
    r.forks_count +
    (r.description ? 2 : 0) +
    (r.language ? 1 : 0);

  const ranked = [...good].sort((a, b) => score(b) - score(a));

  // If we have enough good repos, pick top 6 randomly shuffled from top-10
  if (ranked.length >= 6) {
    const pool = ranked.slice(0, 10);
    // Fisher-Yates shuffle of pool then take 6
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 6);
  }

  // Pad with best fallback repos if needed
  const needed = 6 - ranked.length;
  const extra = [...fallback].sort((a, b) => score(b) - score(a)).slice(0, needed);
  return [...ranked, ...extra].slice(0, 6);
}

export default function GitHub() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios
      .get<Repo[]>("https://api.github.com/users/MiDoNaSR545/repos?per_page=100&sort=updated")
      .then((res) => {
        setRepos(pickBestRepos(res.data));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="github" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent, var(--bg-secondary), transparent)" }}
      />

      <div className="max-w-6xl mx-auto px-6 relative">
        <Reveal>
          <span className="section-label block mb-4">04 — GitHub</span>
        </Reveal>

        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <Reveal delay={0.1}>
            <h2 className="heading-lg text-4xl md:text-5xl">
              Open{" "}
              <span style={{ color: "var(--accent)" }}>Source</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href="https://github.com/MiDoNaSR545"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:gap-3"
              style={{ color: "var(--accent)" }}
            >
              View all repos
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          </Reveal>
        </div>

        {/* Loading skeletons */}
        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl h-36 animate-pulse"
                style={{ opacity: 0.4 + i * 0.05 }}
              />
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="glass-card rounded-2xl p-8 text-center">
            <p style={{ color: "var(--text-muted)" }}>
              Could not load repositories. Visit{" "}
              <a
                href="https://github.com/MiDoNaSR545"
                className="underline"
                style={{ color: "var(--accent)" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub profile
              </a>{" "}
              directly.
            </p>
          </div>
        )}

        {/* Repo grid */}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, i) => (
              <Reveal key={repo.id} delay={i * 0.07}>
                <motion.a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="glass-card rounded-2xl p-5 flex flex-col h-full group relative overflow-hidden"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, var(--accent-glow) 0%, transparent 60%)",
                    }}
                  />

                  {/* Name row */}
                  <div className="flex items-start justify-between mb-3 relative">
                    <div className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                      </svg>
                      <span
                        className="font-display font-semibold text-sm group-hover:text-[var(--accent)] transition-colors truncate max-w-[160px]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {repo.name}
                      </span>
                    </div>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </div>

                  {/* Description */}
                  <p
                    className="text-xs leading-relaxed mb-4 flex-1 line-clamp-2 relative"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {repo.description ?? "No description provided."}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center gap-4 relative">
                    {repo.language && (
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: langColors[repo.language] ?? "#aaa" }}
                        />
                        <span className="mono-text text-xs">{repo.language}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                      <span className="mono-text text-xs">{repo.stargazers_count}</span>
                    </div>
                    {repo.forks_count > 0 && (
                      <div className="flex items-center gap-1">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                          <circle cx="6" cy="18" r="3"/>
                          <circle cx="6" cy="6" r="3"/>
                          <circle cx="18" cy="6" r="3"/>
                          <path d="M6 9v6M18 9a9 9 0 0 1-9 9"/>
                        </svg>
                        <span className="mono-text text-xs">{repo.forks_count}</span>
                      </div>
                    )}
                  </div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
