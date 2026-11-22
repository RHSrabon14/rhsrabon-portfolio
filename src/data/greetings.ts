export type Greeting = {
  timeGreeting: string;        // "Good Morning" etc.
  festival?: string;           // undefined if no festival today
  emoji?: string;
};

// ── EDIT YEARLY (lunar / movable) ─────────────────────────────
// Format: "MM-DD" (month is 1-based, e.g. "03-31" = March 31)
const ISLAMIC_DATES: Record<string, { name: string; emoji: string }> = {
  // Eid al-Fitr 2026 (approx — confirm with local moon sighting)
  "03-20": { name: "Eid Mubarak", emoji: "🌙" },
  "03-21": { name: "Eid Mubarak", emoji: "🌙" },
  // Eid al-Adha 2026 (approx)
  "05-27": { name: "Eid Mubarak", emoji: "🐐" },
  "05-28": { name: "Eid Mubarak", emoji: "🐐" },
};

const HINDU_DATES: Record<string, { name: string; emoji: string }> = {
  // Durga Puja 2026 (approx — Maha Navami / Dashami)
  "10-19": { name: "Happy Durga Puja", emoji: "🪔" },
  "10-20": { name: "Happy Durga Puja", emoji: "🪔" },
};
// ──────────────────────────────────────────────────────────────

// ── FIXED-DATE festivals ─────────────────────────────────────
const FIXED_DATES: Record<string, { name: string; emoji: string }> = {
  "01-01": { name: "Happy New Year", emoji: "🎉" },
  "02-21": { name: "Happy Ekushey", emoji: "🕊️" },   // Language Martyrs' Day
  "03-26": { name: "Happy Independence Day", emoji: "🇧🇩" },
  "04-14": { name: "Shubho Noboborsho", emoji: "🌸" }, // Pohela Boishakh
  "12-16": { name: "Happy Victory Day", emoji: "🇧🇩" },
  "12-25": { name: "Merry Christmas", emoji: "🎄" },
};

// ── helpers ──────────────────────────────────────────────────
const pad = (n: number) => String(n).padStart(2, "0");
const mmdd = (d: Date) => `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function getFestivalToday(now: Date = new Date()) {
  const key = mmdd(now);
  return ISLAMIC_DATES[key] ?? HINDU_DATES[key] ?? FIXED_DATES[key] ?? null;
}

export function getTimeGreeting(now: Date = new Date()): string {
  const h = now.getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  if (h < 21) return "Good Evening";
  return "Good Night";
}

export function getGreeting(now: Date = new Date()): Greeting {
  const fest = getFestivalToday(now);
  return {
    timeGreeting: getTimeGreeting(now),
    festival: fest?.name,
    emoji: fest?.emoji,
  };
}

// Format: "Sat, 22 Nov 2026 · 08:42:13 PM"
export function formatClock(now: Date): string {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let h = now.getHours();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  const hh = pad(h);
  const mm = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  return `${days[now.getDay()]}, ${pad(now.getDate())} ${months[now.getMonth()]} ${now.getFullYear()} · ${hh}:${mm}:${ss} ${ampm}`;
}