import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import type { Href } from "expo-router";
import { colors } from "../../theme";
import NeonTitle from "../../components/NeonTitle";

type Level = "Beginner" | "Intermediate" | "Advanced";

export default function Step3() {
  const { weeks = "4", minutes = "30" } = useLocalSearchParams<{ weeks: string; minutes: string }>();
  const [level, setLevel] = useState<Level>("Beginner");

  return (
    <View style={s.wrap}>
      <NeonTitle>Level</NeonTitle>
      <Text style={s.sub}>Choose your current level.</Text>

      <View style={s.choices}>
        {(["Beginner", "Intermediate", "Advanced"] as Level[]).map((L) => {
          const active = L === level;
          return (
            <Pressable key={L} onPress={() => setLevel(L)} style={[s.choice, active && s.choiceActive]}>
              <Text style={[s.choiceText, active && s.choiceTextActive]}>{L}</Text>
            </Pressable>
          );
        })}
      </View>

      <Link
        href={`/program/plan?weeks=${weeks}&minutes=${minutes}&level=${encodeURIComponent(level)}` as Href}
        asChild
      >
        <Pressable style={s.next}><Text style={s.nextText}>Generate Plan</Text></Pressable>
      </Link>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  sub: { color: colors.subtext, marginTop: 8, marginBottom: 12 },
  choices: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  choice: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  choiceActive: { backgroundColor: colors.orange, borderColor: colors.orange },
  choiceText: { color: colors.text },
  choiceTextActive: { color: colors.bg, fontWeight: "800" },
  next: {
    marginTop: 22, backgroundColor: colors.orange, borderRadius: 14, paddingVertical: 14, alignItems: "center",
    shadowColor: colors.orangeSoft, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 8, elevation: 5,
  },
  nextText: { color: colors.bg, fontWeight: "800", letterSpacing: 0.5 },
});
