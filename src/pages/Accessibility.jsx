import { motion } from "framer-motion";
import {
  Contrast, Keyboard, Eye, Code, Check, X, AlertTriangle,
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell,
} from "recharts";
import { PageHeader } from "@/components/shared/PageHeader";
import { ScoreRing } from "@/components/shared/ScoreRing";
import { SeverityBadge } from "@/components/shared/SeverityBadge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { scores, findings, issuesByCategory } from "@/data/mockData";

const subMetrics = [
  { label: "Contrast", value: 78, icon: Contrast, note: "1 critical, 1 minor" },
  { label: "Keyboard", value: 85, icon: Keyboard, note: "Skip link missing" },
  { label: "Screen Reader", value: 88, icon: Eye, note: "Cart total not announced" },
  { label: "Semantics", value: 94, icon: Code, note: "Headings well nested" },
];

// Representative axe-core style checks.
const checks = [
  { rule: "color-contrast", impact: "critical", status: "fail", desc: "Elements must meet minimum contrast ratio", nodes: 3 },
  { rule: "label", impact: "critical", status: "fail", desc: "Form elements must have labels", nodes: 5 },
  { rule: "target-size", impact: "serious", status: "fail", desc: "Touch targets must be large enough", nodes: 4 },
  { rule: "image-alt", impact: "serious", status: "fail", desc: "Images must have alternate text", nodes: 1 },
  { rule: "skip-link", impact: "moderate", status: "fail", desc: "Page must have a skip-to-content link", nodes: 1 },
  { rule: "document-title", impact: "serious", status: "pass", desc: "Documents must have a title", nodes: 0 },
  { rule: "html-has-lang", impact: "serious", status: "pass", desc: "html element must have a lang attribute", nodes: 0 },
  { rule: "landmark-roles", impact: "moderate", status: "pass", desc: "Page should contain landmark regions", nodes: 0 },
  { rule: "heading-order", impact: "moderate", status: "pass", desc: "Heading levels increase by one", nodes: 0 },
];

const barColor = (cat) =>
  cat === "Accessibility" ? "#2563EB" : "#CBD5E1";

export default function Accessibility() {
  const a11yFindings = findings.filter((f) => f.category === "Accessibility" || f.wcag);
  const failed = checks.filter((c) => c.status === "fail").length;
  const passed = checks.length - failed;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accessibility"
        description="axe-core analysis across crawled pages, mapped to WCAG 2.2"
      />

      {/* Score + submetrics */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex flex-col items-center justify-center gap-3 p-6">
          <ScoreRing value={scores.accessibility} band="primary" label={`${scores.accessibility}`} sublabel="of 100" />
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">Accessibility score</p>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">{passed} passed</span> ·{" "}
              <span className="text-destructive">{failed} failed</span> checks
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {subMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card className="h-full p-4">
                <div className="flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-secondary text-muted-foreground">
                    <m.icon className="h-4 w-4" />
                  </span>
                  <span className="text-2xl font-semibold tabular-nums text-foreground">{m.value}</span>
                </div>
                <p className="mt-3 text-sm font-medium text-foreground">{m.label}</p>
                <p className="text-xs text-muted-foreground">{m.note}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chart + findings */}
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader className="space-y-0">
            <CardTitle>Issues by category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={issuesByCategory} layout="vertical" margin={{ left: 8, right: 16, top: 4, bottom: 4 }}>
                  <CartesianGrid horizontal={false} stroke="#E5E7EB" />
                  <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#6B7280" }} />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={92}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "#6B7280" }}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(148,163,184,0.12)" }}
                    contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 12 }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={16}>
                    {issuesByCategory.map((d) => (
                      <Cell key={d.category} fill={barColor(d.category)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Accessibility findings</CardTitle>
            <Badge variant="destructive">{a11yFindings.length} open</Badge>
          </CardHeader>
          <CardContent className="space-y-2">
            {a11yFindings.map((f) => (
              <div
                key={f.id}
                className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 transition-colors hover:bg-secondary/40"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{f.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {f.page}
                    {f.wcag ? ` · WCAG ${f.wcag}` : ""}
                  </p>
                </div>
                <SeverityBadge severity={f.severity} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Checks list */}
      <Card>
        <CardHeader className="space-y-0">
          <CardTitle>Automated checks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-left text-xs font-medium text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Rule</th>
                  <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Description</th>
                  <th className="px-4 py-2.5 font-medium">Impact</th>
                  <th className="px-4 py-2.5 text-right font-medium">Result</th>
                </tr>
              </thead>
              <tbody>
                {checks.map((c) => (
                  <tr key={c.rule} className="border-b border-border last:border-0">
                    <td className="px-4 py-2.5">
                      <code className="font-mono text-xs text-foreground">{c.rule}</code>
                    </td>
                    <td className="hidden px-4 py-2.5 text-muted-foreground sm:table-cell">{c.desc}</td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs capitalize text-muted-foreground">{c.impact}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex justify-end">
                        {c.status === "pass" ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                            <Check className="h-3.5 w-3.5" /> Pass
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                            <X className="h-3.5 w-3.5" /> {c.nodes}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
