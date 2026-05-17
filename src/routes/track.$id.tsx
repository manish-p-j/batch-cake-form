import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ChefHat,
  Circle,
  Clock,
  FileSignature,
  MessageCircle,
  Package,
  Phone,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BAKERY, formatDate, getRequest } from "@/lib/mock-data";

export const Route = createFileRoute("/track/$id")({
  head: () => ({
    meta: [
      { title: "Track Your Order — Batch" },
      { name: "description", content: "See exactly where your custom bake is in our workflow." },
    ],
  }),
  component: TrackOrder,
});

const STEPS = [
  {
    key: "submitted",
    icon: FileSignature,
    title: "Request Submitted",
    done: true,
    date: "Mar 14 · 8:22 AM",
    note: undefined,
  },
  {
    key: "approved",
    icon: Sparkles,
    title: "Quote Approved",
    done: true,
    date: "Mar 15 · 11:40 AM",
    note: "Deposit of $342.50 received",
  },
  {
    key: "design",
    icon: CalendarCheck,
    title: "Design Finalized",
    done: true,
    date: "Mar 18 · 3:15 PM",
    note: "v2 approved — coral cascade",
  },
  {
    key: "baking",
    icon: ChefHat,
    title: "In the Oven",
    done: false,
    current: true,
    date: "In progress",
    note: "Your cake is being decorated now! 🌸",
  },
  {
    key: "ready",
    icon: Package,
    title: "Ready for Pickup",
    done: false,
    date: "Est. Apr 2 · 11:00 AM",
    note: undefined,
  },
] as const;

function TrackOrder() {
  const { id } = Route.useParams();
  const request = getRequest(id);

  return (
    <main className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-5 py-4">
          <Link
            to="/"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Your order with
            </p>
            <p className="text-base font-semibold text-foreground">
              {BAKERY.name}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-xl space-y-6 px-5 pt-6">
        {/* Hero */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-foreground/[0.03]">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
            <ChefHat className="h-3.5 w-3.5" />
            Currently baking
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            Almost there, {request.customer.split(" ")[0]}.
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            We'll text you the moment your order is ready for pickup.
          </p>
        </section>

        {/* Timeline */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-foreground/[0.03]">
          <h2 className="mb-6 text-base font-semibold text-foreground">
            Order progress
          </h2>
          <ol className="relative">
            {STEPS.map((step, i) => {
              const isLast = i === STEPS.length - 1;
              const Icon = step.icon;
              const current = "current" in step && step.current;
              return (
                <li key={step.key} className="relative flex gap-4 pb-7 last:pb-0">
                  {/* Connector line */}
                  {!isLast && (
                    <span
                      className={cn(
                        "absolute left-[19px] top-10 h-[calc(100%-1.75rem)] w-px",
                        step.done ? "bg-emerald-500/40" : "bg-border",
                      )}
                    />
                  )}

                  {/* Icon */}
                  <div className="relative">
                    {step.done ? (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow shadow-emerald-500/30">
                        <Check className="h-5 w-5" strokeWidth={2.75} />
                      </div>
                    ) : current ? (
                      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                        <Icon className="h-5 w-5" />
                        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-border bg-background text-muted-foreground">
                        <Circle className="h-3 w-3" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          step.done || current
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {step.title}
                      </p>
                      <p
                        className={cn(
                          "inline-flex items-center gap-1 text-xs",
                          current ? "text-primary font-medium" : "text-muted-foreground",
                        )}
                      >
                        {!step.done && !current && <Clock className="h-3 w-3" />}
                        {step.date}
                      </p>
                    </div>
                    {step.note && (
                      <p
                        className={cn(
                          "mt-1 text-sm leading-relaxed",
                          current
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {current && "✨ "}
                        {step.note}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Order details */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-foreground/[0.03]">
          <h2 className="text-base font-semibold text-foreground">
            Order details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Row label="Event date">
              {formatDate(request.eventDate, { weekday: "short", month: "long", day: "numeric" })}
            </Row>
            <Row label="Pickup time">{request.pickupTime ?? "11:00 AM"}</Row>
            <div className="border-t border-border pt-3" />
            <Row label="Deposit paid">
              <span className="text-foreground">$342.50</span>
            </Row>
            <Row label="Balance due at pickup">
              <span className="text-foreground">$342.50</span>
            </Row>
            <div className="flex items-baseline justify-between border-t border-border pt-3">
              <dt className="text-sm font-semibold text-foreground">Total</dt>
              <dd className="text-base font-semibold text-foreground">
                $685.00
              </dd>
            </div>
          </dl>
          <div className="mt-5 rounded-2xl bg-secondary/50 p-4">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Special instructions
            </p>
            <p className="mt-1 text-sm leading-relaxed text-foreground">
              {request.description}
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-foreground/[0.03]">
          <p className="text-sm text-muted-foreground">
            Questions about your order?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition hover:bg-secondary">
              <MessageCircle className="h-4 w-4" />
              Message
            </button>
            <a
              href={`tel:${BAKERY.phone}`}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            {BAKERY.phone}
          </p>
        </section>
      </div>
    </main>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-foreground">{children}</dd>
    </div>
  );
}
