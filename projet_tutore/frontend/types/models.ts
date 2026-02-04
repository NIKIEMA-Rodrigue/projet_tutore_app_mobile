export interface User {
  id: number
  username: string
  email: string
  first_name?: string
  last_name?: string
}

export interface UserProfile {
  id: number
  user: User
  bio?: string
  avatar?: string
  phone?: string
  address?: string
  city?: string
  points: number
  contributions_count: number
  latitude?: number
  longitude?: number
  created_at: string
}

export interface WasteCategory {
  id: number
  name: string
  description?: string
  icon: string
  color: string
  points_per_unit: number
}

export interface CollectionPoint {
  id: number
  name: string
  description?: string
  latitude: number
  longitude: number
  address: string
  city: string
  phone?: string
  email?: string
  operating_hours?: string
  categories: WasteCategory[]
  is_active: boolean
  distance?: number
}

export interface Contribution {
  id: number
  user: User
  collection_point: CollectionPoint
  waste_category: WasteCategory
  quantity: number
  description?: string
  photo?: string
  points_earned: number
  created_at: string
}

export interface Reward {
  id: number
  name: string
  description: string
  icon: string
  points_required: number
  image?: string
  is_active: boolean
}

export interface UserReward {
  id: number
  user: User
  reward: Reward
  is_redeemed: boolean
  redeemed_at?: string
  created_at: string
}

export interface Event {
  id: number
  title: string
  description: string
  collection_point: CollectionPoint
  event_date: string
  end_date?: string
  image?: string
  is_active: boolean
  created_at: string
}

export interface Notification {
  id: number
  user: number
  title: string
  message: string
  notification_type: "collection" | "event" | "reward" | "achievement" | "info"
  is_read: boolean
  created_at: string
}

export interface AuthResponse {
  access: string
  refresh: string
  user?: User
}
