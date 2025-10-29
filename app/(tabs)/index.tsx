import { IconSymbol } from "@/components/ui/icon-symbol";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const { userEmail } = useAuth();
  const { colors } = useTheme();
  const [fadeAnim] = React.useState(new Animated.Value(0));
  const [scaleAnim] = React.useState(new Animated.Value(0.9));

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View
        style={[
          styles.content,
          {
            backgroundColor: colors.cardBackground,
            borderColor: colors.border,
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.primary + "20" },
          ]}
        >
          <IconSymbol name="house.fill" size={48} color={colors.primary} />
        </View>

        <View style={styles.textContainer}>
          <View style={styles.welcomeHeader}>
            <Text style={[styles.title, { color: colors.text }]}>
              ¡Bienvenido!
            </Text>
            <View
              style={[styles.glowLine, { backgroundColor: colors.primary }]}
            />
          </View>

          <Text style={[styles.emailLabel, { color: colors.textSecondary }]}>
            Has iniciado sesión con:
          </Text>

          <View
            style={[
              styles.emailContainer,
              {
                backgroundColor: colors.inputBackground,
                borderColor: colors.border,
              },
            ]}
          >
            <IconSymbol name="person.fill" size={20} color={colors.accent} />
            <Text style={[styles.email, { color: colors.primary }]}>
              {userEmail}
            </Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  content: {
    width: "100%",
    maxWidth: 400,
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  textContainer: {
    width: "100%",
    alignItems: "center",
  },
  welcomeHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  glowLine: {
    width: 60,
    height: 4,
    borderRadius: 2,
  },
  emailLabel: {
    fontSize: 16,
    marginBottom: 12,
    opacity: 0.8,
  },
  emailContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    width: "100%",
  },
  email: {
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
  },
});
