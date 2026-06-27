import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { colorVisionModes, samplePalette } from "@/data/mockData";

// CSS filter reference per mode (defined in the inline <svg> below).
const filterFor = {
  original: "none",
  protanopia: "url(#cvd-protanopia)",
  deuteranopia: "url(#cvd-deuteranopia)",
  tritanopia: "url(#cvd-tritanopia)",
};

// A compact, representative slice of the product UI to evaluate.
function SampleUI() {
  return (
    <div className="space-y-3 rounded-lg border border-border bg-card p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-foreground">Checkout</span>
        <span className="rounded bg-[#22C55E]/15 px-1.5 py-0.5 text-[10px] font-medium text-[#15803D]">
          Secure
        </span>
      </div>
      <div className="flex gap-1.5">
        {samplePalette.map((c) => (
          <span key={c.name} className="h-6 flex-1 rounded" style={{ background: c.hex }} />
        ))}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
          <span className="text-muted-foreground">Card declined</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
          <span className="text-muted-foreground">Address verified</span>
        </div>
      </div>
      <button className="w-full rounded-md bg-[#2563EB] py-1.5 text-[11px] font-semibold text-white">
        Pay ₹2,499
      </button>
    </div>
  );
}

export default function ColorBlindness() {
  return (
    <div className="space-y-6">
      {/* Inline SVG color-matrix filters (visually hidden) */}
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="cvd-protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="cvd-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="cvd-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      <PageHeader
        title="Color Blindness Simulator"
        description="Preview the interface through common color-vision deficiencies"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {colorVisionModes.map((mode) => (
          <Card key={mode.key} className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">{mode.label}</h3>
                <p className="text-[11px] text-muted-foreground">{mode.prevalence}</p>
              </div>
              {mode.key === "original" ? (
                <Badge variant="secondary">Baseline</Badge>
              ) : (
                <Badge variant="outline">Simulated</Badge>
              )}
            </div>
            <div className="bg-secondary/40 p-4">
              <div style={{ filter: filterFor[mode.key] }}>
                <SampleUI />
              </div>
            </div>
            <p className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              {mode.desc}
            </p>
          </Card>
        ))}
      </div>

      {/* Palette table */}
      <Card className="p-5">
        <h3 className="text-[15px] font-semibold text-foreground">Brand palette under simulation</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Status colors that rely on hue alone (red vs. green) are the most fragile. Pair color with
          icons or text so meaning survives every kind of vision.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {samplePalette.map((c) => (
            <div key={c.name} className="rounded-lg border border-border p-3">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-md border border-border" style={{ background: c.hex }} />
                <div>
                  <p className="text-sm font-medium text-foreground">{c.name}</p>
                  <p className="font-mono text-xs uppercase text-muted-foreground">{c.hex}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
