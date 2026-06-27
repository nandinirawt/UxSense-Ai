import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Globe, Loader } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ScoreRing } from "@/components/shared/ScoreRing";
import { site } from "@/data/mockData";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Opening browser", target: "Launching headless Chromium" },
  { label: "Exploring website", target: "Crawling 14 pages" },
  { label: "Capturing screenshots", target: "Rendering /checkout" },
  { label: "Running WCAG validation", target: "axe-core · 61 rules" },
  { label: "AI UX analysis", target: "Simulating General User" },
  { label: "Generating recommendations", target: "Writing fixes" },
];

const STEP_MS = 1100;

export default function LoadingPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (active >= steps.length) {
      const t = setTimeout(() => navigate("/dashboard"), 650);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setActive((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [active, navigate]);

  const done = Math.min(active, steps.length);
  const progress = Math.round((done / steps.length) * 100);
  const remainingSec = Math.max(0, Math.ceil((steps.length - done) * (STEP_MS / 1000)));
  const current = steps[Math.min(active, steps.length - 1)];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="mb-6 flex flex-col items-center gap-3">
          <Logo size={32} />
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm shadow-xs">
            <span className="grid h-4 w-4 place-items-center rounded bg-primary/10 text-primary">
              <Globe className="h-3 w-3" />
            </span>
            <span className="font-medium text-foreground">{site.url}</span>
          </div>
        </div>

        <div className="grid w-full gap-4 lg:grid-cols-5">
          {/* Timeline card */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-3">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-[15px] font-semibold tracking-tight">Running audit</h2>
                <p className="text-sm text-muted-foreground">
                  {progress < 100 ? "This usually takes under two minutes." : "Finishing up…"}
                </p>
              </div>
              <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium tabular-nums text-muted-foreground">
                {done}/{steps.length}
              </span>
            </div>

            <ol className="relative">
              {steps.map((step, i) => {
                const isDone = i < active;
                const isActive = i === active;
                const isLast = i === steps.length - 1;
                return (
                  <li key={step.label} className="relative flex gap-3 pb-5 last:pb-0">
                    {/* connector */}
                    {!isLast && (
                      <span
                        className={cn(
                          "absolute left-[13px] top-7 h-[calc(100%-12px)] w-0.5 rounded-full transition-colors duration-500",
                          isDone ? "bg-primary" : "bg-border"
                        )}
                      />
                    )}
                    {/* node */}
                    <span
                      className={cn(
                        "relative z-10 mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300",
                        isDone && "border-primary bg-primary text-primary-foreground",
                        isActive && "border-primary bg-card text-primary",
                        !isDone && !isActive && "border-border bg-card text-muted-foreground"
                      )}
                    >
                      {isDone ? (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}>
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </motion.span>
                      ) : isActive ? (
                        <Loader className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      )}
                    </span>

                    <div className="pt-0.5">
                      <p
                        className={cn(
                          "text-sm font-medium transition-colors",
                          isDone || isActive ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {step.label}
                      </p>
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.p
                            key={step.target}
                            initial={{ opacity: 0, y: -2 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-xs text-muted-foreground"
                          >
                            {step.target}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Ring + preview */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex flex-col items-center rounded-xl border border-border bg-card p-6 shadow-sm">
              <ScoreRing value={progress} band="primary" label={`${progress}%`} sublabel="complete" size={140} />
              <div className="mt-4 flex w-full items-center justify-between rounded-md bg-secondary px-3 py-2 text-sm">
                <span className="text-muted-foreground">Estimated time</span>
                <span className="font-medium tabular-nums text-foreground">
                  {remainingSec > 0 ? `~${remainingSec}s` : "Done"}
                </span>
              </div>
            </div>

            {/* Faux browser screenshot capture */}
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
                <span className="ml-2 truncate rounded bg-card px-2 py-0.5 text-[11px] text-muted-foreground">
                  {site.domain}
                </span>
              </div>
              <div className="relative h-32 bg-secondary/40">
                <div className="absolute inset-0 animate-pulse space-y-2 p-3">
                  <div className="h-3 w-1/2 rounded bg-border" />
                  <div className="h-12 w-full rounded bg-border/70" />
                  <div className="flex gap-2">
                    <div className="h-6 w-1/3 rounded bg-border" />
                    <div className="h-6 w-1/3 rounded bg-border/70" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-3 rounded bg-foreground/80 px-1.5 py-0.5 text-[10px] font-medium text-background">
                  {current.target}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
