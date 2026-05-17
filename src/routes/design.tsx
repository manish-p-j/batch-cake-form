import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  ImagePlus,
  MessageSquare,
  RefreshCcw,
  Send,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { BAKERY, IMAGES } from "@/lib/mock-data";

export const Route = createFileRoute("/design")({
  head: () => ({
    meta: [
      { title: "Design Approval — Batch" },
      { name: "description", content: "Upload design mockups, gather customer approvals, and iterate together." },
    ],
  }),
  component: DesignApproval,
});

type Tab = "bakery" | "customer";

const HISTORY = [
  { v: 1, img: IMAGES.inspiration, note: "Customer's inspiration photo" },
  { v: 2, img: IMAGES.cakeV1, note: "v1 — soft blush palette, gold leaf" },
];

const THREAD = [
  {
    who: "bakery",
    name: "Sweet Bloom",
    text: "Here's v2 with the brighter pinks you wanted — I leaned into coral on the cascade.",
    time: "2h ago",
  },
  {
    who: "customer",
    name: "Emma Carter",
    text: "Can we make the flowers a touch pinker on the bottom tier? Loving the cascade!",
    time: "4h ago",
  },
  {
    who: "bakery",
    name: "Sweet Bloom",
    text: "First mockup — let me know what you think 🌸",
    time: "1d ago",
  },
];

function DesignApproval() {
  const [tab, setTab] = useState<Tab>("customer");

  return (
    <main className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-5 py-4">
          <Link
            to="/dashboard"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Design approval
            </p>
            <p className="text-base font-semibold text-foreground">
              Emma Carter · Wedding cake
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="mx-auto max-w-2xl px-5 pb-3">
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-secondary p-1">
            {(["bakery", "customer"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-medium transition",
                  tab === t
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t === "bakery" ? "Bakery view" : "Customer view"}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5 pt-5">
        {tab === "bakery" ? <BakeryView /> : <CustomerView />}

        {/* Comment thread */}
        <section className="mt-6 rounded-3xl border border-border bg-card p-5 shadow-sm shadow-foreground/[0.03]">
          <div className="mb-3 flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-semibold text-foreground">
              Conversation
            </h3>
          </div>
          <div className="space-y-3">
            {THREAD.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-2xl border p-3",
                  m.who === "bakery"
                    ? "border-primary/15 bg-primary/5"
                    : "border-border bg-secondary/40",
                )}
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">
                    {m.name}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {m.time}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {m.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BakeryView() {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");

  const onFile = (file: File | null) => {
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const onSend = () => {
    if (!preview) {
      toast.error("Please upload a design image");
      return;
    }
    toast.success("Design sent to Emma", { description: "She'll be notified by SMS." });
    setPreview(null);
    setCaption("");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">
          Upload design update
        </h2>
        <StatusPill tone="amber">Awaiting your upload</StatusPill>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />

      {!preview ? (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-border bg-secondary/40 px-6 py-14 text-center transition hover:border-primary/50 hover:bg-secondary/70 active:scale-[0.99]"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-primary shadow-sm">
            <ImagePlus className="h-6 w-6" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              Tap to upload a design photo
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              PNG, JPG up to 10MB · Emma will see this instantly
            </p>
          </div>
        </button>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border border-border">
          <img src={preview} alt="Design preview" className="aspect-[4/3] w-full object-cover" />
          <button
            type="button"
            onClick={() => setPreview(null)}
            aria-label="Remove"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition hover:bg-background"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <textarea
        rows={3}
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Notes about this design… (e.g. ‘Adjusted the gold foil to match your save-the-dates’)"
        className="w-full resize-none rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15"
      />

      <button
        type="button"
        onClick={onSend}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition active:scale-[0.99]"
      >
        <Send className="h-4 w-4" />
        Send for Approval
      </button>

      {/* History */}
      <div className="rounded-3xl border border-border bg-card p-5">
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Previous uploads
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {HISTORY.map((h) => (
            <button
              key={h.v}
              className="group relative overflow-hidden rounded-xl border border-border bg-background transition hover:border-primary/40"
            >
              <img
                src={h.img}
                alt={h.note}
                loading="lazy"
                className="aspect-square w-full object-cover transition group-hover:scale-105"
              />
              <span className="absolute left-2 top-2 rounded-full bg-background/95 px-2 py-0.5 text-[10px] font-semibold text-foreground shadow">
                v{h.v}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CustomerView() {
  const [showChanges, setShowChanges] = useState(false);
  const [changeText, setChangeText] = useState("");
  const [approved, setApproved] = useState(false);

  const handleApprove = () => {
    setApproved(true);
    toast.success("Design approved!", { description: `${BAKERY.name} will start baking.` });
  };

  const handleSendChanges = () => {
    if (!changeText.trim()) {
      toast.error("Add a note describing the changes");
      return;
    }
    toast("Changes sent to bakery", { description: "They'll send a new version shortly." });
    setChangeText("");
    setShowChanges(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">
          Your cake design is ready!
        </h2>
        <StatusPill tone={approved ? "emerald" : "amber"}>
          {approved ? "Approved" : "Awaiting your approval"}
        </StatusPill>
      </div>

      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-foreground/[0.05]">
        <img
          src={IMAGES.cakeV2}
          alt="Bakery's cake design v2"
          width={1024}
          height={1024}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
        <div className="flex items-center justify-between border-t border-border bg-background px-5 py-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <RefreshCcw className="h-3.5 w-3.5" />
            Version 2 of 3
          </span>
          <span>Uploaded 2 hours ago</span>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-secondary/40 p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          Note from {BAKERY.name}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground">
          Brighter pinks on the cascade as requested, with gold accents
          rebalanced toward the middle tier. Ready when you are! 🌸
        </p>
      </div>

      {!approved && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleApprove}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition active:scale-[0.99]"
          >
            <Check className="h-5 w-5" />
            Looks Good — Approve
          </button>

          {!showChanges ? (
            <button
              type="button"
              onClick={() => setShowChanges(true)}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background text-base font-semibold text-foreground transition active:scale-[0.99] hover:bg-secondary"
            >
              <RefreshCcw className="h-4 w-4" />
              Request Changes
            </button>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-4">
              <textarea
                rows={3}
                value={changeText}
                onChange={(e) => setChangeText(e.target.value)}
                placeholder="What would you like changed? (e.g. ‘Can the bottom tier flowers be a bit smaller?’)"
                className="w-full resize-none rounded-xl border border-border bg-background p-3 text-sm leading-relaxed text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15"
              />
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowChanges(false)}
                  className="h-11 flex-1 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSendChanges}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:opacity-95"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send notes
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatusPill({
  tone,
  children,
}: {
  tone: "amber" | "emerald" | "orange";
  children: React.ReactNode;
}) {
  const tones = {
    amber: "bg-amber-100 text-amber-800 ring-amber-200",
    emerald: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    orange: "bg-orange-100 text-orange-800 ring-orange-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
