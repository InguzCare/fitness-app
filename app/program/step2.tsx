import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import type { Href } from "expo-router";
import { colors } from "../../theme";
import NeonTitle from "../../components/NeonTitle";

export default function Step2() {
  const { weeks = "4" } = useLocalSearchParams<{ weeks: string }>();
  const [minutes, setMinutes] = useState<number>(30);

  return (
    <View style={s.wrap}>
      <NeonTitle>Time per Day</NeonTitle>
      <Text style={s.sub}>How long do you have for each workout?</Text>

      <View style={s.choices}>
        {[15, 30, 45, 60].map((m) => {
          const active = m === minutes;
          return (
            <Pressable key={m} onPress={() => setMinutes(m)} style={[s.choice, active && s.choiceActive]}>
              <Text style={[s.choiceText, active && s.choiceTextActive]}>{m} min</Text>
            </Pressable>
          );
        })}
      </View>

      <Link href={`/program/step3?weeks=${weeks}&minutes=${minutes}` as Href} asChild>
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
