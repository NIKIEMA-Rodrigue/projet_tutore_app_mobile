"use client"

import { useState, useEffect } from "react"
import * as Location from "expo-location"

export interface LocationCoords {
  latitude: number
  longitude: number
}

export function useLocation() {
  const [location, setLocation] = useState<LocationCoords | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    requestLocationPermission()
  }, [])

  const requestLocationPermission = async () => {
    try {
      setIsLoading(true)
      const { status } = await Location.requestForegroundPermissionsAsync()

      if (status !== "granted") {
        setError("Permission to access location was denied")
        setIsLoading(false)
        return
      }

      await getCurrentLocation()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error getting location")
      setIsLoading(false)
    }
  }

  const getCurrentLocation = async () => {
    try {
      setIsLoading(true)
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      })

      const { latitude, longitude } = currentLocation.coords
      setLocation({ latitude, longitude })
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error getting location")
    } finally {
      setIsLoading(false)
    }
  }

  return { location, isLoading, error, getCurrentLocation }
}
