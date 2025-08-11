// app/page2.tsx
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";
import type { Href } from "expo-router";
import { colors } from "../theme";
import NeonTitle from "../components/NeonTitle";

export default function Page2() {
  return (
    <View style={s.wrap}>
      <NeonTitle>Choose Your Path</NeonTitle>

      <Link href={"/quick15" as Href} asChild>
        <Pressable style={s.card}>
          <Text style={s.cardTitle}>Quick 15</Text>
          <Text style={s.cardText}>
            A focused 15-minute workout. Pick a few quick options (equipment, focus, level) and go.
          </Text>
          <View style={s.ctaPill}>
            <Text style={s.ctaPillText}>Start Quick 15</Text>
          </View>
        </Pressable>
      </Link>

      <Link href={"/program" as Href} asChild>
        <Pressable style={s.card}>
          <Text style={s.cardTitle}>Programme Selector</Text>
          <Text style={s.cardText}>
            Answer a few questions and we’ll build a 1–4 week plan tailored to your time and goals.
          </Text>
          <View style={s.ctaPill}>
            <Text style={s.ctaPillText}>Build My Programme</Text>
          </View>
        </Pressable>
      </Link>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 16,
    gap: 16,
    justifyContent: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
  },
  cardTitle: {
    fontSize: 22,
    color: colors.text,
    fontWeight: "800",
    marginBottom: 6,
  },
  cardText: {
    color: colors.subtext,
    marginBottom: 14,
    lineHeight: 20,
  },
  ctaPill: {
    alignSelf: "flex-start",
    backgroundColor: colors.orange,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
    shadowColor: colors.orangeSoft,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
  },
  ctaPillText: {
    color: colors.bg,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
