import { ThemeContext } from "@/styles/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { useContext } from "react";

export default function TabLayout() {
  const { theme } = useContext(ThemeContext);
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.primaryText,
        tabBarInactiveTintColor: theme.cardColor,
        headerStyle: {
          backgroundColor: theme.backgroundColor,
          borderBottomColor: theme.backgroundColor,
          borderBottomWidth: 2,
        },
        headerShown: true,
        sceneStyle: { backgroundColor: theme.backgroundColor },
        headerShadowVisible: false,
        headerTintColor: theme.primaryText,
        tabBarStyle: {
          backgroundColor: theme.backgroundColor,
          borderTopColor: theme.border,
          borderTopWidth: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => {
            return (
              <Ionicons
                name={focused ? "home-sharp" : "home-outline"}
                color={color}
                size={24}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color, focused }) => {
            return (
              <Ionicons
                name={focused ? "information-circle" : "invert-mode-outline"}
                color={color}
                size={24}
              />
            );
          },
        }}
      />
    </Tabs>
  );
}
