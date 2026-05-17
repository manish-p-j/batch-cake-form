import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronUp, Eye, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Customer Form" },
  { to: "/dashboard", label: "Bakery Dashboard" },
  { to: "/quote/$id", params: { id: "emma-carter" }, label: "Quote Builder" },
  { to: "/review-quote/$id", params: { id: "emma-carter" }, label: "Review Quote" },
  { to: "/design", label: "Design Approval" },
  { to: "/track/$id", params: { id: "emma-carter" }, label: "Track Order" },
] as const;

export function DemoNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="fixed bottom-4 right-4 z-50 print:hidden">
      {open ? (
        <div className="w-64 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/20">
          <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Demo screens
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close demo menu"
              className="rounded-md p-1 text-muted-foreground transition hover:bg-background hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <nav className="p-1.5">
            {LINKS.map((link) => {
              const base = (link.to as string).split("/$")[0];
              const isActive =
                base === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(base);
              return (
                <Link
                  key={link.label}
                  to={link.to as any}
                  params={(link as any).params}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-foreground hover:bg-secondary",
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background shadow-2xl shadow-foreground/30 transition hover:scale-105 active:scale-95"
        >
          <Eye className="h-4 w-4" />
          Demo screens
          <ChevronUp className="h-4 w-4 opacity-70" />
        </button>
      )}
    </div>
  );
}
