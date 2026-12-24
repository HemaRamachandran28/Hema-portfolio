"use client";

import {
  motion,
} from "framer-motion";
import {
  ArrowRight,
  Download,
  FolderKanban,
  Layers,
  FileText,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroStats, heroSparkline, heroBars } from "@/lib/data";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
} from "recharts";

const statIcons = [FolderKanban, Layers, FileText, Award];

export function Hero() {
  return (
    <section
      id="home"
      className="grid-backdrop relative overflow-hidden border-b border-border-soft pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface/60 px-3 py-1 font-mono text-xs text-text-secondary"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="status-dot absolute inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            System online · Chennai, IN
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
          >
            Hema Ramachandran
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-3 font-mono text-sm text-primary sm:text-base"
          >
            AI &amp; Data Science · Data Analytics · Intelligent Systems
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-6 max-w-xl font-display text-2xl font-medium leading-snug text-text-primary sm:text-3xl"
          >
            Turning Data Into Decisions.{" "}
            <span className="text-gradient">
              Building Intelligent Systems
            </span>{" "}
            With AI.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary"
          >
            Final-year year AI &amp; Data Science student with hands-on
            experience in Python, SQL, Power BI, Machine Learning, RAG
            pipelines, and full-stack AI applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {/* Explore My Work */}
            <a href="#projects">
              <Button variant="primary">
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download="Hema_Ramachandran_Resume.pdf"
            >
              <Button variant="secondary">
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Right: mock live dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="glass relative rounded-2xl border border-border-soft p-5 shadow-[0_20px_60px_-24px_rgba(79,140,255,0.35)] sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
            </div>

            <span className="font-mono text-[11px] tracking-wide text-text-secondary">
              analytics.dashboard
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {heroStats.map((stat, i) => {
              const Icon = statIcons[i];

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border-soft bg-card/70 p-3.5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <Icon className="h-3.5 w-3.5 text-accent" />
                  </div>

                  <div className="font-display text-xl font-semibold text-text-primary">
                    {stat.value}
                  </div>

                  <div className="mt-0.5 text-[11px] text-text-secondary">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border border-border-soft bg-card/70 p-3.5">
            <div className="mb-1 flex items-center justify-between text-[11px] text-text-secondary">
              <span>Projects Completed</span>
              <span className="text-success">+14.2%</span>
            </div>

            <div className="h-14">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={heroSparkline}>
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke="#4F8CFF"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-border-soft bg-card/70 p-3.5">
            <div className="mb-1 text-[11px] text-text-secondary">
              Stack Proficiency
            </div>

            <div className="h-16">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={heroBars}>
                  <Bar
                    dataKey="v"
                    fill="#8B5CF6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}