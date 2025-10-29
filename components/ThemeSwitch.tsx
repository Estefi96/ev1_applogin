import { useTheme } from "@/contexts/ThemeContext";
import React from "react";
import { Animated, StyleSheet, TouchableOpacity } from "react-native";
import { IconSymbol } from "./ui/icon-symbol";

export function ThemeSwitch() {
  const { theme, toggleTheme, colors } = useTheme();
  const [animation] = React.useState(
    new Animated.Value(theme === "dark" ? 1 : 0)
  );

  React.useEffect(() => {
    Animated.timing(animation, {
      toValue: theme === "dark" ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [theme, animation]);

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 32],
  });

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.primary, colors.secondary],
  });

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.border }]}
      onPress={toggleTheme}
      activeOpacity={0.8}
    >
      <Animated.View style={[styles.track, { backgroundColor }]}>
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [{ translateX }],
              backgroundColor: colors.cardBackground,
            },
          ]}
        >
          <IconSymbol
            name={theme === "dark" ? "moon.fill" : "sun.max.fill"}
            size={18}
            color={theme === "dark" ? colors.secondary : colors.primary}
          />
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 64,
    height: 34,
    borderRadius: 17,
    padding: 2,
  },
  track: {
    flex: 1,
    borderRadius: 15,
    justifyContent: "center",
  },
  thumb: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
