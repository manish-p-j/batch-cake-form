import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Cake,
  CalendarDays,
  CheckCircle2,
  DollarSign,
  ExternalLink,
  Image as ImageIcon,
  Send,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  BAKERY,
  BUDGET_LABELS,
  IMAGES,
  formatDate,
  getRequest,
} from "@/lib/mock-data";

export const Route = createFileRoute("/quote/$id")({
  head: () => ({
    meta: [
      { title: "Build a Quote — Batch" },
      { name: "description", content: "Respond to a custom order request with a quote and timeline." },
    ],
  }),
  component: QuoteBuilder,
});

function QuoteBuilder() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const request = getRequest(id);

  const [total, setTotal] = useState("");
  const [deposit, setDeposit] = useState("");
  const [pickupDate, setPickupDate] = useState(request.eventDate);
  const [timeline, setTimeline] = useState("");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);

  const totalNum = parseFloat(total) || 0;
  const suggestedDeposit = useMemo(
    () => (totalNum > 0 ? (totalNum * 0.5).toFixed(2) : ""),
    [totalNum],
  );

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!total || !pickupDate) {
      toast.error("Please add a total price and pickup date");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 700));
    setSending(false);
    toast.success(`Quote sent to ${request.customer}`, {
      description: `$${totalNum.toFixed(2)} total · $${(parseFloat(deposit) || totalNum * 0.5).toFixed(2)} deposit`,
    });
    setTimeout(() => navigate({ to: "/dashboard" }), 600);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-8 py-4">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="leading-tight">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Quote builder
              </p>
              <h1 className="text-base font-semibold text-foreground">
                Respond to {request.customer}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Cake className="h-4 w-4 text-primary" />
            {BAKERY.name}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-8 py-8 lg:grid-cols-[1fr_1.1fr]">
        {/* Left: Read-only summary */}
        <aside className="rounded-2xl border border-border bg-secondary/40 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-base font-semibold text-accent-foreground">
              {request.initials}
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                {request.customer}
              </p>
              <p className="text-xs text-muted-foreground">
                {request.occasion} · submitted 2 hours ago
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <SummaryRow label="Event date" icon={CalendarDays}>
              <span className="text-foreground">
                {formatDate(request.eventDate, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </SummaryRow>

            <SummaryRow label="Design inspiration" icon={ImageIcon}>
              {request.inspiration ? (
                <div className="flex items-center gap-3">
                  <img
                    src={request.inspiration}
                    alt="Customer inspiration"
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-16 w-16 rounded-xl object-cover ring-1 ring-border"
                  />
                  <a
                    href={request.inspiration}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    View full size
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">No image attached</span>
              )}
            </SummaryRow>

            <SummaryRow label="Dietary needs">
              {request.dietary.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {request.dietary.map((d) => (
                    <span
                      key={d}
                      className="inline-flex items-center rounded-full bg-background px-2.5 py-1 text-xs font-medium text-foreground ring-1 ring-border"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">None specified</span>
              )}
            </SummaryRow>

            <SummaryRow label="Budget preference" icon={Wallet}>
              <span className="text-base font-medium text-foreground">
                {BUDGET_LABELS[request.budget]}
              </span>
            </SummaryRow>

            <SummaryRow label="Brief description">
              <p className="text-sm leading-relaxed text-foreground">
                {request.description}
              </p>
            </SummaryRow>
          </div>

          <button
            type="button"
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View full request details
            <ExternalLink className="h-3 w-3" />
          </button>
        </aside>

        {/* Right: Quote form */}
        <form
          onSubmit={handleSend}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/[0.03]"
        >
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">
              Build your quote
            </h2>
            <p className="text-sm text-muted-foreground">
              {request.customer} will get an email and SMS with these details.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <Field label="Total price" hint={request.budget && `Customer budget: ${BUDGET_LABELS[request.budget]}`}>
              <div className="relative">
                <DollarSign className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                  className="h-12 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>
            </Field>

            <Field
              label="Deposit required"
              hint={suggestedDeposit && `Suggested 50%: $${suggestedDeposit}`}
            >
              <div className="relative">
                <DollarSign className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  placeholder={suggestedDeposit || "0.00"}
                  value={deposit}
                  onChange={(e) => setDeposit(e.target.value)}
                  className="h-12 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>
              {totalNum > 0 && !deposit && (
                <button
                  type="button"
                  onClick={() => setDeposit(suggestedDeposit)}
                  className="mt-2 text-xs font-medium text-primary hover:underline"
                >
                  Use suggested deposit
                </button>
              )}
            </Field>

            <Field label="Pickup / completion date">
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
              />
            </Field>

            <Field label="Timeline notes" hint="When you need design approval, drying time, etc.">
              <textarea
                rows={3}
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                placeholder="We need 5 days for drying time. Design approval required 10 days before pickup."
                className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15"
              />
            </Field>

            <Field label="Can / cannot do" hint="Anything important to clarify for the customer.">
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="✓ We can do gold leaf accents and fresh florals.&#10;✗ We don't work with fondant on cakes over 3 tiers."
                className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15"
              />
            </Field>
          </div>

          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
            <Link
              to="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:opacity-95 active:scale-[0.98] disabled:opacity-70"
            >
              {sending ? (
                <>
                  <CheckCircle2 className="h-4 w-4 animate-pulse" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Quote
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function SummaryRow({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string | false | null;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block")}>
      <span className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1.5 block text-xs text-muted-foreground">
          {hint}
        </span>
      )}
    </label>
  );
}
