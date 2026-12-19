import { StyleSheet } from "react-native";
import { Colors } from "../constants/theme";

export const tabsStyles = StyleSheet.create({
  tabBar: {
    height: 65,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: Colors.surface,
    borderTopColor: Colors.border,
    elevation: 8,
  },

  tabBarLabel: {
    fontSize: 11,
    fontWeight: "600",
  },
});
