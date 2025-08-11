import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import type { Href } from "expo-router";
import { colors } from "../../theme";
import NeonTitle from "../../components/NeonTitle";

type Focus = "Upper Body" | "Lower Body" | "Arms" | "Legs" | "Back" | "Chest";

export default function Step4() {
  const { weeks = "4", minutes = "30", level = "Beginner" } =
    useLocalSearchParams<{ weeks: string; minutes: string; level: string }>();
  const [focus, setFocus] = useState<Focus>("Upper Body");

  return (
    <View style={s.wrap}>
      <NeonTitle>Session Focus</NeonTitle>
      <Text style={s.sub}>Pick your primary focus area.</Text>

      <View style={s.choices}>
        {(["Upper Body", "Lower Body", "Arms", "Legs", "Back", "Chest"] as Focus[]).map((F) => {
          const active = F === focus;
          return (
            <Pressable
              key={F}
              onPress={() => setFocus(F)}
              style={[s.choice, active && s.choiceActive]}
            >
              <Text style={[s.choiceText, active && s.choiceTextActive]}>{F}</Text>
            </Pressable>
          );
        })}
      </View>

      <Link
        href={`/program/plan?weeks=${weeks}&minutes=${minutes}&level=${encodeURIComponent(
          level
        )}&focus=${encodeURIComponent(focus)}` as Href}
        asChild
      >
        <Pressable style={s.next}>
          <Text style={s.nextText}>Generate Plan</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  sub: { color: colors.subtext, marginTop: 8, marginBottom: 12 },
  choices: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choice: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  choiceActive: { backgroundColor: colors.orange, borderColor: colors.orange },
  choiceText: { color: colors.text },
  choiceTextActive: { color: colors.bg, fontWeight: "800" },
  next: {
    marginTop: 22,
    backgroundColor: colors.orange,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: colors.orangeSoft,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
  },
  nextText: { color: colors.bg, fontWeight: "800", letterSpacing: 0.5 },
});
