import { Stack } from "expo-router";
import { useEffect } from "react";
import { registerForPushNotificationsAsync } from "../services/notificationService";
import { ThemeProvider } from "../styles/ThemeContext";

export default function RootLayout() {
  useEffect(() => {
    async function setupNotifications() {
      const token = await registerForPushNotificationsAsync();

      console.log("FCM TOKEN:", token);
    }

    setupNotifications();
  }, []);

  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="tabs" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
