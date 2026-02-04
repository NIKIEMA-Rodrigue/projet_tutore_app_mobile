export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8000/api"

export const API_ENDPOINTS = {
  AUTH: {
    TOKEN: "/token/",
    REFRESH: "/token/refresh/",
    REGISTER: "/register/",
  },
  PROFILE: {
    ME: "/profile/me/",
    UPDATE: "/profile/update_profile/",
  },
  CATEGORIES: "/categories/",
  COLLECTION_POINTS: {
    LIST: "/collection-points/",
    NEARBY: "/collection-points/nearby/",
  },
  CONTRIBUTIONS: {
    LIST: "/contributions/",
    CREATE: "/contributions/",
    STATS: "/contributions/stats/",
  },
  REWARDS: {
    LIST: "/rewards/",
    MY_REWARDS: "/rewards/my_rewards/",
  },
  USER_REWARDS: {
    LIST: "/user-rewards/",
    REDEEM: (id: number) => `/user-rewards/${id}/redeem/`,
  },
  EVENTS: {
    LIST: "/events/",
    UPCOMING: "/events/upcoming/",
  },
  NOTIFICATIONS: {
    LIST: "/notifications/",
    UNREAD: "/notifications/unread/",
    MARK_AS_READ: (id: number) => `/notifications/${id}/mark_as_read/`,
    MARK_ALL_AS_READ: "/notifications/mark_all_as_read/",
  },
}

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "@waste_app_access_token",
  REFRESH_TOKEN: "@waste_app_refresh_token",
  USER_DATA: "@waste_app_user_data",
}

export const REQUEST_TIMEOUT = 10000 // ms
