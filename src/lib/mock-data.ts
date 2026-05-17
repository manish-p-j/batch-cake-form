import inspirationImg from "@/assets/inspiration.jpg";
import cakeV1 from "@/assets/cake-design-v1.jpg";
import cakeV2 from "@/assets/cake-design-v2.jpg";

export const BAKERY = {
  name: "Sweet Bloom Bakery",
  email: "orders@sweetbloombakery.com",
  phone: "(415) 555-0182",
};

export const IMAGES = {
  inspiration: inspirationImg,
  cakeV1,
  cakeV2,
};

export type RequestStatus = "Pending" | "Quoted" | "Approved" | "Disputed";

export interface CustomerRequest {
  id: string;
  customer: string;
  initials: string;
  eventDate: string; // ISO
  budget: "50-100" | "100-200" | "200-500" | "500+";
  status: RequestStatus;
  dietary: string[];
  description: string;
  inspiration?: string;
  pickupTime?: string;
  occasion: string;
}

const today = new Date();
const addDays = (n: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
};

export const REQUESTS: CustomerRequest[] = [
  {
    id: "emma-carter",
    customer: "Emma Carter",
    initials: "EC",
    eventDate: addDays(18),
    budget: "500+",
    status: "Pending",
    dietary: ["Gluten-Free"],
    description:
      "Three-tier wedding cake with soft blush florals, gold leaf accents, and a touch of greenery. Vanilla bean sponge with raspberry filling. Approx. 80 guests.",
    inspiration: IMAGES.inspiration,
    pickupTime: "11:00 AM",
    occasion: "Wedding",
  },
  {
    id: "marcus-webb",
    customer: "Marcus Webb",
    initials: "MW",
    eventDate: addDays(5),
    budget: "100-200",
    status: "Quoted",
    dietary: ["Nut-Free"],
    description: "Two-tier birthday cake for my daughter's 7th. Mermaid theme, ocean colors.",
    pickupTime: "2:30 PM",
    occasion: "Birthday",
  },
  {
    id: "priya-shah",
    customer: "Priya Shah",
    initials: "PS",
    eventDate: addDays(2),
    budget: "200-500",
    status: "Approved",
    dietary: ["Vegan", "Dairy-Free"],
    description: "Corporate launch dessert platter for 40 — minimalist branded cookies and small tarts.",
    pickupTime: "9:00 AM",
    occasion: "Corporate",
  },
  {
    id: "jordan-lee",
    customer: "Jordan Lee",
    initials: "JL",
    eventDate: addDays(11),
    budget: "100-200",
    status: "Pending",
    dietary: [],
    description: "Anniversary cake — chocolate ganache with fresh berries. Romantic, simple, elegant.",
    pickupTime: "4:00 PM",
    occasion: "Anniversary",
  },
  {
    id: "alicia-romero",
    customer: "Alicia Romero",
    initials: "AR",
    eventDate: addDays(1),
    budget: "50-100",
    status: "Disputed",
    dietary: ["Gluten-Free"],
    description: "Baby shower cupcakes (24). Sage and cream palette with a single ‘oh baby’ topper.",
    pickupTime: "10:00 AM",
    occasion: "Baby shower",
  },
  {
    id: "noah-kim",
    customer: "Noah Kim",
    initials: "NK",
    eventDate: addDays(7),
    budget: "200-500",
    status: "Quoted",
    dietary: ["Dairy-Free"],
    description: "Engagement cake — single tier, modern minimalist white on white with calligraphy.",
    pickupTime: "1:00 PM",
    occasion: "Engagement",
  },
];

export const STATS = {
  pending: REQUESTS.filter((r) => r.status === "Pending").length,
  quoted: REQUESTS.filter((r) => r.status === "Quoted").length,
  awaiting: REQUESTS.filter((r) => r.status === "Approved").length,
  weekOrders: 12,
};

export const BUDGET_LABELS: Record<CustomerRequest["budget"], string> = {
  "50-100": "$50 – $100",
  "100-200": "$100 – $200",
  "200-500": "$200 – $500",
  "500+": "$500+",
};

export function getRequest(id: string): CustomerRequest {
  return REQUESTS.find((r) => r.id === id) ?? REQUESTS[0];
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", opts);
}

export function formatShortDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return `${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
}
