"use client"

import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
import LoginForm from "../../components/auth/login-form"
import { COLORS } from "../../constants/colors"

export default function LoginScreen() {
  const router = useRouter()

  const handleNavigateToRegister = () => {
    router.push("/(auth)/register")
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <LoginForm onSuccess={() => router.replace("/(app)/home")} />
        <View style={styles.registerLink}>
          <Text style={styles.registerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleNavigateToRegister}>
            <Text style={styles.registerButton}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    justifyContent: "center",
  },
  registerLink: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  registerText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
  },
  registerButton: {
    color: COLORS.PRIMARY,
    fontSize: 14,
    fontWeight: "600",
  },
})
