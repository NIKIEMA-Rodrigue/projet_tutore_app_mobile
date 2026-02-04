"use client"
import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
import RegisterForm from "../../components/auth/register-form"
import { COLORS } from "../../constants/colors"

export default function RegisterScreen() {
  const router = useRouter()

  const handleNavigateToLogin = () => {
    router.back()
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <RegisterForm onSuccess={() => router.replace("/(app)/home")} />
        <View style={styles.loginLink}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={handleNavigateToLogin}>
            <Text style={styles.loginButton}>Sign in</Text>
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
  loginLink: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  loginText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
  },
  loginButton: {
    color: COLORS.PRIMARY,
    fontSize: 14,
    fontWeight: "600",
  },
})
