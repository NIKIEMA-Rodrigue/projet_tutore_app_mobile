import AsyncStorage from "@react-native-async-storage/async-storage"
import { STORAGE_KEYS, API_ENDPOINTS } from "../constants/config"
import apiService from "./api"

class AuthService {
  async register(username: string, email: string, password: string, firstName: string, lastName: string) {
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.REGISTER, {
        username,
        email,
        password,
        password2: password,
        first_name: firstName,
        last_name: lastName,
      })
      return response.data
    } catch (error) {
      throw error
    }
  }

  async login(username: string, password: string) {
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.TOKEN, {
        username,
        password,
      })

      const { access, refresh } = response.data

      await AsyncStorage.multiSet([
        [STORAGE_KEYS.ACCESS_TOKEN, access],
        [STORAGE_KEYS.REFRESH_TOKEN, refresh],
      ])

      return response.data
    } catch (error) {
      throw error
    }
  }

  async logout() {
    try {
      await AsyncStorage.multiRemove([STORAGE_KEYS.ACCESS_TOKEN, STORAGE_KEYS.REFRESH_TOKEN, STORAGE_KEYS.USER_DATA])
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
      return !!token
    } catch (error) {
      return false
    }
  }

  async getAccessToken(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  }

  async refreshToken() {
    try {
      const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
      if (!refreshToken) {
        throw new Error("No refresh token available")
      }

      const response = await apiService.post(API_ENDPOINTS.AUTH.REFRESH, {
        refresh: refreshToken,
      })

      const { access } = response.data
      await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access)

      return response.data
    } catch (error) {
      await this.logout()
      throw error
    }
  }
}

export default new AuthService()
