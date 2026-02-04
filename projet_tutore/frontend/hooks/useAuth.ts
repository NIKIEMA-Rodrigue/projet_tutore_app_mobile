"use client"

import { useEffect, useState } from "react"
import authService from "../services/auth"
import type { User } from "../types/models"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true)
      const isAuth = await authService.isAuthenticated()
      setIsAuthenticated(isAuth)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error checking auth")
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (username: string, password: string) => {
    try {
      setIsLoading(true)
      setError(null)
      await authService.login(username, password)
      setIsAuthenticated(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (username: string, email: string, password: string, firstName: string, lastName: string) => {
    try {
      setIsLoading(true)
      setError(null)
      await authService.register(username, email, password, firstName, lastName)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      setIsLoading(true)
      await authService.logout()
      setIsAuthenticated(false)
      setUser(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Logout failed")
    } finally {
      setIsLoading(false)
    }
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    checkAuthStatus,
  }
}
