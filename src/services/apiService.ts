const API_BASE_URL = "http://wastesegregation.runasp.net/api/notification";

export async function registerFCMToken(token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/Register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Token: token,
      }),
    });

    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(`Error registering FCM token: ${responseText}`);
    }

    console.log("FCM token registered:", responseText);

    return true;
  } catch (error) {
    console.log("Error registering FCM token:", error);
    return false;
  }
}
