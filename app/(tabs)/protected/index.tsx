import { useOpenfort, useWallets } from "@openfort/react-native";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NumberPreview } from "../../../components/Numbers";

export default function Game() {
  const { user } = useOpenfort();
  const [gameNumbers] = useState([7, 23, 91, 45, 8]);
  const { activeWallet } = useWallets();

  const handleNumberSelect = (isCorrect: boolean) => {
    handleNftMint();
    if (isCorrect) {
      Alert.alert("🎉 Hurray!", "You found the correct number!");
    } else {
      Alert.alert(
        "❌ Wrong!",
        "That's not the right position for your number. Try again!"
      );
    }
  };

  const handleNftMint = useCallback(async () => {
    try {
      if (!activeWallet) {
        alert("No active wallet selected");
        return;
      }

      // const response = await fetch("http://127.0.0.1:3110/api/mint", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({
      //     player: user?.id,
      //     address: activeWallet.address,
      //   }),
      // });
      // const data = await response.json();
      // if (!data.success || !data.tx) {
      //   alert("Failed to create transaction intent");
      // }

      // console.log(data);
      const messageToSign = `0x5d1a481ad1ea8efa97b06e36e91ba2d1c4982067e0551faebff13af4cd8ae03e`;

      const provider = await activeWallet.getProvider();

      const signature = await provider.request({
        method: "personal_sign",
        params: [messageToSign, activeWallet.address],
      });
      console.log("Signature:", signature);
    } catch (error) {
      console.log(error);
    }
  }, [activeWallet, user?.id]);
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
