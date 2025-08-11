import React from "react";
import { Text } from "react-native";
import { colors } from "../theme";

export default function NeonTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text
      style={{
        fontFamily: "Orbitron_700Bold",
        fontSize: 32,
        color: colors.orange,
        textShadowColor: colors.orangeSoft,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
        letterSpacing: 1,
        textAlign: "center",
      }}
    >
      {children}
    </Text>
  );
}
