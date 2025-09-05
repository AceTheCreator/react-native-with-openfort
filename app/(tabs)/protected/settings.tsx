import { useOpenfort, useWallets } from "@openfort/react-native";
import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  const router = useRouter();
  const password = "test";
  const { logout } = useOpenfort();
  const { wallets, setActiveWallet, createWallet, activeWallet } = useWallets({
    onError: (error) => console.log("Wallet Error:", error),
  });

  function handleLogout() {
    logout();
    router.replace("/(tabs)");
  }

  function handleCreateWallet() {
    createWallet({
      recoveryPassword: password,
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.walletContainer}>
          <Text style={styles.walletSectionTitle}>
            {wallets.length > 0 ? "Available Wallets" : "No wallet available"}
          </Text>
          {wallets.map((w, i) => (
            <View key={w.address + i} style={styles.walletItem}>
              <Button
                title={`${w.address.slice(0, 6)}...${w.address.slice(-4)}`}
                disabled={activeWallet?.address === w.address}
                onPress={() =>
                  setActiveWallet({
                    address: w.address,
                    chainId: Number(43113),
                    recoveryPassword: password,
                    onSuccess: () => {
                      alert("Active wallet set to: " + w.address);
                    },
                    onError: (error) => {
                      alert("Error setting active wallet: " + error.message);
                    },
                  })
                }
              />

              {w.isConnecting && (
                <Text style={styles.connectingText}>Connecting...</Text>
              )}
            </View>
          ))}
          <TouchableOpacity
            style={styles.connectButton}
            onPress={handleCreateWallet}
          >
            <Text style={styles.connectButtonText}>Connect wallet</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.logoutContainer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <View style={styles.logoutButtonContent}>
            <Text style={styles.logoutText}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  walletContainer: {
    marginVertical: 40,
  },
  walletSectionTitle: {
    fontWeight: "bold",
    marginTop: 20,
    fontSize: 16,
  },
  walletItem: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
  connectingText: {
    color: "rgba(0,0,0,0.5)",
    fontSize: 12,
    fontStyle: "italic",
  },
  connectButton: {
    backgroundColor: "green",
    width: 120,
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  connectButtonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "500",
  },
  logoutContainer: {
    alignItems: "center",
    flex: 0.2,
  },
  logoutButton: {
    backgroundColor: "#fc3c2e",
    borderRadius: 12,
    overflow: "hidden",
    width: "100%",
    padding: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  logoutButtonContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  logoutText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 18,
  },
});
