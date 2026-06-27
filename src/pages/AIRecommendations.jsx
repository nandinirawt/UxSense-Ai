import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, TrendingUp, Info, Wrench } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SeverityBadge } from "@/components/shared/SeverityBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { recommendations } from "@/data/mockData";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All" },
  { key: "critical", label: "Critical" },
  { key: "warning", label: "Warnings" },
];

export default function AIRecommendations() {
  const [filter, setFilter] = useState("all");
  const list = recommendations.filter((r) => filter === "all" || r.severity === filter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Recommendations"
        description="Prioritised, explainable fixes generated from this audit"
      >
        <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-secondary p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                filter === f.key ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
          >
            <Card className="flex h-full flex-col">
              <CardContent className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <SeverityBadge severity={rec.severity} />
                    <Badge variant="secondary">{rec.category}</Badge>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-success">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {rec.improvement}
                  </span>
                </div>

                <h3 className="text-base font-semibold leading-snug text-foreground">{rec.issue}</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">Why it matters</p>
                      <p className="mt-0.5 text-muted-foreground">{rec.why}</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Suggested fix</p>
                      <p className="mt-0.5 text-muted-foreground">{rec.fix}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex items-center gap-2 pt-2">
                  {rec.codeFixId ? (
                    <Link
                      to="/dashboard/code"
                      className={cn(buttonVariants({ size: "sm" }), "flex-1")}
                    >
                      <Sparkles className="h-4 w-4" />
                      Generate Fix
                    </Link>
                  ) : (
                    <Button size="sm" variant="secondary" className="flex-1" disabled>
                      Manual fix recommended
                    </Button>
                  )}
                  <Link
                    to="/dashboard/chat"
                    className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
                  >
                    Ask AI
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
