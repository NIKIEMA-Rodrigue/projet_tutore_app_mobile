import { View, StyleSheet, Text } from "react-native"
import { COLORS } from "../../constants/colors"

export default function ContributionHistory() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Contribution History</Text>
      </View>
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>View your recycling history here</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  placeholder: {
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
  },
})
