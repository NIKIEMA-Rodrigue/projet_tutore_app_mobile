import { View, StyleSheet, TouchableOpacity, Text } from "react-native"
import type { CollectionPoint } from "../../types/models"
import type { LocationCoords } from "../../hooks/useLocation"
import { COLORS } from "../../constants/colors"

interface MapViewProps {
  points: CollectionPoint[]
  userLocation: LocationCoords
  onSwitchToList: () => void
}

export default function MapView({ points, userLocation, onSwitchToList }: MapViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>Map View</Text>
        <Text style={styles.placeholderSubtext}>Found {points.length} collection points near you</Text>
      </View>
      <TouchableOpacity style={styles.switchButton} onPress={onSwitchToList}>
        <Text style={styles.switchButtonText}>Switch to List View</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: {
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: COLORS.TEXT_LIGHT,
  },
  switchButton: {
    position: "absolute",
    bottom: 32,
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  switchButtonText: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontWeight: "600",
  },
})
