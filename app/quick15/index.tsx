import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { colors } from "../../theme";
import NeonTitle from "../../components/NeonTitle";
import { router } from "expo-router";

type Equip = "none" | "basic" | "gym";
type Focus = "full" | "upper" | "lower" | "cardio";
type Level = "beginner" | "intermediate";

export default function Quick15() {
  const [equip, setEquip] = useState<Equip>("none");
  const [focus, setFocus] = useState<Focus>("full");
  const [level, setLevel] = useState<Level>("beginner");

  const goToResult = () => {
    router.push({
      pathname: "/quick15/result",
      params: { equip, focus, level },
    });
  };

  return (
    <View style={s.wrap}>
      <NeonTitle>Quick 15</NeonTitle>
      <Text style={s.sub}>Pick a few options and go.</Text>

      <Section title="Equipment">
        <Choices value={equip} setValue={setEquip} options={["none","basic","gym"]} />
      </Section>

      <Section title="Focus">
        <Choices value={focus} setValue={setFocus} options={["full","upper","lower","cardio"]} />
      </Section>

      <Section title="Level">
        <Choices value={level} setValue={setLevel} options={["beginner","intermediate"]} />
      </Section>

      <Pressable style={s.button} onPress={goToResult}>
        <Text style={s.buttonText}>Start Quick 15</Text>
      </Pressable>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginTop: 16 }}>
      <Text style={s.label}>{title}</Text>
      <View style={{ marginTop: 10 }}>{children}</View>
    </View>
  );
}

function Choices<T extends string>({
  options, value, setValue,
}: { options: T[]; value: T; setValue: (v: T) => void }) {
  return (
    <View style={s.choices}>
      {options.map((opt) => {
        const active = opt === value;
        return (
          <Pressable key={opt} onPress={() => setValue(opt)} style={[s.choice, active && s.choiceActive]}>
            <Text style={[s.choiceText, active && s.choiceTextActive]}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  sub: { color: colors.subtext, marginTop: 6 },
  label: { color: colors.subtext, fontSize: 13, textTransform: "uppercase", letterSpacing: 1 },
  choices: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choice: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border },
  choiceActive: { backgroundColor: colors.orange, borderColor: colors.orange },
  choiceText: { color: colors.text },
  choiceTextActive: { color: colors.bg, fontWeight: "800" },
  button: {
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
  buttonText: { color: colors.bg, fontWeight: "800", letterSpacing: 0.5 },
});
