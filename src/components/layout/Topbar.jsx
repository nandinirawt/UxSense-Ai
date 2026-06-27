import { useNavigate } from "react-router-dom";
import { Menu, Download, Plus, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { site } from "@/data/mockData";

export function Topbar({ onMenu }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-md lg:px-6">
      <button
        onClick={onMenu}
        className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Audited site context */}
      <div className="flex min-w-0 items-center gap-3">
        <button className="flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 text-sm hover:bg-secondary">
          <span className="grid h-5 w-5 place-items-center rounded bg-primary/10 text-primary">
            <Globe className="h-3.5 w-3.5" />
          </span>
          <span className="truncate font-medium text-foreground">{site.domain}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
        <span className="hidden text-xs text-muted-foreground md:inline">
          Last scan <span className="text-foreground">{site.lastScan}</span>
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
        <Button size="sm" onClick={() => navigate("/")}>
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Audit</span>
        </Button>
        <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />
        <button
          className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground ring-2 ring-card"
          aria-label="Account"
        >
          AM
        </button>
      </div>
    </header>
  );
}
