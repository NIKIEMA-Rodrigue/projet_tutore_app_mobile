"use client"

import { useEffect } from "react"
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native"
import { useApi } from "../../hooks/useApi"
import { API_ENDPOINTS } from "../../constants/config"
import UserInfo from "../../components/profile/user-info"
import ContributionHistory from "../../components/profile/contribution-history"
import Settings from "../../components/profile/settings"
import ErrorDisplay from "../../components/common/error-display"
import { COLORS } from "../../constants/colors"
import type { UserProfile } from "../../types/models"

export default function ProfileScreen() {
  const { data: profile, isLoading, error, request: fetchProfile } = useApi<UserProfile>()

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      await fetchProfile(API_ENDPOINTS.PROFILE.ME)
    } catch (error) {
      console.error("Error loading profile:", error)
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
      {profile && (
        <>
          <UserInfo profile={profile} />
          <ContributionHistory />
          <Settings />
        </>
      )}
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
