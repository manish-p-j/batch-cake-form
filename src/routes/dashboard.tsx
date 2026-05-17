import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bell,
  Cake,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Inbox,
  Search,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  BAKERY,
  BUDGET_LABELS,
  REQUESTS,
  STATS,
  formatShortDate,
  type RequestStatus,
} from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Batch for Bakeries" },
      {
        name: "description",
        content: "Manage incoming custom order requests, quotes, and upcoming pickups.",
      },
    ],
  }),
  component: Dashboard,
});

const STATUS_STYLES: Record<RequestStatus, string> = {
  Pending: "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
  Quoted: "bg-sky-100 text-sky-800 ring-1 ring-sky-200",
  Approved: "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200",
  Disputed: "bg-rose-100 text-rose-800 ring-1 ring-rose-200",
};

function Dashboard() {
  const today = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    [],
  );
  const [expanded, setExpanded] = useState<string | null>(null);

  const stats = [
    {
      label: "Pending Review",
      value: STATS.pending,
      icon: Inbox,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Quotes Sent",
      value: STATS.quoted,
      icon: FileText,
      tone: "bg-sky-50 text-sky-700",
    },
    {
      label: "Awaiting Approval",
      value: STATS.awaiting,
      icon: Clock,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "This Week's Orders",
      value: STATS.weekOrders,
      icon: TrendingUp,
      tone: "bg-primary/10 text-primary",
    },
  ];

  const weekDays = useMemo(buildWeekDays, []);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Cake className="h-5 w-5" strokeWidth={2.25} />
            </div>
            <div className="leading-tight">
              <p className="text-lg font-semibold text-foreground">Batch</p>
              <p className="text-xs text-muted-foreground">{BAKERY.name}</p>
            </div>
          </div>

          <div className="hidden flex-1 max-w-md md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search requests, customers…"
                className="h-10 w-full rounded-xl border border-border bg-secondary/40 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/15"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground lg:inline">
              {today}
            </span>
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition hover:bg-secondary"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
              SB
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-8 py-8">
        {/* Greeting */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Good morning, Sweet Bloom 🌸
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              You have <span className="font-medium text-foreground">{STATS.pending} new requests</span> waiting for your review.
            </p>
          </div>
        </div>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon, tone }) => (
            <div
              key={label}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm shadow-foreground/[0.03] transition hover:shadow-md hover:shadow-foreground/[0.06]"
            >
              <div className="flex items-start justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", tone)}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                {value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </section>

        {/* Main grid */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
          {/* Left — Incoming requests */}
          <div className="rounded-2xl border border-border bg-card shadow-sm shadow-foreground/[0.03]">
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Incoming requests
                </h2>
                <p className="text-sm text-muted-foreground">
                  Newest first · click to review and send a quote
                </p>
              </div>
              <button className="text-sm font-medium text-primary hover:underline">
                View all
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-3 py-3 font-medium">Event</th>
                    <th className="px-3 py-3 font-medium">Budget</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {REQUESTS.map((r) => (
                    <tr
                      key={r.id}
                      className="border-b border-border last:border-0 transition hover:bg-secondary/30"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                            {r.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                              {r.customer}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {r.occasion}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        <span className="inline-flex items-center gap-1.5 text-foreground">
                          <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
                          {formatShortDate(r.eventDate)}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-muted-foreground">
                        {BUDGET_LABELS[r.budget]}
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                            STATUS_STYLES[r.status],
                          )}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to="/quote/$id"
                          params={{ id: r.id }}
                          className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-95"
                        >
                          Review
                          <ChevronRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right — Week calendar */}
          <div className="rounded-2xl border border-border bg-card shadow-sm shadow-foreground/[0.03]">
            <div className="border-b border-border px-6 py-5">
              <h2 className="text-lg font-semibold text-foreground">
                This week
              </h2>
              <p className="text-sm text-muted-foreground">
                Upcoming pickups & deliveries
              </p>
            </div>

            <div className="divide-y divide-border">
              {weekDays.map((day) => (
                <div key={day.label} className="px-6 py-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 flex-col items-center justify-center rounded-xl text-xs",
                          day.isToday
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground",
                        )}
                      >
                        <span className="text-[10px] uppercase tracking-wider opacity-80">
                          {day.short}
                        </span>
                        <span className="text-sm font-semibold leading-none">
                          {day.dayNum}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {day.label}
                          {day.isToday && (
                            <span className="ml-2 text-xs font-normal text-primary">
                              Today
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {day.orders.length === 0
                            ? "No orders"
                            : `${day.orders.length} order${day.orders.length > 1 ? "s" : ""}`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {day.orders.length > 0 && (
                    <div className="mt-3 space-y-2 pl-13">
                      {day.orders.map((o) => {
                        const isOpen = expanded === o.id;
                        return (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() =>
                              setExpanded(isOpen ? null : o.id)
                            }
                            className={cn(
                              "block w-full rounded-xl border border-border bg-background p-3 text-left transition hover:border-primary/40",
                              isOpen && "border-primary/50 ring-2 ring-primary/15",
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
                                  {o.initials}
                                </span>
                                <div>
                                  <p className="text-sm font-medium text-foreground leading-tight">
                                    {o.customer}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {o.occasion} · {o.pickupTime}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={cn(
                                  "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                                  STATUS_STYLES[o.status],
                                )}
                              >
                                {o.status}
                              </span>
                            </div>
                            {isOpen && (
                              <div className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
                                <p className="line-clamp-3">{o.description}</p>
                                <div className="mt-2 flex items-center gap-2 text-foreground">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                  Deposit received ·{" "}
                                  {BUDGET_LABELS[o.budget]}
                                </div>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function buildWeekDays() {
  const today = new Date();
  const days: {
    label: string;
    short: string;
    dayNum: number;
    isToday: boolean;
    orders: typeof REQUESTS;
  }[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const dayOrders = REQUESTS.filter((r) => r.eventDate === iso);
    days.push({
      label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-US", { weekday: "long" }),
      short: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: d.getDate(),
      isToday: i === 0,
      orders: dayOrders,
    });
  }
  return days;
}
