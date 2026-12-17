const API_BASE_URL = "http://wastesegregation.runasp.net/api/";

export async function registerFCMToken(token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}notification/Register`, {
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

export type SmartBinData = {
  recyclableBinFillLevel: number;
  nonRecyclableBinFillLevel: number;
  recyclableWasteCount: number;
  nonRecyclableWasteCount: number;
};

export async function getLatestSmartBinData(): Promise<SmartBinData> {
  const response = await fetch(`${API_BASE_URL}smartbindata/latest`);

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(
      `Failed to get latest smart bin data: ${response.status} ${responseText}`,
    );
  }

  return JSON.parse(responseText);
}
