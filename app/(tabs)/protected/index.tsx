import { useOpenfort, useWallets } from "@openfort/react-native";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NumberPreview } from "../../../components/Numbers";

export default function Index() {
  const { user } = useOpenfort();
  const [gameNumbers] = useState([7, 23, 91, 45, 8]);
  const { activeWallet } = useWallets();

  const handleNumberSelect = (isCorrect: boolean) => {
    if (isCorrect) {
      Alert.alert("🎉 Hurray!", "You found the correct number!");
    } else {
      Alert.alert(
        "❌ Wrong!",
        "That's not the right position for your number. Try again!"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome!</Text>
        </View>
        <Text>{user?.id}</Text>
        <View style={styles.numberContainer}>
          {activeWallet ? (
            <NumberPreview
              numbers={gameNumbers}
              onNumberSelect={handleNumberSelect}
            />
          ) : (
            <View style={styles.noWalletContainer}>
              <View style={styles.noWalletIconContainer}>
                <Text style={styles.noWalletIcon}>🎯</Text>
              </View>
              <Text style={styles.noWalletTitle}>Wallet Required</Text>
              <Text style={styles.noWalletMessage}>
                Connect your wallet to start playing the Lucky Number game!
              </Text>
              <Text style={styles.noWalletHint}>
                Go to Settings to connect your wallet
              </Text>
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
    paddingHorizontal: 10,
  },
  content: {
    flex: 1,
  },
  header: {
    padding: 0,
    margin: 0,
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  user: {
    fontSize: 14,
    fontWeight: "bold",
  },
  numberContainer: {
    marginVertical: 50,
  },
  // New styles for no-wallet message
  noWalletContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    marginHorizontal: 16,
  },
  noWalletIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  noWalletIcon: {
    fontSize: 40,
  },
  noWalletTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  noWalletMessage: {
    fontSize: 16,
    color: "black",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 16,
  },
  noWalletHint: {
    fontSize: 14,
    color: "black",
    textAlign: "center",
    fontStyle: "italic",
  },
});
