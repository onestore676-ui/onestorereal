export type Store = {
  id: string;
  name: string;
  mall: string;
  city: string;
  address: string;
  mapsQuery: string;
  tradingHours: string;
};

export const STORES: Store[] = [
  {
    id: "sandton",
    name: "OneStore Sandton City",
    mall: "Sandton City Mall",
    city: "Johannesburg",
    address: "Sandton City Mall, Johannesburg",
    mapsQuery: "Sandton City Mall, Johannesburg, South Africa",
    tradingHours: "Mon–Sat 9am–8pm, Sun 10am–6pm",
  },
  {
    id: "va-waterfront",
    name: "OneStore V&A Waterfront",
    mall: "V&A Waterfront",
    city: "Cape Town",
    address: "V&A Waterfront, Cape Town",
    mapsQuery: "V&A Waterfront, Cape Town, South Africa",
    tradingHours: "Mon–Sat 9am–8pm, Sun 10am–6pm",
  },
  {
    id: "gateway",
    name: "OneStore Gateway",
    mall: "Gateway Theatre of Shopping",
    city: "Durban",
    address: "Gateway Theatre of Shopping, Durban",
    mapsQuery: "Gateway Theatre of Shopping, Durban, South Africa",
    tradingHours: "Mon–Sat 9am–8pm, Sun 10am–6pm",
  },
  {
    id: "menlyn",
    name: "OneStore Menlyn",
    mall: "Menlyn Park Shopping Centre",
    city: "Pretoria",
    address: "Menlyn Park Shopping Centre, Pretoria",
    mapsQuery: "Menlyn Park Shopping Centre, Pretoria, South Africa",
    tradingHours: "Mon–Sat 9am–8pm, Sun 10am–6pm",
  },
  {
    id: "canal-walk",
    name: "OneStore Canal Walk",
    mall: "Canal Walk Shopping Centre",
    city: "Cape Town",
    address: "Canal Walk Shopping Centre, Cape Town",
    mapsQuery: "Canal Walk Shopping Centre, Cape Town, South Africa",
    tradingHours: "Mon–Sat 9am–8pm, Sun 10am–6pm",
  },
];

export function getStoreById(id: string): Store | undefined {
  return STORES.find((s) => s.id === id);
}

export function getMapsUrl(store: Store): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.mapsQuery)}`;
}

export function getMapsUrlFromAddress(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/** Returns date string for today + 3 business days */
export function getEstimatedReadyDate(): string {
  const d = new Date();
  let days = 0;
  while (days < 3) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) days++;
  }
  return d.toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}
