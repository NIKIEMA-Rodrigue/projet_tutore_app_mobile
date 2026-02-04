import { Tabs } from "expo-router"
import { StyleSheet } from "react-native"
import { COLORS } from "../../constants/colors"

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.PRIMARY,
        tabBarInactiveTintColor: COLORS.TEXT_LIGHT,
        headerStyle: styles.header,
        headerTintColor: COLORS.WHITE,
        headerTitleStyle: styles.headerTitle,
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarLabel: "Home",
        }}
      />
      <Tabs.Screen
        name="collection-points"
        options={{
          title: "Collection Points",
          tabBarLabel: "Points",
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: "Rewards",
          tabBarLabel: "Rewards",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarLabel: "Profile",
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.WHITE,
    borderTopColor: COLORS.BORDER,
    borderTopWidth: 1,
  },
  header: {
    backgroundColor: COLORS.PRIMARY,
  },
  headerTitle: {
    color: COLORS.WHITE,
    fontSize: 18,
    fontWeight: "600",
  },
})
