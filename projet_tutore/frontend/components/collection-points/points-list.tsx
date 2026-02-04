import { View, StyleSheet, FlatList, Text, TouchableOpacity } from "react-native"
import type { CollectionPoint } from "../../types/models"
import { COLORS } from "../../constants/colors"

interface PointsListProps {
  points?: CollectionPoint[]
  onSwitchToMap: () => void
}

export default function PointsList({ points = [], onSwitchToMap }: PointsListProps) {
  const renderItem = ({ item }: { item: CollectionPoint }) => (
    <View style={styles.item}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemName}>{item.name}</Text>
        {item.distance && <Text style={styles.itemDistance}>{item.distance} km</Text>}
      </View>
      <Text style={styles.itemAddress}>
        {item.address}, {item.city}
      </Text>
      {item.phone && <Text style={styles.itemPhone}>{item.phone}</Text>}
      {item.operating_hours && <Text style={styles.itemHours}>{item.operating_hours}</Text>}
      <View style={styles.categoriesContainer}>
        {item.categories.map((cat) => (
          <View key={cat.id} style={styles.categoryTag}>
            <Text style={styles.categoryTagText}>
              {cat.icon} {cat.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      {points.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No collection points available</Text>
        </View>
      ) : (
        <FlatList
          data={points}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          scrollEnabled={true}
          contentContainerStyle={styles.listContainer}
        />
      )}
      <TouchableOpacity style={styles.switchButton} onPress={onSwitchToMap}>
        <Text style={styles.switchButtonText}>Switch to Map</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 80,
  },
  item: {
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.TEXT,
    flex: 1,
  },
  itemDistance: {
    fontSize: 12,
    color: COLORS.PRIMARY,
    fontWeight: "600",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  itemAddress: {
    fontSize: 13,
    color: COLORS.TEXT_LIGHT,
    marginBottom: 6,
  },
  itemPhone: {
    fontSize: 12,
    color: COLORS.TEXT,
    marginBottom: 4,
  },
  itemHours: {
    fontSize: 12,
    color: COLORS.TEXT_LIGHT,
    marginBottom: 8,
  },
  categoriesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  categoryTag: {
    backgroundColor: COLORS.LIGHT,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryTagText: {
    fontSize: 11,
    color: COLORS.TEXT,
    fontWeight: "500",
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.TEXT_LIGHT,
  },
  switchButton: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  switchButtonText: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontWeight: "600",
  },
})
