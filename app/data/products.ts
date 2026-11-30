// app/data/products.ts
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#47b881",
    description:
      "Rugged trail footwear engineered with high-traction lugs and a protective toe cap.",
    specs: ["Deep lug outsole", "Water-resistant mesh", "Rock plate", "Trail fit"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff7a59",
    description:
      "Portable 360-degree wireless speaker built for desks, patios, and weekend trips.",
    specs: ["360° sound", "12h playback", "Bluetooth 5.3", "Lanyard loop"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#38bdf8",
    description:
      "Crisp AMOLED display with workout telemetry, sleep insights, and multi-day battery life.",
    specs: ["AMOLED display", "5ATM water rating", "GPS tracking", "7-day battery"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#f59e0b",
    description:
      "Featherweight wrist band for daily movement goals, heart rate, and recovery cues.",
    specs: ["18g lightweight", "Heart rate sensor", "Silent alarms", "10-day battery"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#ec4899",
    description:
      "Compact GaN wall adapter with folding prongs that fast-charges laptops, tablets, and phones.",
    specs: ["65W GaN output", "Dual USB-C + USB-A", "Folding prongs", "Surge protection"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}