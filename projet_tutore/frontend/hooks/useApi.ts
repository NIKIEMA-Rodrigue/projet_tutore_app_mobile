"use client"

import { useState, useCallback } from "react"
import apiService from "../services/api"

export function useApi<T>() {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const request = useCallback(
    async (url: string, method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" = "GET", payload?: any) => {
      try {
        setIsLoading(true)
        setError(null)

        let response
        switch (method) {
          case "GET":
            response = await apiService.get(url)
            break
          case "POST":
            response = await apiService.post(url, payload)
            break
          case "PUT":
            response = await apiService.put(url, payload)
            break
          case "PATCH":
            response = await apiService.patch(url, payload)
            break
          case "DELETE":
            response = await apiService.delete(url)
            break
          default:
            throw new Error("Invalid method")
        }

        setData(response.data)
        return response.data
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An error occurred"
        setError(errorMessage)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [],
  )

  return { data, isLoading, error, request }
}
