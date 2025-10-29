import { IconSymbol } from "@/components/ui/icon-symbol";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { StyleSheet, TouchableOpacity, View, Text, Animated } from "react-native";
import React from 'react';

export default function ProfileScreen() {
  const { userEmail, logout } = useAuth();
  const { colors } = useTheme();
  const [fadeAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleLogout = () => {
    logout();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <View style={[styles.profileCard, { 
          backgroundColor: colors.cardBackground,
          borderColor: colors.border,
        }]}>
          <View style={[styles.iconContainer, { backgroundColor: colors.secondary + '20' }]}>
            <IconSymbol
              size={64}
              name="person.circle.fill"
              color={colors.secondary}
            />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Perfil
          </Text>

          <View style={[styles.infoSection, { borderColor: colors.border }]}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Email:
            </Text>
            <View style={[styles.emailBadge, { backgroundColor: colors.inputBackground, borderColor: colors.border }]}>
              <IconSymbol size={18} name="person.fill" color={colors.accent} />
              <Text style={[styles.email, { color: colors.primary }]}>
                {userEmail}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.logoutButton, { 
            backgroundColor: colors.error,
            shadowColor: colors.error,
          }]}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <IconSymbol
            size={24}
            name="rectangle.portrait.and.arrow.right"
            color="#fff"
          />
          <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
        </TouchableOpacity>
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
    alignItems: "center",
  },
  profileCard: {
    width: '100%',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  infoSection: {
    width: '100%',
    paddingTop: 24,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  emailBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    width: '100%',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
