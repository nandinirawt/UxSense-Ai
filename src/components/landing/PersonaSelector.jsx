import { User, Compass, Glasses, Eye, Smartphone, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const personaOptions = [
  { key: "general", label: "General User", desc: "Typical, confident visitor", icon: User },
  { key: "first-time", label: "First-Time Visitor", desc: "No prior context", icon: Compass },
  { key: "senior", label: "Senior Citizen", desc: "Prefers larger, clearer UI", icon: Glasses },
  { key: "low-vision", label: "Low Vision", desc: "Relies on contrast & AT", icon: Eye },
  { key: "mobile", label: "Mobile User", desc: "Thumb-driven, on the go", icon: Smartphone },
];

export function PersonaSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
      {personaOptions.map((p) => {
        const Icon = p.icon;
        const selected = value === p.key;
        return (
          <button
            key={p.key}
            type="button"
            onClick={() => onChange(p.key)}
            aria-pressed={selected}
            className={cn(
              "relative flex flex-col items-start gap-2 rounded-lg border p-3 text-left transition-all",
              selected
                ? "border-primary bg-accent ring-1 ring-primary"
                : "border-border bg-card hover:border-border hover:bg-secondary"
            )}
          >
            {selected && (
              <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-2.5 w-2.5" />
              </span>
            )}
            <span
              className={cn(
                "grid h-8 w-8 place-items-center rounded-md",
                selected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-sm font-medium text-foreground">{p.label}</span>
            <span className="text-xs leading-snug text-muted-foreground">{p.desc}</span>
          </button>
        );
      })}
    </div>
  );
}
