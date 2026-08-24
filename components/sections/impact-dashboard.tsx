"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  kpis,
  projectsOverTime,
  technologyUsage,
  skillDistribution,
} from "@/lib/data";

const tooltipStyle = {
  background: "#171F35",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  borderRadius: 8,
  fontSize: 12,
  color: "#F8FAFC",
};

function kpiParts(value: string) {
  const match = value.match(/^(\d+)(\+?)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: Number(match[1]), suffix: match[2] };
}

export function ImpactDashboard() {
  return (
    <section id="analytics" className="border-b border-border-soft bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="03 · Impact"
            title="Impact Dashboard"
            description="A live-style readout of project output, technology breadth, and skill mix."
          />
        </Reveal>

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((kpi, i) => {
            const { num, suffix } = kpiParts(kpi.value);
            return (
              <Reveal key={kpi.label} delay={i * 0.06}>
                <Card className="p-5 text-center sm:text-left">
                  <div className="font-display text-3xl font-semibold text-text-primary sm:text-4xl">
                    <CountUp value={num} suffix={suffix} />
                  </div>
                  <div className="mt-1 text-xs text-text-secondary sm:text-sm">
                    {kpi.label}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Reveal delay={0.1} className="lg:col-span-2">
            <Card className="h-full p-6">
              <h3 className="mb-4 font-display text-sm font-medium text-text-primary">
                Projects Completed Over Time
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projectsOverTime}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.12)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="period"
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      width={24}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line
                      type="monotone"
                      dataKey="projects"
                      stroke="#4F8CFF"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: "#4F8CFF" }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.16}>
            <Card className="h-full p-6">
              <h3 className="mb-4 font-display text-sm font-medium text-text-primary">
                Skill Distribution
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={skillDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={50}
                      outerRadius={78}
                      paddingAngle={3}
                    >
                      {skillDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconSize={8}
                      formatter={(value) => (
                        <span style={{ color: "#94A3B8", fontSize: 11 }}>{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-3">
            <Card className="p-6">
              <h3 className="mb-4 font-display text-sm font-medium text-text-primary">
                Technology Usage
              </h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={technologyUsage}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.12)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="tech"
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      width={28}
                    />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(148,163,184,0.06)" }} />
                    <Bar dataKey="usage" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
