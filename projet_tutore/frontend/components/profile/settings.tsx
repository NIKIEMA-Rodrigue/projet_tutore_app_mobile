"use client"
import { View, StyleSheet, TouchableOpacity, Text, Alert } from "react-native"
import { useRouter } from "expo-router"
import authService from "../../services/auth"
import { COLORS } from "../../constants/colors"

export default function Settings() {
  const router = useRouter()

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Logout",
        onPress: async () => {
          await authService.logout()
          router.replace("/(auth)/login")
        },
      },
    ])
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
        <Text style={styles.settingLabel}>Logout</Text>
        <Text style={styles.settingIcon}>→</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.TEXT,
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.TEXT,
  },
  settingIcon: {
    fontSize: 18,
    color: COLORS.TEXT_LIGHT,
  },
})
