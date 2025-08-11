import { View, StyleSheet, Image, Pressable, Text } from "react-native";
import NeonTitle from "../components/NeonTitle";
import { colors } from "../theme";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Title */}
      <NeonTitle>Train in 60</NeonTitle>

      {/* Fitness equipment image */}
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80" }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Start button */}
      <Pressable style={styles.button} onPress={() => router.push("/page2")}>
        <Text style={styles.buttonText}>START</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: "100%",
    height: 250,
    marginVertical: 40,
  },
  button: {
    backgroundColor: colors.orange,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: colors.orangeSoft,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: colors.bg,
    letterSpacing: 1,
  },
});
