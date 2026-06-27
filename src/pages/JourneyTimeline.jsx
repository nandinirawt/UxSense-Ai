import { motion } from "framer-motion";
import { Clock, AlertTriangle, ArrowDown, Gauge } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { journey, site } from "@/data/mockData";
import { cn } from "@/lib/utils";

const statusTone = {
  critical: { ring: "border-destructive", dot: "bg-destructive", label: "Needs attention", variant: "destructive" },
  warning: { ring: "border-warning", dot: "bg-warning", label: "Minor issues", variant: "warning" },
  ok: { ring: "border-success", dot: "bg-success", label: "Healthy", variant: "success" },
};

function Thumb({ label }) {
  return (
    <div className="hidden h-20 w-28 shrink-0 overflow-hidden rounded-md border border-border bg-card sm:block">
      <div className="flex h-3.5 items-center gap-1 border-b border-border bg-secondary/70 px-1.5">
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
      </div>
      <div className="space-y-1.5 p-2">
        <div className="h-1.5 w-2/3 rounded bg-border" />
        <div className="h-6 w-full rounded bg-border/60" />
        <div className="flex gap-1">
          <div className="h-2 w-1/2 rounded bg-border" />
          <div className="h-2 w-1/3 rounded bg-border/60" />
        </div>
      </div>
    </div>
  );
}

export default function JourneyTimeline() {
  const totalIssues = journey.reduce((sum, s) => sum + s.issues, 0);
  const totalTime = journey[journey.length - 1].time;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Journey Timeline"
        description={`How a ${site.persona} moves through ${site.domain}, step by step`}
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Steps simulated", value: journey.length, icon: ArrowDown },
          { label: "Time to checkout", value: totalTime, icon: Clock },
          { label: "Issues on path", value: totalIssues, icon: AlertTriangle },
        ].map((s) => (
          <Card key={s.label} className="flex items-center gap-3 p-4">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-secondary text-muted-foreground">
              <s.icon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xl font-semibold tabular-nums text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Timeline */}
      <ol className="relative space-y-4">
        {journey.map((step, i) => {
          const tone = statusTone[step.status] ?? statusTone.warning;
          const isLast = i === journey.length - 1;
          return (
            <motion.li
              key={step.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex gap-4"
            >
              {/* Rail */}
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 bg-card text-sm font-semibold tabular-nums",
                    tone.ring
                  )}
                >
                  {step.step}
                </span>
                {!isLast && <span className="my-1 w-0.5 flex-1 rounded-full bg-border" />}
              </div>

              {/* Content */}
              <Card className="mb-1 flex flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <Thumb label={step.label} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-semibold text-foreground">{step.label}</h3>
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                      {step.path}
                    </code>
                    <Badge variant={tone.variant} className="ml-auto">
                      <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                      {tone.label}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{step.note}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> Reached at {step.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Gauge className="h-3.5 w-3.5" /> Load {step.load}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {step.issues} issue{step.issues === 1 ? "" : "s"} found
                    </span>
                  </div>
                </div>
              </Card>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
