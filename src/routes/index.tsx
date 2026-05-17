import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Calendar,
  Cake,
  Camera,
  Check,
  Leaf,
  Loader2,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: RequestForm,
});

const DIETARY_OPTIONS = [
  "Gluten-Free",
  "Dairy-Free",
  "Nut-Free",
  "Vegan",
  "Other",
] as const;

const BUDGETS = [
  { value: "50-100", label: "$50 – $100", hint: "Cupcakes, small cakes" },
  { value: "100-200", label: "$100 – $200", hint: "Tiered cakes, dozens" },
  { value: "200-500", label: "$200 – $500", hint: "Wedding tiers, events" },
  { value: "500+", label: "$500+", hint: "Large catering" },
] as const;

const DESC_MAX = 500;
const TOTAL_STEPS = 6;

function RequestForm() {
  const [eventDate, setEventDate] = useState("");
  const [dateError, setDateError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dietary, setDietary] = useState<string[]>([]);
  const [budget, setBudget] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const completed = useMemo(() => {
    let n = 0;
    if (eventDate && eventDate >= today) n++;
    if (imageFile) n++;
    if (dietary.length > 0) n++;
    if (budget) n++;
    if (description.trim().length > 0) n++;
    return n;
  }, [eventDate, imageFile, dietary, budget, description, today]);

  const stepLabel = Math.min(completed + 1, TOTAL_STEPS);
  const progressPct = (completed / TOTAL_STEPS) * 100 + (submitted ? 100 / TOTAL_STEPS : 0);

  const toggleDietary = (opt: string) => {
    setDietary((prev) =>
      prev.includes(opt) ? prev.filter((d) => d !== opt) : [...prev, opt],
    );
  };

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const clearImage = () => {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventDate) {
      setDateError("Please pick your event date");
      return;
    }
    if (eventDate < today) {
      setDateError("Event date can't be in the past");
      return;
    }
    setDateError(null);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Request sent to Sweet Bloom Bakery", {
      description: "We'll be in touch within 1–2 business days.",
    });
  };

  if (submitted) {
    return <SuccessScreen onReset={() => window.location.reload()} />;
  }

  return (
    <main className="min-h-screen bg-background pb-32">
      {/* Sticky header with progress */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-xl items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Cake className="h-5 w-5" strokeWidth={2.25} />
            </div>
            <div className="leading-tight">
              <p className="text-base font-semibold text-foreground">Batch</p>
              <p className="text-xs text-muted-foreground">Sweet Bloom Bakery</p>
            </div>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Step {stepLabel} of {TOTAL_STEPS}
          </span>
        </div>
        <div className="mx-auto max-w-xl px-5 pb-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-xl flex-col gap-6 px-5 pt-7"
      >
        {/* Intro */}
        <section className="space-y-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Custom order request
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground">
            Let's bake something
            <br /> just for you.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A few warm details and we'll get back with a quote.
          </p>
        </section>

        {/* 1. Event date */}
        <FieldCard
          step={1}
          title="When's the event?"
          subtitle="So we can plan our ovens around you."
          done={!!eventDate && eventDate >= today}
        >
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="date"
              min={today}
              value={eventDate}
              onChange={(e) => {
                setEventDate(e.target.value);
                if (dateError) setDateError(null);
              }}
              className={cn(
                "h-14 w-full rounded-2xl border bg-background pl-12 pr-4 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15",
                dateError ? "border-destructive" : "border-border",
              )}
            />
          </div>
          {dateError && (
            <p className="mt-2 text-sm text-destructive">{dateError}</p>
          )}
        </FieldCard>

        {/* 2. Design inspiration */}
        <FieldCard
          step={2}
          title="Design inspiration"
          subtitle="Drop a photo, sketch, or screenshot."
          done={!!imageFile}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
          {!imagePreview ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-secondary/40 px-6 py-10 text-center transition active:scale-[0.99] hover:border-primary/50 hover:bg-secondary/70"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-primary">
                <Upload className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Tap to upload an image
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  PNG, JPG up to 10MB
                </p>
              </div>
            </button>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <img
                src={imagePreview}
                alt="Your inspiration preview"
                className="h-56 w-full object-cover"
              />
              <button
                type="button"
                onClick={clearImage}
                aria-label="Remove image"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition hover:bg-background"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 border-t border-border bg-background px-4 py-3">
                <Camera className="h-4 w-4 text-muted-foreground" />
                <p className="truncate text-xs text-muted-foreground">
                  {imageFile?.name}
                </p>
              </div>
            </div>
          )}
        </FieldCard>

        {/* 3. Dietary */}
        <FieldCard
          step={3}
          title="Dietary needs"
          subtitle="Select any that apply."
          done={dietary.length > 0}
        >
          <div className="flex flex-wrap gap-2">
            {DIETARY_OPTIONS.map((opt) => {
              const active = dietary.includes(opt);
              return (
                <button
                  type="button"
                  key={opt}
                  onClick={() => toggleDietary(opt)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition active:scale-95",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-background text-foreground hover:border-primary/50",
                  )}
                >
                  {active ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Leaf className="h-3.5 w-3.5 opacity-60" />
                  )}
                  {opt}
                </button>
              );
            })}
          </div>
        </FieldCard>

        {/* 4. Budget */}
        <FieldCard
          step={4}
          title="Budget range"
          subtitle="Helps us suggest the right options."
          done={!!budget}
        >
          <div className="grid grid-cols-2 gap-3">
            {BUDGETS.map((b) => {
              const active = budget === b.value;
              return (
                <button
                  type="button"
                  key={b.value}
                  onClick={() => setBudget(b.value)}
                  className={cn(
                    "flex min-h-20 flex-col items-start justify-center rounded-2xl border p-4 text-left transition active:scale-[0.98]",
                    active
                      ? "border-primary bg-primary/5 ring-4 ring-primary/15"
                      : "border-border bg-background hover:border-primary/40",
                  )}
                >
                  <span
                    className={cn(
                      "text-base font-semibold",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {b.label}
                  </span>
                  <span className="mt-0.5 text-xs text-muted-foreground">
                    {b.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </FieldCard>

        {/* 5. Description */}
        <FieldCard
          step={5}
          title="Brief description"
          subtitle="Paint the picture for us."
          done={description.trim().length > 0}
        >
          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value.slice(0, DESC_MAX))
            }
            placeholder="Tell us about your vision... colors, flavors, theme"
            rows={5}
            className="w-full resize-none rounded-2xl border border-border bg-background p-4 text-base leading-relaxed text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
          <div className="mt-2 flex justify-end">
            <span
              className={cn(
                "text-xs tabular-nums",
                description.length > DESC_MAX - 50
                  ? "text-primary"
                  : "text-muted-foreground",
              )}
            >
              {description.length} / {DESC_MAX}
            </span>
          </div>
        </FieldCard>

        <p className="px-1 text-xs leading-relaxed text-muted-foreground">
          We'll review your request and reply by email within 1–2 business
          days. No payment required to inquire.
        </p>
      </form>

      {/* Sticky submit bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-background/95 backdrop-blur-md">
        <div className="mx-auto max-w-xl px-5 py-4">
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={submitting}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition active:scale-[0.99] disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Sending…
              </>
            ) : (
              "Send Request to Bakery"
            )}
          </button>
        </div>
      </div>
    </main>
  );
}

function FieldCard({
  step,
  title,
  subtitle,
  done,
  children,
}: {
  step: number;
  title: string;
  subtitle?: string;
  done?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-foreground/[0.03]">
      <div className="mb-4 flex items-start gap-3">
        <div
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition",
            done
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground",
          )}
        >
          {done ? <Check className="h-3.5 w-3.5" /> : step}
        </div>
        <div className="flex-1">
          <h2 className="text-base font-semibold leading-tight text-card-foreground">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

function SuccessScreen({ onReset }: { onReset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
          <Check className="h-9 w-9" strokeWidth={2.5} />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground">
          Request sent!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Thanks for choosing Sweet Bloom Bakery. We've received your custom
          order details and will reply by email within 1–2 business days.
        </p>
        <button
          onClick={onReset}
          className="mt-8 h-12 w-full rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition active:scale-[0.99]"
        >
          Submit another request
        </button>
      </div>
    </main>
  );
}
