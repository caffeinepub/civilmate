import {
  BookOpen,
  Calculator,
  LayoutDashboard,
  Menu,
  Ruler,
  X,
} from "lucide-react";
import { useState } from "react";

export type Page = "dashboard" | "design" | "calculations" | "reference";

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  bookmarkCount: number;
}

const NAV_ITEMS: {
  id: Page;
  label: string;
  Icon: React.ElementType;
}[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "design", label: "Design", Icon: Ruler },
  { id: "calculations", label: "Calculations", Icon: Calculator },
  { id: "reference", label: "Reference", Icon: BookOpen },
];

export function Sidebar({
  currentPage,
  onNavigate,
  bookmarkCount,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg icon-tile flex items-center justify-center">
          <span className="text-teal font-bold text-sm">CM</span>
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm leading-none">
            CivilMate
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Engineering Toolkit
          </p>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        <p className="text-xs text-muted-foreground uppercase tracking-wider px-2 mb-3 font-medium">
          Navigation
        </p>
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = currentPage === id;
          return (
            <button
              key={id}
              type="button"
              data-ocid={`nav.${id}.link`}
              onClick={() => {
                onNavigate(id);
                setMobileOpen(false);
              }}
              className={[
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                isActive
                  ? "nav-active font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent",
              ].join(" ")}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer stats */}
      <div className="px-5 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <BookOpen className="h-3.5 w-3.5 text-teal" />
          <span>{bookmarkCount} saved tools</span>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-sidebar border-r border-sidebar-border h-screen sticky top-0 shrink-0">
        <NavContent />
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-sidebar border-b border-sidebar-border flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded icon-tile flex items-center justify-center">
            <span className="text-teal font-bold text-xs">CM</span>
          </div>
          <span className="font-semibold text-foreground text-sm">
            CivilMate
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="text-muted-foreground hover:text-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        // biome-ignore lint/a11y/useKeyWithClickEvents: overlay dismiss
        <div
          className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        >
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: stopPropagation only */}
          <aside
            className="absolute left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <NavContent />
          </aside>
        </div>
      )}
    </>
  );
}
