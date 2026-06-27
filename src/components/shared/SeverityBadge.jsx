import { Badge } from "@/components/ui/badge";
import { severityMeta } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function SeverityBadge({ severity, className }) {
  const meta = severityMeta[severity] ?? severityMeta.suggestion;
  return (
    <Badge variant={meta.color} className={cn("capitalize", className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
      {meta.label}
    </Badge>
  );
}
