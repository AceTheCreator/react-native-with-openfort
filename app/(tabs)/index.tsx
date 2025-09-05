import { OAuthProvider, useGuestAuth, useOAuth } from "@openfort/react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Alert,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const { signUpGuest } = useGuestAuth();
  const { initOAuth, error } = useOAuth();

  const handleGuestLogin = async () => {
    try {
      await signUpGuest();
    } catch (err) {
      Alert.alert("Login Error", "Failed to login as guest. Please try again.");
    }
  };

  const handleOAuthLogin = async (provider: string) => {
    console.log(provider);
    try {
      await initOAuth({ provider: provider as OAuthProvider });
    } catch (err) {
      Alert.alert(
        "Login Error",
        `Failed to login with ${provider}. Please try again.`
      );
      console.error(`Error logging in with ${provider}:`, err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>🎲</Text>
            </View>
          </View>

          <Text style={styles.title}>Welcome to</Text>
          <Text style={styles.appName}>Openfort LuckyN</Text>
          <Text style={styles.subtitle}>
            Your Web3 gaming experience starts here
          </Text>
        </View>

        <View style={styles.authSection}>
          <TouchableOpacity
            style={styles.guestButton}
            onPress={handleGuestLogin}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#ff6b6b", "#ee5a52"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.guestButtonIcon}>👤</Text>
              <Text style={styles.primaryButtonText}>Continue as Guest</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.oauthContainer}>
            <TouchableOpacity
              style={styles.oauthButton}
              onPress={() => handleOAuthLogin("google")}
              activeOpacity={0.8}
            >
              <View style={styles.oauthButtonContent}>
                <Text style={styles.googleIcon}>📧</Text>
                <Text style={styles.oauthButtonText}>Continue with Google</Text>
              </View>
            </TouchableOpacity>
          </View>

          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>⚠️ {error.message}</Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  header: {
    alignItems: "center",
    marginTop: 60,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  logoText: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    marginBottom: 8,
    fontWeight: "300",
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#808080",
    textAlign: "center",
    lineHeight: 22,
  },

  authSection: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 40,
  },

  guestButton: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 32,
    elevation: 8,
    shadowColor: "#ff6b6b",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  guestButtonIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#000000",
  },
  dividerText: {
    color: "#000000",
    fontSize: 14,
    fontWeight: "500",
    marginHorizontal: 16,
    letterSpacing: 1,
  },

  oauthContainer: {
    gap: 16,
  },
  oauthButton: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  oauthButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  googleIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  oauthButtonText: {
    color: "#333333",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  errorContainer: {
    backgroundColor: "rgba(255, 59, 48, 0.1)",
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 59, 48, 0.3)",
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "500",
  },
});
