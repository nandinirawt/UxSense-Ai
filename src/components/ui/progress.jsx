import { cn } from "@/lib/utils";

const trackTones = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

/** Slim linear progress bar. `tone` accepts a semantic color key. */
export function Progress({ value = 0, tone = "primary", className }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}>
      <div
        className={cn("h-full rounded-full transition-[width] duration-700 ease-out", trackTones[tone])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
