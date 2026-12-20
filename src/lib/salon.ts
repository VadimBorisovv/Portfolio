// Fictional business used by the AI assistant demo.
export const business = {
  name: "Studio Lumen",
  kind: "hair & beauty salon",
  address: "12 Example Street, Berlin (fictional)",
  hours: "Tue–Sat 10:00–19:00, closed Sun–Mon",
  services: [
    { name: "Women's haircut", minutes: 60, priceEur: 55 },
    { name: "Men's haircut", minutes: 30, priceEur: 30 },
    { name: "Colouring", minutes: 120, priceEur: 95 },
    { name: "Manicure", minutes: 45, priceEur: 35 },
  ],
  policies: [
    "Free cancellation up to 24 hours before the appointment.",
    "Payment by card or cash in the salon.",
    "Parking is available in the courtyard.",
  ],
};

const OPEN_DAYS = new Set([2, 3, 4, 5, 6]); // Tue–Sat
const ALL_SLOTS = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

// Deterministic "busy" pattern so the demo looks realistic without a database.
export function availableSlots(date: string): string[] | { error: string } {
  const d = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return { error: "Invalid date, expected YYYY-MM-DD." };
  if (!OPEN_DAYS.has(d.getUTCDay())) return [];
  const seed = d.getUTCDate() + d.getUTCMonth() * 31;
  return ALL_SLOTS.filter((_, i) => (seed + i * 7) % 3 !== 0);
}

export function bookAppointment(input: {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}) {
  const slots = availableSlots(input.date);
  if (!Array.isArray(slots)) return slots;
  if (!slots.includes(input.time)) {
    return { error: `${input.time} on ${input.date} is not available.`, available: slots };
  }
  if (!business.services.some((s) => s.name === input.service)) {
    return { error: "Unknown service.", services: business.services.map((s) => s.name) };
  }
  const id = `LM-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  return { confirmed: true, bookingId: id, ...input };
}
