import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";
import type { Href } from "expo-router";
import { colors } from "../../theme";
import NeonTitle from "../../components/NeonTitle";

export default function Step1() {
  const [weeks, setWeeks] = useState<number>(4);

  return (
    <View style={s.wrap}>
      <NeonTitle>Programme Length</NeonTitle>
      <Text style={s.sub}>How many weeks do you want?</Text>

      <View style={s.choices}>
        {[1, 2, 3, 4].map((w) => {
          const active = w === weeks;
          return (
            <Pressable key={w} onPress={() => setWeeks(w)} style={[s.choice, active && s.choiceActive]}>
              <Text style={[s.choiceText, active && s.choiceTextActive]}>{w} week{w > 1 ? "s" : ""}</Text>
            </Pressable>
          );
        })}
      </View>

      <Link href={`/program/step2?weeks=${weeks}` as Href} asChild>
        <Pressable style={s.next}><Text style={s.nextText}>Next</Text></Pressable>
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
