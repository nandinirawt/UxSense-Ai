import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, ArrowRight, Sparkles, ShieldCheck, Route, Wand2 } from "lucide-react";
import { LandingNav } from "@/components/landing/LandingNav";
import { PersonaSelector } from "@/components/landing/PersonaSelector";
import { ScreenshotUpload } from "@/components/landing/ScreenshotUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  { icon: Route, text: "Simulated user journeys" },
  { icon: ShieldCheck, text: "WCAG 2.2 AA validation" },
  { icon: Wand2, text: "AI-generated code fixes" },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [persona, setPersona] = useState("general");

  const startAudit = () => navigate("/loading");

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* Faint grid backdrop, masked to fade out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 70% 55% at 50% 0%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 55% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <LandingNav />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center px-4 pb-16 pt-12 sm:pt-16">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI Conversational UX Auditor
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-5 text-center text-3xl font-semibold tracking-tight text-foreground sm:text-[40px] sm:leading-[1.1]"
        >
          Audit your website&apos;s UX
          <br className="hidden sm:block" /> the way a real user would
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-4 max-w-xl text-center text-[15px] leading-relaxed text-muted-foreground"
        >
          Analyze websites, detect UX problems, validate WCAG compliance, simulate user
          journeys, and receive AI-powered recommendations you can ship.
        </motion.p>

        {/* Main input card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-8 w-full rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5"
        >
          {/* URL row */}
          <label htmlFor="audit-url" className="sr-only">
            Website URL
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Globe className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="audit-url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && startAudit()}
                placeholder="https://example.com"
                className="h-11 pl-9"
                inputMode="url"
              />
            </div>
            <Button size="lg" className="h-11 shrink-0" onClick={startAudit}>
              Start Audit
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* OR divider */}
          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <ScreenshotUpload />

          {/* Persona selection */}
          <div className="mt-5">
            <div className="mb-2.5 flex items-baseline justify-between">
              <p className="text-sm font-medium text-foreground">Choose an audience persona</p>
              <span className="text-xs text-muted-foreground">Pick one</span>
            </div>
            <PersonaSelector value={persona} onChange={setPersona} />
          </div>

          <Button size="lg" className="mt-5 h-11 w-full" onClick={startAudit}>
            <Sparkles className="h-4 w-4" />
            Start AI Audit
          </Button>
        </motion.div>

        {/* Quiet feature strip */}
        <motion.ul
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {features.map((f) => (
            <li key={f.text} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <f.icon className="h-3.5 w-3.5 text-muted-foreground" />
              {f.text}
            </li>
          ))}
        </motion.ul>
      </main>

      <footer className="border-t border-border/70 py-5">
        <p className="text-center text-xs text-muted-foreground">
          Powered by AI · UXSense AI
        </p>
      </footer>
    </div>
  );
}
