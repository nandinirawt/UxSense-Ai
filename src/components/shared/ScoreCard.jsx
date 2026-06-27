import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn, scoreBand } from "@/lib/utils";

/**
 * Metric card for the Overview grid.
 * Shows a label, a large value, a delta chip and a thin progress band.
 */
export function ScoreCard({ label, value, suffix = "", delta, trend = "up", hint, icon: Icon }) {
  const band = scoreBand(typeof value === "number" ? value : 100);
  const up = trend === "up";
  const isPercent = suffix === "%";
  const barValue = isPercent ? value : value; // both 0-100 here

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {Icon && <Icon className="h-4 w-4" />}
          <span>{label}</span>
        </div>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums",
              up ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            )}
          >
            {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tabular-nums tracking-tight">{value}</span>
        {suffix && <span className="text-base font-medium text-muted-foreground">{suffix}</span>}
      </div>

      <Progress value={barValue} tone={band} className="mt-4" />
      {hint && <p className="mt-2 text-xs text-muted-foreground">{hint}</p>}
    </Card>
  );
}
