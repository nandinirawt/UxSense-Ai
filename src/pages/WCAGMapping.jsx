import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, MousePointerClick, BookOpen, Boxes, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { wcagCategories, scores } from "@/data/mockData";
import { cn, scoreBand } from "@/lib/utils";

const icons = {
  perceivable: Eye,
  operable: MousePointerClick,
  understandable: BookOpen,
  robust: Boxes,
};

export default function WCAGMapping() {
  const [open, setOpen] = useState("perceivable");

  return (
    <div className="space-y-6">
      <PageHeader
        title="WCAG Mapping"
        description="Conformance against the four POUR principles · WCAG 2.2 Level AA"
      >
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5">
          <span className="text-xs text-muted-foreground">Overall</span>
          <span className="text-sm font-semibold tabular-nums text-foreground">{scores.wcag}%</span>
          <Badge variant="success">AA</Badge>
        </div>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        {wcagCategories.map((cat, i) => {
          const Icon = icons[cat.key];
          const band = scoreBand(cat.score);
          const isOpen = open === cat.key;
          return (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <Card className={cn("overflow-hidden transition-colors", isOpen && "border-primary/40")}>
                <button
                  onClick={() => setOpen(isOpen ? null : cat.key)}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <span
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center rounded-lg",
                      band === "success" && "bg-success/10 text-success",
                      band === "primary" && "bg-primary/10 text-primary",
                      band === "warning" && "bg-warning/10 text-warning",
                      band === "destructive" && "bg-destructive/10 text-destructive"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[15px] font-semibold text-foreground">{cat.title}</h3>
                      <span className="text-lg font-semibold tabular-nums text-foreground">{cat.score}%</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{cat.summary}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <Progress value={cat.score} tone={band} className="flex-1" />
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                        {cat.passed}/{cat.total}
                      </span>
                    </div>
                  </div>

                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 border-t border-border bg-secondary/30 p-4">
                        <p className="px-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {cat.violations.length} violation{cat.violations.length === 1 ? "" : "s"}
                        </p>
                        {cat.violations.map((v) => (
                          <div key={v.criterion} className="rounded-lg border border-border bg-card p-3">
                            <div className="flex items-center gap-2">
                              <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs font-medium text-foreground">
                                {v.criterion}
                              </code>
                              <Badge variant={v.level === "AA" ? "warning" : "secondary"}>Level {v.level}</Badge>
                              <span className="ml-auto text-xs text-muted-foreground">{v.where}</span>
                            </div>
                            <p className="mt-1.5 text-sm font-medium text-foreground">{v.title}</p>
                            <p className="text-xs text-muted-foreground">{v.detail}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
