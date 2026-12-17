import { getLatestSmartBinData } from "@/services/apiService";
import { ThemeContext } from "@/styles/ThemeContext";
import { fontSizes } from "@/styles/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Notifications from "expo-notifications";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

// const recyclable_api_url = "";
// const nonrecyclable_api_url = "";

function InfoBoard({
  theme,
  recyclableFillLevel,
  nonRecyclableFillLevel,
}: {
  theme: any;
  recyclableFillLevel: number;
  nonRecyclableFillLevel: number;
}) {
  const styles = getStyles(theme);
  const MAX_BAR_HEIGHT = 200;
  const recyclableBarHeight = recyclableFillLevel * 2;
  const nonrecyclableBarHeight = nonRecyclableFillLevel * 2;

  return (
    <>
      <Text style={[styles.text, { fontSize: fontSizes.xl }]}>
        Bin Fill Level
      </Text>
      <View style={[styles.infoBoard, styles.border, { padding: 16 }]}>
        {/* <Text style={styles.text}>Smart Bin Tracker Board</Text> */}
        <View style={{ flexDirection: "row", height: "100%" }}>
          <View
            style={{ flexDirection: "column", justifyContent: "space-between" }}
          >
            <Text style={[styles.subtext]}>-100%</Text>
            <Text style={[styles.subtext]}>-50% </Text>
            <Text style={[styles.subtext]}>-0% </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              flex: 1,
              alignItems: "flex-end",
              height: "100%",
            }}
          >
            <View style={[styles.bar1, { height: recyclableBarHeight }]}></View>
            <View
              style={[styles.bar2, { height: nonrecyclableBarHeight }]}
            ></View>
          </View>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
          <Text style={[styles.subtext, { marginLeft: 30 }]}>Recyclable</Text>
          <Text style={[styles.subtext]}>Non-Recyclable</Text>
        </View>
      </View>
    </>
  );
}

function AdditionalInfos({
  theme,
  recyclableCount,
  nonRecyclableCount,
}: {
  theme: any;
  recyclableCount: number;
  nonRecyclableCount: number;
}) {
  const styles = getStyles(theme);

  return (
    <>
      {/* // <View style={{ flex: 1, marginTop: 16, width: 325 }}>
      //   <TouchableOpacity style={[styles.btn, styles.border]}>
      //     <Text style={[styles.text]}>See More Info</Text>
      //   </TouchableOpacity>
      // </View> */}

      <Text
        style={{
          color: theme.primaryText,
          fontSize: fontSizes.base,
          marginBottom: 8,
        }}
      >
        Current Waste Counts
      </Text>
      <View>
        <View
          style={[
            styles.rectInfo,
            {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            },
          ]}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="thumbs-up-outline"
              size={25}
              color={theme.primaryText}
            ></Ionicons>
            <Text style={{ marginLeft: 16, color: theme.primaryText }}>
              Recyclable
            </Text>
          </View>
          <Text style={{ color: theme.primaryText }}>{recyclableCount}</Text>
        </View>
        <View
          style={[
            styles.rectInfo,
            {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            },
          ]}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="thumbs-down-outline"
              size={25}
              color={theme.primaryText}
            ></Ionicons>
            <Text style={{ marginLeft: 16, color: theme.primaryText }}>
              Non-Recyclable
            </Text>
          </View>
          <Text style={{ color: theme.primaryText }}>{nonRecyclableCount}</Text>
        </View>
      </View>
    </>
  );
}

// const loadDashBoardData = async () => {
//   try {
//     const data = await getLatestSmartBinData();

//     setRecyclableFillLevel(data.recyclableFillLevel);
//     setNonRecyclableFillLevel(data.nonrecyclablefillLevel);

//     setRecyclableCount(data.recyclablewastecount);
//     setNonRecyclableCount(data.nonrecyclablewastecount);
//   } catch (error) {
//     console.log("Failed to load dashboard data: ", error);
//   }
// };

export default function Index() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const [recyclableFillLevel, setRecyclableFillLevel] = useState(0);
  const [nonRecyclableFillLevel, setNonRecyclableFillLevel] = useState(0);

  const [recyclableCount, setRecyclableCount] = useState(0);
  const [nonRecyclableCount, setNonRecyclableCount] = useState(0);

  const [refreshing, setRefreshing] = useState(false);

  const loadDashBoardData = useCallback(async () => {
    try {
      const data = await getLatestSmartBinData();

      console.log("Smart Bin Data: ", data);

      setRecyclableFillLevel(data.recyclableBinFillLevel);
      setNonRecyclableFillLevel(data.nonRecyclableBinFillLevel);

      setRecyclableCount(data.recyclableWasteCount);
      setNonRecyclableCount(data.nonRecyclableWasteCount);
    } catch (error) {
      console.log("Failed to load dashboard data:", error);
    }
  }, []);

  useEffect(() => {
    loadDashBoardData();
  }, [loadDashBoardData]);

  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log("Notification received:", notification);

        loadDashBoardData();
      },
    );

    return () => {
      subscription.remove();
    };
  }, [loadDashBoardData]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await loadDashBoardData();
    } finally {
      setRefreshing(false);
    }
  }, [loadDashBoardData]);

  return (
    // <View style={styles.container}>
    //   <InfoBoard
    //     theme={theme}
    //     recyclableFillLevel={recyclableFillLevel}
    //     nonRecyclableFillLevel={nonRecyclableFillLevel}
    //   />
    //   <AdditionalInfos
    //     theme={theme}
    //     recyclableCount={recyclableCount}
    //     nonRecyclableCount={nonRecyclableCount}
    //   />
    // </View>
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <InfoBoard
        theme={theme}
        recyclableFillLevel={recyclableFillLevel}
        nonRecyclableFillLevel={nonRecyclableFillLevel}
      />
      <AdditionalInfos
        theme={theme}
        recyclableCount={recyclableCount}
        nonRecyclableCount={nonRecyclableCount}
      />
    </ScrollView>
  );
}

const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.backgroundColor,
      alignItems: "center",
      justifyContent: "center",
    },
    text: {
      color: theme.primaryText,
      fontSize: fontSizes.base,
      fontFamily: "sans-serif",
    },
    subtext: {
      color: theme.primaryText,
      fontSize: fontSizes.xs,
      fontFamily: "sans-serif",
    },
    button: {
      fontSize: 20,
      textDecorationLine: "underline",
      color: theme.primaryText,
    },
    brutalistShadow: {
      width: 300,
      height: 300,
      borderRadius: 12,
      backgroundColor: theme.border || "#000000",
    },
    border: {
      borderWidth: 2,
      borderColor: theme.border,
      borderRadius: 2.5,

      // transform: [{ translateX: -6 }, { translateY: -6 }],
    },
    infoBoard: {
      width: 325,
      height: 250,
      backgroundColor: theme.cardColor,
      marginBottom: 16,
    },
    bar1: {
      width: 50,
      // height: 200,
      backgroundColor: theme.recyclableBarColor,
    },
    bar2: {
      width: 50,
      // height: 200,
      backgroundColor: theme.nonRecyclableBarColor,
    },
    btn: {
      backgroundColor: theme.backgroundColor,
      width: 325,
      height: 50,
      padding: 8,
      justifyContent: "center",
      alignItems: "center",
    },
    iconColor: {
      color: theme.primaryText,
    },
    rectInfo: {
      width: 325,
      height: 50,
      flexDirection: "row",
      justifyContent: "space-between",
      backgroundColor: theme.cardColor,
      marginBottom: 16,
      padding: 8,
    },
  });
