import { cn } from "@/lib/utils";

/** UXSense AI wordmark + mark. */
export function Logo({ className, showWord = true, size = 28 }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="grid place-items-center rounded-[7px] bg-primary text-primary-foreground"
        style={{ width: size, height: size }}
      >
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M9 20.5V11.5a2 2 0 0 1 2-2h3.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="18" r="4.2" stroke="currentColor" strokeWidth="2.6" />
          <path d="M23 21l3 3" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </span>
      {showWord && (
        <span className="text-[15px] font-semibold tracking-tight text-foreground">
          UXSense<span className="text-primary"> AI</span>
        </span>
      )}
    </span>
  );
}
