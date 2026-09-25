import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

import { registerFCMToken } from "./apiService";

export async function registerForPushNotificationsAsync() {
  console.log("===== NOTIFICATION DEBUG =====");

  console.log("Device.isDevice:", Device.isDevice);
  console.log("Platform:", Platform.OS);

  console.log("==============================");

  if (!Device.isDevice) {
    console.log("Push notifications require a physical device.");
    return null;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();

    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    console.log("Notification permission was not granted.");
    return null;
  }

  // Get the native FCM token
  const devicePushToken = await Notifications.getDevicePushTokenAsync();

  const token = devicePushToken.data;

  console.log("=================================");
  console.log("FCM DEVICE TOKEN:");
  console.log(token);
  console.log("=================================");

  // Send token to ASP.NET API
  const registered = await registerFCMToken(token);

  if (!registered) {
    console.log("Failed to register FCM token with API.");
    return null;
  }

  console.log("FCM token successfully registered with API.");

  return token;
}
