import { OpenfortProvider, RecoveryMethod } from "@openfort/react-native";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import Constants from "expo-constants";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <OpenfortProvider
      publishableKey={Constants.expoConfig?.extra?.openfortPublishableKey}
      walletConfig={{
        shieldPublishableKey:
          Constants.expoConfig?.extra?.openfortShieldPublishableKey,

        recoveryMethod: RecoveryMethod.PASSWORD,
        shieldEncryptionKey:
          Constants.expoConfig?.extra?.openfortShieldEncryptionKey,
      }}
      supportedChains={[
        {
          id: 43113,
          name: "Avalanche Fuji",
          nativeCurrency: {
            name: "Avalanche",
            symbol: "AVAX",
            decimals: 18,
          },
          rpcUrls: {
            default: {
              http: ["https://api.avax-test.network/ext/bc/C/rpc"],
            },
          },
        },
      ]}
    >
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </OpenfortProvider>
  );
}
