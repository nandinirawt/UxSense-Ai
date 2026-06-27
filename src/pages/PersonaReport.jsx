import { CheckCircle2, AlertCircle, Quote } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { ScoreRing } from "@/components/shared/ScoreRing";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { personas } from "@/data/mockData";
import { scoreBand } from "@/lib/utils";

export default function PersonaReport() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Persona Report"
        description="The same audit, seen through five different users"
      />

      <Tabs defaultValue={personas[0].key}>
        <TabsList className="flex w-full flex-wrap">
          {personas.map((p) => (
            <TabsTrigger key={p.key} value={p.key}>
              {p.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {personas.map((p) => {
          const positives = p.observations.filter((o) => o.type === "positive");
          const issues = p.observations.filter((o) => o.type === "issue");
          return (
            <TabsContent key={p.key} value={p.key} className="mt-4">
              <div className="grid gap-4 lg:grid-cols-3">
                {/* Persona summary */}
                <Card className="flex flex-col items-center justify-center gap-4 p-6 text-center">
                  <ScoreRing value={p.score} band={scoreBand(p.score)} label={`${p.score}`} sublabel="UX score" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{p.label}</p>
                    <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                      <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {p.headline}
                    </p>
                  </div>
                </Card>

                {/* Observations */}
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
                  <Card className="p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <h3 className="text-sm font-semibold text-foreground">What works</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {positives.map((o, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                          {o.text}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-warning" />
                      <h3 className="text-sm font-semibold text-foreground">Friction points</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {issues.map((o, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
                          {o.text}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
