import { View, StyleSheet, Text } from "react-native"
import type { UserProfile } from "../../types/models"
import { COLORS } from "../../constants/colors"

interface QuickStatsProps {
  profile: UserProfile
}

export default function QuickStats({ profile }: QuickStatsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Total Points</Text>
        <Text style={styles.value}>{profile.points}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Contributions</Text>
        <Text style={styles.value}>{profile.contributions_count}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 12,
    color: COLORS.TEXT_LIGHT,
    fontWeight: "500",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  value: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.PRIMARY,
  },
})
