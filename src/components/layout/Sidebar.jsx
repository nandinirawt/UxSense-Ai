import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Route, Accessibility, ShieldCheck, Contrast,
  Users, Sparkles, MessageSquareText, Code2, Settings as SettingsIcon, X,
} from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

const groups = [
  {
    label: null,
    items: [{ to: "/dashboard", end: true, label: "Overview", icon: LayoutDashboard }],
  },
  {
    label: "Audit",
    items: [
      { to: "/dashboard/journey", label: "Journey Timeline", icon: Route },
      { to: "/dashboard/accessibility", label: "Accessibility", icon: Accessibility },
      { to: "/dashboard/wcag", label: "WCAG Mapping", icon: ShieldCheck },
      { to: "/dashboard/color-blindness", label: "Color Blindness", icon: Contrast },
      { to: "/dashboard/persona", label: "Persona Report", icon: Users },
    ],
  },
  {
    label: "AI Tools",
    items: [
      { to: "/dashboard/recommendations", label: "AI Recommendations", icon: Sparkles },
      { to: "/dashboard/chat", label: "AI Chat", icon: MessageSquareText },
      { to: "/dashboard/code", label: "Code Generator", icon: Code2 },
    ],
  },
];

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={cn(
              "absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary transition-opacity",
              isActive ? "opacity-100" : "opacity-0"
            )}
          />
          <Icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
          {item.label}
        </>
      )}
    </NavLink>
  );
}

export function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-foreground/30 backdrop-blur-[1px] transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <Logo />
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {groups.map((group, i) => (
            <div key={i} className="space-y-1">
              {group.label && (
                <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                  {group.label}
                </p>
              )}
              {group.items.map((item) => (
                <NavItem key={item.to} item={item} onNavigate={onClose} />
              ))}
            </div>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <NavItem
            item={{ to: "/dashboard/settings", label: "Settings", icon: SettingsIcon }}
            onNavigate={onClose}
          />
          <div className="mt-3 flex items-center gap-2.5 rounded-md bg-secondary px-2.5 py-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              AM
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">Asha Mehta</p>
              <p className="truncate text-xs text-muted-foreground">Pro workspace</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
