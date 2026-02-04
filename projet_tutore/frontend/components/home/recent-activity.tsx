import { View, StyleSheet, Text, ScrollView } from "react-native"
import type { Contribution } from "../../types/models"
import { formatDate } from "../../utils/helpers"
import { COLORS, WASTE_COLORS } from "../../constants/colors"

interface RecentActivityProps {
  contributions: Contribution[]
}

export default function RecentActivity({ contributions }: RecentActivityProps) {
  if (contributions.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No contributions yet. Start recycling!</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Activity</Text>
      <ScrollView style={styles.list}>
        {contributions.map((contribution) => (
          <View key={contribution.id} style={styles.item}>
            <View style={styles.itemLeft}>
              <View
                style={[
                  styles.categoryBadge,
                  {
                    backgroundColor:
                      WASTE_COLORS[contribution.waste_category.name.toUpperCase() as keyof typeof WASTE_COLORS] ||
                      COLORS.LIGHT,
                  },
                ]}
              >
                <Text style={styles.categoryIcon}>{contribution.waste_category.icon}</Text>
              </View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle}>{contribution.waste_category.name}</Text>
                <Text style={styles.itemSubtitle}>
                  {contribution.quantity} kg • {formatDate(contribution.created_at)}
                </Text>
              </View>
            </View>
            <View style={styles.points}>
              <Text style={styles.pointsText}>+{contribution.points_earned}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.TEXT,
    marginBottom: 12,
  },
  list: {
    maxHeight: 300,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 8,
    borderRadius: 8,
  },
  itemLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  categoryBadge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryIcon: {
    fontSize: 20,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.TEXT,
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 12,
    color: COLORS.TEXT_LIGHT,
  },
  points: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pointsText: {
    color: COLORS.SUCCESS,
    fontSize: 12,
    fontWeight: "600",
  },
  empty: {
    paddingHorizontal: 16,
    paddingVertical: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
  },
})
