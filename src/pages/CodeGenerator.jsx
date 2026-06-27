import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check, Copy, Code2, Loader, Wand2 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SeverityBadge } from "@/components/shared/SeverityBadge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { codeFixes } from "@/data/mockData";
import { cn } from "@/lib/utils";

const tabOrder = ["html", "css", "react", "tailwind"];
const tabLabel = { html: "HTML", css: "CSS", react: "React", tailwind: "Tailwind" };

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="relative">
      <button
        onClick={copy}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1 text-xs font-medium text-muted-foreground shadow-xs transition-colors hover:text-foreground"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="max-h-[420px] overflow-auto rounded-lg border border-border bg-[#0B1220] p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-[#E2E8F0] whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

export default function CodeGenerator() {
  const entries = Object.entries(codeFixes); // [id, fix]
  const [activeId, setActiveId] = useState(null);
  const [generating, setGenerating] = useState(false);

  const select = (id) => {
    if (id === activeId) return;
    setGenerating(true);
    setActiveId(id);
    setTimeout(() => setGenerating(false), 600);
  };

  const active = activeId ? codeFixes[activeId] : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Code Generator"
        description="Turn a finding into copy-paste-ready code in four flavours"
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Issue list */}
        <div className="space-y-3 lg:col-span-2">
          {entries.map(([id, fix]) => {
            const selected = id === activeId;
            return (
              <Card
                key={id}
                className={cn(
                  "p-4 transition-colors",
                  selected ? "border-primary ring-1 ring-primary" : "hover:border-primary/40"
                )}
              >
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={fix.severity} />
                </div>
                <h3 className="mt-2 text-sm font-semibold text-foreground">{fix.issue}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{fix.description}</p>
                <Button
                  size="sm"
                  variant={selected ? "secondary" : "default"}
                  className="mt-3 w-full"
                  onClick={() => select(id)}
                >
                  {selected ? (
                    <>
                      <Check className="h-4 w-4" /> Generated
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" /> Generate Fix
                    </>
                  )}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Code panel */}
        <div className="lg:col-span-3">
          <Card className="min-h-[420px] p-0">
            <AnimatePresence mode="wait">
              {!active ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center px-6 text-center"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-muted-foreground">
                    <Code2 className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-sm font-medium text-foreground">No fix generated yet</p>
                  <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                    Pick an issue on the left and click <span className="font-medium">Generate Fix</span> to see
                    HTML, CSS, React, and Tailwind code.
                  </p>
                </motion.div>
              ) : generating ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center gap-3 text-muted-foreground"
                >
                  <Wand2 className="h-6 w-6 animate-pulse text-primary" />
                  <div className="flex items-center gap-2 text-sm">
                    <Loader className="h-4 w-4 animate-spin" /> Generating fix…
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-5"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <SeverityBadge severity={active.severity} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-foreground">{active.issue}</h3>
                  <p className="mt-1 mb-4 text-sm text-muted-foreground">{active.description}</p>

                  <Tabs defaultValue="react">
                    <TabsList className="mb-3">
                      {tabOrder.map((t) => (
                        <TabsTrigger key={t} value={t}>
                          {tabLabel[t]}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {tabOrder.map((t) => (
                      <TabsContent key={t} value={t}>
                        <CodeBlock code={active.tabs[t]} />
                      </TabsContent>
                    ))}
                  </Tabs>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </div>
  );
}
