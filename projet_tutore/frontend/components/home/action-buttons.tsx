"use client"
import { View, StyleSheet, TouchableOpacity, Text } from "react-native"
import { useRouter } from "expo-router"
import { COLORS } from "../../constants/colors"

export default function ActionButtons() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.primaryButton]}
        onPress={() => router.push("/(app)/collection-points")}
      >
        <Text style={styles.buttonIcon}>📍</Text>
        <Text style={styles.buttonText}>Find Points</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => router.push("/(app)/rewards")}>
        <Text style={styles.buttonIcon}>🎁</Text>
        <Text style={styles.buttonText}>View Rewards</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  primaryButton: {
    backgroundColor: COLORS.PRIMARY,
  },
  secondaryButton: {
    backgroundColor: COLORS.INFO,
  },
  buttonIcon: {
    fontSize: 24,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 13,
    fontWeight: "600",
  },
})
