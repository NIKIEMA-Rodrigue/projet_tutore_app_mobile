import { View, StyleSheet, Text, Image } from "react-native"
import type { UserProfile } from "../../types/models"
import { getInitials } from "../../utils/helpers"
import { COLORS } from "../../constants/colors"

interface UserInfoProps {
  profile: UserProfile
}

export default function UserInfo({ profile }: UserInfoProps) {
  const initials = getInitials(profile.user.first_name || "", profile.user.last_name || "")

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {profile.avatar ? (
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.initials}>{initials || profile.user.username[0].toUpperCase()}</Text>
            </View>
          )}
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{profile.user.first_name || profile.user.username}</Text>
          <Text style={styles.userEmail}>{profile.user.email}</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Points</Text>
          <Text style={styles.statValue}>{profile.points}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Contributions</Text>
          <Text style={styles.statValue}>{profile.contributions_count}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Member Since</Text>
          <Text style={styles.statValue}>{new Date(profile.created_at).getFullYear()}</Text>
        </View>
      </View>

      {profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: COLORS.WHITE,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.PRIMARY,
    justifyContent: "center",
    alignItems: "center",
  },
  initials: {
    color: COLORS.WHITE,
    fontSize: 24,
    fontWeight: "700",
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.TEXT,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: COLORS.TEXT_LIGHT,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: COLORS.TEXT_LIGHT,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.PRIMARY,
  },
  bio: {
    fontSize: 14,
    color: COLORS.TEXT,
    lineHeight: 20,
  },
})
