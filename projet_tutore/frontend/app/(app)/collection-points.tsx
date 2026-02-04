"use client"

import { useEffect, useState } from "react"
import { View, StyleSheet, ActivityIndicator } from "react-native"
import { useLocation } from "../../hooks/useLocation"
import { useApi } from "../../hooks/useApi"
import { API_ENDPOINTS } from "../../constants/config"
import MapView from "../../components/collection-points/map-view"
import PointsList from "../../components/collection-points/points-list"
import ErrorDisplay from "../../components/common/error-display"
import { COLORS } from "../../constants/colors"
import type { CollectionPoint } from "../../types/models"

export default function CollectionPointsScreen() {
  const [viewMode, setViewMode] = useState<"map" | "list">("map")
  const { location, isLoading: locationLoading } = useLocation()
  const {
    data: points,
    isLoading: pointsLoading,
    error: pointsError,
    request: fetchPoints,
  } = useApi<CollectionPoint[]>()

  useEffect(() => {
    loadNearbyPoints()
  }, [location])

  const loadNearbyPoints = async () => {
    try {
      if (location) {
        const url = `${API_ENDPOINTS.COLLECTION_POINTS.NEARBY}?latitude=${location.latitude}&longitude=${location.longitude}&radius=10`
        await fetchPoints(url)
      } else {
        await fetchPoints(API_ENDPOINTS.COLLECTION_POINTS.LIST)
      }
    } catch (error) {
      console.error("Error loading collection points:", error)
    }
  }

  if (locationLoading || pointsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {pointsError && <ErrorDisplay message={pointsError} />}

      {viewMode === "map" && location && points ? (
        <MapView points={points} userLocation={location} onSwitchToList={() => setViewMode("list")} />
      ) : (
        <PointsList points={points} onSwitchToMap={() => setViewMode("map")} />
      )}
    </View>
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
  },
})
