import { useState } from "react";
import { Save } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function Switch({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
        checked ? "bg-primary" : "bg-border"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-4" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

function Field({ label, hint, children }) {
  return (
    <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      <div className="sm:w-64">{children}</div>
    </div>
  );
}

const selectClass =
  "h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30";

export default function Settings() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [autoFix, setAutoFix] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Configure how UXSense AI runs and reports audits">
        <Button size="sm">
          <Save className="h-4 w-4" />
          Save changes
        </Button>
      </PageHeader>

      <div className="grid gap-6">
        {/* Workspace */}
        <Card>
          <CardHeader>
            <CardTitle>Workspace</CardTitle>
            <CardDescription>Basic details for your team workspace.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-0">
            <Field label="Workspace name">
              <Input defaultValue="Lumio Design" />
            </Field>
            <Field label="Default audit URL" hint="Pre-filled on the landing page">
              <Input defaultValue="https://www.lumio.store" />
            </Field>
            <Field label="Plan" hint="Pro · 50 audits / month">
              <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-sm font-medium text-primary">
                Pro workspace
              </span>
            </Field>
          </CardContent>
        </Card>

        {/* Scan defaults */}
        <Card>
          <CardHeader>
            <CardTitle>Scan defaults</CardTitle>
            <CardDescription>Applied to every new audit unless overridden.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-0">
            <Field label="Device" hint="Viewport used for rendering">
              <select className={selectClass} defaultValue="desktop">
                <option value="desktop">Desktop · 1440×900</option>
                <option value="tablet">Tablet · 768×1024</option>
                <option value="mobile">Mobile · 390×844</option>
              </select>
            </Field>
            <Field label="Default persona">
              <select className={selectClass} defaultValue="general">
                <option value="general">General User</option>
                <option value="first-time">First-Time Visitor</option>
                <option value="senior">Senior Citizen</option>
                <option value="low-vision">Low Vision</option>
                <option value="mobile">Mobile User</option>
              </select>
            </Field>
            <Field label="Crawl depth" hint="How many pages to explore">
              <select className={selectClass} defaultValue="14">
                <option value="5">Up to 5 pages</option>
                <option value="14">Up to 15 pages</option>
                <option value="30">Up to 30 pages</option>
              </select>
            </Field>
          </CardContent>
        </Card>

        {/* Accessibility standard */}
        <Card>
          <CardHeader>
            <CardTitle>Accessibility standard</CardTitle>
            <CardDescription>Choose the conformance target for WCAG checks.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-0">
            <Field label="WCAG version">
              <select className={selectClass} defaultValue="2.2">
                <option value="2.1">WCAG 2.1</option>
                <option value="2.2">WCAG 2.2</option>
              </select>
            </Field>
            <Field label="Conformance level">
              <select className={selectClass} defaultValue="AA">
                <option value="A">Level A</option>
                <option value="AA">Level AA</option>
                <option value="AAA">Level AAA</option>
              </select>
            </Field>
            <Field label="Auto-generate code fixes" hint="Draft fixes as soon as issues are found">
              <div className="flex sm:justify-end">
                <Switch checked={autoFix} onChange={setAutoFix} />
              </div>
            </Field>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>How we let you know when an audit finishes.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-0">
            <Field label="Email when an audit completes">
              <div className="flex sm:justify-end">
                <Switch checked={emailAlerts} onChange={setEmailAlerts} />
              </div>
            </Field>
            <Field label="Weekly summary digest">
              <div className="flex sm:justify-end">
                <Switch checked={weeklyDigest} onChange={setWeeklyDigest} />
              </div>
            </Field>
          </CardContent>
        </Card>

        <Separator />
        <div className="flex items-center justify-between rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <div>
            <p className="text-sm font-medium text-foreground">Delete workspace</p>
            <p className="text-xs text-muted-foreground">This permanently removes all audits and reports.</p>
          </div>
          <Button variant="destructive" size="sm">Delete</Button>
        </div>
      </div>
    </div>
  );
}
