import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Download, Globe, ArrowRight, Sparkles, Code2, Contrast, ShieldCheck,
  Wand2, ChevronRight,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";
import { PageHeader } from "@/components/shared/PageHeader";
import { ScoreCard } from "@/components/shared/ScoreCard";
import { SeverityBadge } from "@/components/shared/SeverityBadge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  site, scoreCards, findings, recommendations, issueCounts,
  scoreHistory, severityDistribution,
} from "@/data/mockData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const quickActions = [
  { to: "/dashboard/code", label: "Code Generator", desc: "Ship AI-written fixes", icon: Code2 },
  { to: "/dashboard/color-blindness", label: "Color Blindness", desc: "Simulate color vision", icon: Contrast },
  { to: "/dashboard/wcag", label: "WCAG Mapping", desc: "POUR compliance", icon: ShieldCheck },
  { to: "/dashboard/recommendations", label: "One-Click Fix", desc: "Apply top suggestions", icon: Wand2 },
];

function FindingsTable() {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-secondary/50 text-left text-xs font-medium text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Issue</th>
            <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Severity</th>
            <th className="hidden px-4 py-2.5 font-medium md:table-cell">Category</th>
            <th className="hidden px-4 py-2.5 font-medium lg:table-cell">Status</th>
            <th className="px-4 py-2.5 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {findings.slice(0, 6).map((f) => (
            <tr key={f.id} className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40">
              <td className="px-4 py-3">
                <p className="font-medium text-foreground">{f.title}</p>
                <p className="text-xs text-muted-foreground">
                  {f.id} · {f.page}
                  {f.wcag ? ` · WCAG ${f.wcag}` : ""}
                </p>
                <div className="mt-1.5 sm:hidden">
                  <SeverityBadge severity={f.severity} />
                </div>
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                <SeverityBadge severity={f.severity} />
              </td>
              <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">{f.category}</td>
              <td className="hidden px-4 py-3 lg:table-cell">
                <Badge variant="secondary">{f.status}</Badge>
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  to="/dashboard/recommendations"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  View
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Overview() {
  const topRec = recommendations[0];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <PageHeader title="Overview" description={`Audit summary for ${site.domain}`}>
          <Button variant="secondary" size="sm">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </PageHeader>
      </motion.div>

      {/* Site preview band */}
      <motion.div variants={item}>
        <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="hidden h-14 w-20 shrink-0 overflow-hidden rounded-md border border-border sm:block">
              <div className="flex h-3 items-center gap-1 bg-secondary/70 px-1.5">
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
              </div>
              <div className="space-y-1 p-1.5">
                <div className="h-1.5 w-3/4 rounded bg-border" />
                <div className="h-4 w-full rounded bg-border/70" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded bg-primary/10 text-primary">
                  <Globe className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-base font-semibold text-foreground">{site.name}</h2>
                <Badge variant="success">Scan complete</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {site.domain} · {site.pagesCrawled} pages · persona {site.persona}
              </p>
              <p className="text-xs text-muted-foreground">Last scan {site.lastScan} · {site.scanDuration}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[
              { label: "Critical", value: issueCounts.critical, tone: "text-destructive" },
              { label: "Warnings", value: issueCounts.warnings, tone: "text-warning" },
              { label: "Suggestions", value: issueCounts.suggestions, tone: "text-primary" },
            ].map((s) => (
              <div key={s.label} className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-center">
                <p className={`text-lg font-semibold tabular-nums ${s.tone}`}>{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Score cards */}
      <motion.div variants={item} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scoreCards.map((c) => (
          <ScoreCard
            key={c.key}
            label={c.label}
            value={c.value}
            suffix={c.suffix}
            delta={c.delta}
            trend={c.trend}
            hint={c.hint}
          />
        ))}
      </motion.div>

      {/* Findings + AI recommendation */}
      <motion.div variants={item} className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent Findings</CardTitle>
            <Link to="/dashboard/recommendations" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <FindingsTable />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-b from-accent/60 to-card">
          <CardHeader className="space-y-0">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <CardTitle>Top AI Recommendation</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <SeverityBadge severity={topRec.severity} />
              <Badge variant="secondary">{topRec.category}</Badge>
            </div>
            <p className="text-sm font-medium text-foreground">{topRec.issue}</p>
            <p className="text-sm text-muted-foreground">{topRec.fix}</p>
            <div className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-2">
              <span className="text-xs text-muted-foreground">Expected gain</span>
              <span className="text-sm font-semibold text-success">{topRec.improvement}</span>
            </div>
            <Link to="/dashboard/code" className={cn(buttonVariants({ size: "sm" }), "w-full")}>
              Generate Fix
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <motion.div variants={item} className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="space-y-0">
            <CardTitle>UX Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={scoreHistory} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                  <XAxis dataKey="scan" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#6B7280" }} />
                  <YAxis domain={[60, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#6B7280" }} />
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 12, boxShadow: "0 1px 3px rgba(16,24,40,0.08)" }}
                    labelStyle={{ color: "#6B7280" }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2.5} fill="url(#scoreFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="space-y-0">
            <CardTitle>Issues by Severity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="h-36 w-36 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={severityDistribution}
                      dataKey="value"
                      innerRadius={42}
                      outerRadius={64}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {severityDistribution.map((d) => (
                        <Cell key={d.name} fill={d.tone} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2">
                {severityDistribution.map((d) => (
                  <li key={d.name} className="flex items-center gap-2 text-sm">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.tone }} />
                    <span className="text-muted-foreground">{d.name}</span>
                    <span className="ml-auto font-medium tabular-nums text-foreground">{d.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick actions */}
      <motion.div variants={item} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {quickActions.map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className="group flex items-center gap-3 rounded-lg border border-border bg-card p-4 shadow-card transition-colors hover:border-primary/40 hover:bg-accent/40"
          >
            <span className="grid h-9 w-9 place-items-center rounded-md bg-secondary text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <a.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{a.label}</p>
              <p className="truncate text-xs text-muted-foreground">{a.desc}</p>
            </div>
          </Link>
        ))}
      </motion.div>
    </motion.div>
  );
}
