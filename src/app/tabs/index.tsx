import { ThemeContext } from "@/styles/ThemeContext";
import { fontSizes } from "@/styles/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

function InfoBoard({ theme }: { theme: any }) {
  const styles = getStyles(theme);
  return (
    <>
      <Text style={[styles.text, { fontSize: fontSizes.xl }]}>
        Bin Fill Level
      </Text>
      <View style={[styles.infoBoard, styles.border, { padding: 16 }]}>
        {/* <Text style={styles.text}>Smart Bin Tracker Board</Text> */}
        <View style={{ flexDirection: "row" }}>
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
            }}
          >
            <View style={[styles.bar1]}></View>
            <View style={[styles.bar2]}></View>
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

function AdditionalInfos({ theme }: { theme: any }) {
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
          <Text style={{ color: theme.primaryText }}>6</Text>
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
          <Text style={{ color: theme.primaryText }}>14</Text>
        </View>
      </View>
    </>
  );
}

export default function Index() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <InfoBoard theme={theme} />
      <AdditionalInfos theme={theme} />
    </View>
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
      height: 200,
      backgroundColor: theme.recyclableBarColor,
    },
    bar2: {
      width: 50,
      height: 200,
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
