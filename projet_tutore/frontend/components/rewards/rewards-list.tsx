"use client"

import { useState } from "react"
import { View, StyleSheet, FlatList, Text, TouchableOpacity, Alert } from "react-native"
import type { UserReward } from "../../types/models"
import apiService from "../../services/api"
import { API_ENDPOINTS } from "../../constants/config"
import { COLORS } from "../../constants/colors"

interface RewardsListProps {
  userRewards: UserReward[]
  onReload: () => void
}

export default function RewardsList({ userRewards, onReload }: RewardsListProps) {
  const [redeemingId, setRedeemingId] = useState<number | null>(null)

  const handleRedeem = async (userRewardId: number, rewardName: string) => {
    try {
      setRedeemingId(userRewardId)
      await apiService.post(API_ENDPOINTS.USER_REWARDS.REDEEM(userRewardId))
      Alert.alert("Success", `${rewardName} has been redeemed!`)
      onReload()
    } catch (error) {
      Alert.alert("Error", "Failed to redeem reward. Please try again.")
    } finally {
      setRedeemingId(null)
    }
  }

  const renderItem = ({ item }: { item: UserReward }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.rewardIcon}>
          <Text style={styles.icon}>{item.reward.icon}</Text>
        </View>
        <View style={styles.rewardInfo}>
          <Text style={styles.rewardName}>{item.reward.name}</Text>
          <Text style={styles.rewardDescription}>{item.reward.description}</Text>
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsText}>{item.reward.points_required} points</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.redeemButton,
          item.is_redeemed && styles.redeemedButton,
          redeemingId === item.id && styles.loadingButton,
        ]}
        onPress={() => handleRedeem(item.id, item.reward.name)}
        disabled={item.is_redeemed || redeemingId === item.id}
      >
        <Text style={[styles.redeemButtonText, item.is_redeemed && styles.redeemedButtonText]}>
          {item.is_redeemed ? "Redeemed" : "Redeem"}
        </Text>
      </TouchableOpacity>
    </View>
  )

  if (userRewards.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🎁</Text>
        <Text style={styles.emptyText}>No rewards yet</Text>
        <Text style={styles.emptySubtext}>Earn points by contributing to get rewards!</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={userRewards}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        scrollEnabled={true}
        contentContainerStyle={styles.listContainer}
      />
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
    paddingBottom: 20,
  },
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rewardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.LIGHT,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 24,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.TEXT,
    marginBottom: 4,
  },
  rewardDescription: {
    fontSize: 12,
    color: COLORS.TEXT_LIGHT,
    marginBottom: 6,
  },
  pointsContainer: {
    flexDirection: "row",
  },
  pointsText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.PRIMARY,
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  redeemButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginLeft: 12,
  },
  redeemedButton: {
    backgroundColor: COLORS.LIGHT,
  },
  loadingButton: {
    opacity: 0.6,
  },
  redeemButtonText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: "600",
  },
  redeemedButtonText: {
    color: COLORS.TEXT_LIGHT,
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.TEXT_LIGHT,
    textAlign: "center",
  },
})
