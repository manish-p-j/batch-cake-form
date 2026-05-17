import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { BAKERY, IMAGES, formatDate, getRequest } from "@/lib/mock-data";

export const Route = createFileRoute("/review-quote/$id")({
  head: () => ({
    meta: [
      { title: "Review Your Quote — Batch" },
      { name: "description", content: "Review and approve your custom bakery quote, then pay your deposit securely." },
    ],
  }),
  component: ReviewQuote,
});

const TOTAL = 685;
const DEPOSIT = 342.5;
const REMAINING = TOTAL - DEPOSIT;

function ReviewQuote() {
  const { id } = Route.useParams();
  const request = getRequest(id);
  const [stage, setStage] = useState<"review" | "pay" | "done">("review");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [paying, setPaying] = useState(false);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!card || !exp || !cvc) {
      toast.error("Please complete all card fields");
      return;
    }
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1200));
    setPaying(false);
    setStage("done");
    toast.success("Deposit paid", {
      description: `$${DEPOSIT.toFixed(2)} held by ${BAKERY.name}`,
    });
  };

  if (stage === "done") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6 pb-24">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="h-10 w-10" strokeWidth={2.5} />
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground">
            You're booked!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Deposit of <span className="font-medium text-foreground">${DEPOSIT.toFixed(2)}</span>{" "}
            received. We'll be in touch about your design.
          </p>
          <Link
            to="/track/$id"
            params={{ id }}
            className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition active:scale-[0.99]"
          >
            Track your order
          </Link>
        </div>
      </main>
    );
  }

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
              Your quote from
            </p>
            <p className="text-base font-semibold text-foreground">
              {BAKERY.name}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-xl flex-col gap-5 px-5 pt-6">
        {/* Order summary */}
        <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-foreground/[0.03]">
          <div className="border-b border-border bg-primary/5 px-6 py-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Custom quote
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm text-foreground">
              <CalendarCheck className="h-4 w-4 text-muted-foreground" />
              Event date:{" "}
              <span className="font-medium">
                {formatDate(request.eventDate, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="space-y-4 px-6 py-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Total price
              </p>
              <p className="mt-1 text-4xl font-semibold tracking-tight text-foreground">
                ${TOTAL.toFixed(2)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-secondary/50 p-4">
              <div>
                <p className="text-xs text-muted-foreground">Deposit due now</p>
                <p className="mt-0.5 text-xl font-semibold text-primary">
                  ${DEPOSIT.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Balance at pickup</p>
                <p className="mt-0.5 text-xl font-semibold text-foreground">
                  ${REMAINING.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Design details */}
        <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-foreground/[0.03]">
          <img
            src={IMAGES.cakeV1}
            alt="Bakery design concept"
            width={1024}
            height={1024}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="space-y-4 px-6 py-5">
            <h2 className="text-base font-semibold text-foreground">
              Design concept
            </h2>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Timeline
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                We'll send a final design mockup 10 days before pickup. Allow 5
                days for sugar floral drying time.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                What we can &amp; can't do
              </p>
              <ul className="mt-1 space-y-1 text-sm text-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  Hand-piped sugar florals in your palette
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  Gluten-free vanilla bean sponge
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                  Fresh florals are out of season — we'll use sugar instead
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Approval */}
        {stage === "review" ? (
          <section className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-foreground/[0.03]">
            <h2 className="text-lg font-semibold text-foreground">
              Does this quote match your vision?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Approve to pay your deposit and lock in the date.
            </p>
            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={() => setStage("pay")}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition active:scale-[0.99]"
              >
                <CheckCircle2 className="h-5 w-5" />
                Approve &amp; Pay Deposit
              </button>
              <button
                type="button"
                onClick={() => toast("Sent to bakery", { description: "Request for changes noted." })}
                className="flex h-14 w-full items-center justify-center rounded-2xl border border-border bg-background text-base font-semibold text-foreground transition active:scale-[0.99] hover:bg-secondary"
              >
                Request changes
              </button>
            </div>
          </section>
        ) : (
          <form
            onSubmit={handlePay}
            className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-foreground/[0.03]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Payment details
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-100">
                <Lock className="h-3 w-3" /> Encrypted
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-foreground">
                  Card number
                </span>
                <div className="relative">
                  <CreditCard className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="1234 1234 1234 1234"
                    value={card}
                    onChange={(e) => setCard(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-foreground">
                    Expiry
                  </span>
                  <input
                    type="text"
                    placeholder="MM / YY"
                    value={exp}
                    onChange={(e) => setExp(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-foreground">
                    CVC
                  </span>
                  <input
                    type="text"
                    placeholder="123"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={paying}
              className={cn(
                "mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition active:scale-[0.99]",
                paying && "opacity-75",
              )}
            >
              {paying ? (
                <>Processing…</>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Pay ${DEPOSIT.toFixed(2)} securely
                </>
              )}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-3.5 w-3.5" />
              Secure payment via Stripe · PCI compliant
            </div>
          </form>
        )}

        {/* Footer links */}
        <div className="flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
          <button className="inline-flex items-center gap-1.5 hover:text-foreground">
            <MessageCircle className="h-3.5 w-3.5" />
            Contact bakery
          </button>
          <a className="hover:text-foreground hover:underline" href="#">
            Cancellation policy
          </a>
        </div>
        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Phone className="h-3 w-3" /> {BAKERY.phone}
        </p>
      </div>
    </main>
  );
}
