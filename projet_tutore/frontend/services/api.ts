import axios, { type AxiosInstance, type AxiosError } from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { API_BASE_URL, REQUEST_TIMEOUT, STORAGE_KEYS } from "../constants/config"

class ApiService {
  private client: AxiosInstance
  private baseURL: string = API_BASE_URL

  constructor() {
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: REQUEST_TIMEOUT,
      headers: {
        "Content-Type": "application/json",
      },
    })

    // Add request interceptor to include token
    this.client.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error),
    )

    // Add response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest: any = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
            if (refreshToken) {
              const response = await this.client.post("/token/refresh/", {
                refresh: refreshToken,
              })

              const { access } = response.data
              await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access)

              originalRequest.headers.Authorization = `Bearer ${access}`
              return this.client(originalRequest)
            }
          } catch (refreshError) {
            // Token refresh failed, redirect to login
            await AsyncStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
            await AsyncStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
          }
        }

        return Promise.reject(error)
      },
    )
  }

  async get(url: string, config?: any) {
    return this.client.get(url, config)
  }

  async post(url: string, data?: any, config?: any) {
    return this.client.post(url, data, config)
  }

  async put(url: string, data?: any, config?: any) {
    return this.client.put(url, data, config)
  }

  async patch(url: string, data?: any, config?: any) {
    return this.client.patch(url, data, config)
  }

  async delete(url: string, config?: any) {
    return this.client.delete(url, config)
  }
}

export default new ApiService()
