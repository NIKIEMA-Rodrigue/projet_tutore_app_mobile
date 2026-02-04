"use client"

import { useEffect } from "react"
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native"
import { useApi } from "../../hooks/useApi"
import { API_ENDPOINTS } from "../../constants/config"
import RewardsList from "../../components/rewards/rewards-list"
import ErrorDisplay from "../../components/common/error-display"
import { COLORS } from "../../constants/colors"
import type { UserReward } from "../../types/models"

export default function RewardsScreen() {
  const { data: rewards, isLoading, error, request: fetchRewards } = useApi<UserReward[]>()

  useEffect(() => {
    loadRewards()
  }, [])

  const loadRewards = async () => {
    try {
      await fetchRewards(API_ENDPOINTS.REWARDS.MY_REWARDS)
    } catch (error) {
      console.error("Error loading rewards:", error)
    }
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {error && <ErrorDisplay message={error} />}
      {rewards && <RewardsList userRewards={rewards} onReload={loadRewards} />}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.BACKGROUND,
  },
})
