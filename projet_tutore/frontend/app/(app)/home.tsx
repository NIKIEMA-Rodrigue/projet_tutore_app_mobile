"use client"

import { useEffect } from "react"
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native"
import { useApi } from "../../hooks/useApi"
import { API_ENDPOINTS } from "../../constants/config"
import QuickStats from "../../components/home/quick-stats"
import RecentActivity from "../../components/home/recent-activity"
import ActionButtons from "../../components/home/action-buttons"
import ErrorDisplay from "../../components/common/error-display"
import { COLORS } from "../../constants/colors"
import type { UserProfile, Contribution } from "../../types/models"

export default function HomeScreen() {
  const { data: profile, isLoading: profileLoading, error: profileError, request: fetchProfile } = useApi<UserProfile>()
  const {
    data: contributions,
    isLoading: contributionsLoading,
    error: contributionsError,
    request: fetchContributions,
  } = useApi<Contribution[]>()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      await fetchProfile(API_ENDPOINTS.PROFILE.ME)
      await fetchContributions(API_ENDPOINTS.CONTRIBUTIONS.LIST)
    } catch (error) {
      console.error("Error loading home data:", error)
    }
  }

  if (profileLoading || contributionsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {(profileError || contributionsError) && <ErrorDisplay message={profileError || contributionsError} />}

      {profile && <QuickStats profile={profile} />}
      <ActionButtons />
      {contributions && <RecentActivity contributions={contributions.slice(0, 5)} />}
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
