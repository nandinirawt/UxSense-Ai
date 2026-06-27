import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes without conflicts. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/** Map a severity string to its semantic token + label. */
export const severityMeta = {
  critical: { label: "Critical", color: "destructive", dot: "bg-destructive" },
  warning: { label: "Warning", color: "warning", dot: "bg-warning" },
  suggestion: { label: "Suggestion", color: "primary", dot: "bg-primary" },
  passed: { label: "Passed", color: "success", dot: "bg-success" },
};

/** Pick a status color band from a 0-100 score. */
export function scoreBand(score) {
  if (score >= 90) return "success";
  if (score >= 75) return "primary";
  if (score >= 50) return "warning";
  return "destructive";
}
