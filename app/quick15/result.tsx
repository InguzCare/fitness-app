// app/quick15/result.tsx
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { colors } from "../../theme";
import NeonTitle from "../../components/NeonTitle";

type Equip = "none" | "basic" | "gym";
type Focus = "full" | "upper" | "lower" | "cardio";
type Level = "beginner" | "intermediate";

/* -------------------- tiny deterministic RNG (varies by day) -------------------- */
function hashString(s: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pickNUnique<T>(rng: () => number, pool: T[], n: number): T[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

/* ----------------------------------- pools ----------------------------------- */

const WARMUPS = [
  "March in place",
  "Jumping jacks",
  "Arm circles",
  "Hip openers",
  "Bodyweight good mornings",
  "High knees (light)",
  "Inchworm walkouts",
];

const COOLDOWNS = [
  "Hamstring stretch",
  "Quad stretch",
  "Chest doorway stretch",
  "Child’s pose",
  "Figure-4 glute stretch",
  "Cat–cow breathing",
  "Calf stretch",
];

const POOLS = {
  none: {
    upper: [
      "Push-ups",
      "Pike push-ups",
      "Table rows / Towel rows",
      "Diamond push-ups",
      "Decline push-ups",
      "Chair dips",
      "Plank shoulder taps",
    ],
    lower: [
      "Bodyweight squats",
      "Reverse lunges",
      "Split squats",
      "Hip hinges",
      "Glute bridges",
      "Calf raises",
      "Lateral lunges",
    ],
    full: [
      "Squat to press-out (no load)",
      "Walkouts + push-up",
      "Jumping lunges (low impact if needed)",
      "Burpees (low impact if needed)",
      "Mountain climbers",
      "Plank",
    ],
    cardio: [
      "High knees",
      "Burpees",
      "Fast mountain climbers",
      "Skaters",
      "Butt kicks",
      "Seal jacks",
    ],
  },
  basic: {
    upper: [
      "DB bench/DB floor press",
      "1-arm DB row",
      "DB overhead press",
      "DB incline push-ups",
      "DB pullover",
      "Band lat row",
    ],
    lower: [
      "Goblet squat",
      "DB RDL",
      "DB reverse lunge",
      "DB hip thrust",
      "DB step-ups",
      "DB sumo squat",
    ],
    full: [
      "DB thrusters",
      "DB clean to press",
      "Renegade rows",
      "DB swing",
      "DB squat + curl",
      "DB snatch (alternating)",
    ],
    cardio: [
      "DB power cleans (light)",
      "KB/DB swings (light)",
      "High knees + light DB press",
      "Burpee + reach",
    ],
  },
  gym: {
    upper: [
      "Bench press / chest press",
      "Seated row",
      "Lat pulldown",
      "Overhead press",
      "Cable fly",
      "Face pulls",
    ],
    lower: [
      "Back squat / leg press",
      "Romanian deadlift",
      "Walking lunges",
      "Hamstring curl",
      "Leg extension",
      "Hip thrust (barbell)",
    ],
    full: [
      "Front squat + press (complex)",
      "Row + deadlift (complex)",
      "KB swing + goblet squat",
      "Sled push (if available)",
    ],
    cardio: [
      "Rower sprints",
      "Bike intervals",
      "Treadmill incline power walk",
      "Ski-erg pulls",
    ],
  },
};

/* ------------------------------- plan generator ------------------------------ */

type Plan = {
  warmup: string[];
  main: string[];
  cooldown: string[];
  meta: { equip: Equip; focus: Focus; level: Level };
};

function generatePlan(equip: Equip, focus: Focus, level: Level): Plan {
  const today = new Date();
  const dayKey = today.toISOString().slice(0, 10); // YYYY-MM-DD
  const seed = hashString(`${equip}|${focus}|${level}|${dayKey}`);
  const rng = mulberry32(seed);

  // Warm-up: pick 2–3
  const warmupCount = 2 + Math.round(rng()); // 2 or 3
  const warmup = pickNUnique(rng, WARMUPS, warmupCount).map((w) => `${w} — 30–45s`);

  // Main: pick 3–4 depending on focus
  if (focus === "cardio") {
    const main = pickNUnique(rng, POOLS[equip].cardio, 4).map((m) => `${m} — 30–40s ON / 20–30s OFF × 3`);
    const cooldown = pickNUnique(rng, COOLDOWNS, 2).map((c) => `${c} — 30–45s`);
    return { warmup, main, cooldown, meta: { equip, focus, level } };
  }

  const pool =
    focus === "upper"
      ? POOLS[equip].upper
      : focus === "lower"
      ? POOLS[equip].lower
      : POOLS[equip].full;

  const baseReps = level === "beginner" ? "8–10" : "10–12";
  const main = pickNUnique(rng, pool, 4).map((m) => `${m} — 3×${baseReps}`);

  // Cool-down: pick 2
  const cooldown = pickNUnique(rng, COOLDOWNS, 2).map((c) => `${c} — 30–45s`);

  return { warmup, main, cooldown, meta: { equip, focus, level } };
}

/* ----------------------------------- UI ----------------------------------- */

export default function Quick15Result() {
  const { equip = "none", focus = "full", level = "beginner" } = useLocalSearchParams<{
    equip: Equip; focus: Focus; level: Level;
  }>();

  const plan = generatePlan(equip as Equip, focus as Focus, level as Level);

  return (
    <View style={s.wrap}>
      <NeonTitle>Quick 15 • Plan</NeonTitle>
      <Text style={s.meta}>
        {String(plan.meta.focus).toUpperCase()} • {String(plan.meta.equip).toUpperCase()} • {String(plan.meta.level).toUpperCase()}
      </Text>

      <Section title="Warm-up" items={plan.warmup} />
      <Section title="Main Session" items={plan.main} highlight />
      <Section title="Cool-down" items={plan.cooldown} />

      <View style={s.row}>
        <Pressable style={[s.btn, s.btnGhost]} onPress={() => router.back()}>
          <Text style={[s.btnText, s.btnTextGhost]}>Back</Text>
        </Pressable>
        <Pressable style={s.btn} onPress={() => router.push("/page2")}>
          <Text style={s.btnText}>Done</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Section({ title, items, highlight = false }: { title: string; items: string[]; highlight?: boolean }) {
  return (
    <View style={[s.card, highlight && s.cardHighlight]}>
      <Text style={s.cardTitle}>{title}</Text>
      {items.map((t, i) => (
        <Text key={i} style={s.item}>• {t}</Text>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  meta: { color: colors.subtext, marginTop: 6, marginBottom: 12 },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    borderRadius: 14, padding: 16, marginBottom: 12,
  },
  cardHighlight: {
    borderColor: colors.orange,
    shadowColor: colors.orangeSoft,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: { color: colors.text, fontWeight: "800", marginBottom: 8, fontSize: 16 },
  item: { color: colors.text, marginBottom: 6 },
  row: { flexDirection: "row", gap: 10, marginTop: 8 },
  btn: {
    flex: 1, backgroundColor: colors.orange, paddingVertical: 12, borderRadius: 12,
    alignItems: "center", shadowColor: colors.orangeSoft, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8, shadowRadius: 8, elevation: 5,
  },
  btnText: { color: colors.bg, fontWeight: "800" },
  btnGhost: { backgroundColor: "transparent", borderWidth: 1, borderColor: colors.border },
  btnTextGhost: { color: colors.text },
});
