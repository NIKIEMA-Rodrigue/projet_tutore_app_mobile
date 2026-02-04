import { View, StyleSheet, Text, TouchableOpacity } from "react-native"
import { COLORS } from "../../constants/colors"

interface ErrorDisplayProps {
  message?: string
  onRetry?: () => void
}

export default function ErrorDisplay({ message = "An error occurred", onRetry }: ErrorDisplayProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Error</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFE5E5",
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.DANGER,
    marginBottom: 4,
  },
  message: {
    fontSize: 14,
    color: "#C41E3A",
    marginBottom: 12,
  },
  button: {
    backgroundColor: COLORS.DANGER,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: "600",
  },
})
