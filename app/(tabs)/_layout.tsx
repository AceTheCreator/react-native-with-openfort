import { useOpenfort } from "@openfort/react-native";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";

export default function AppLayout() {
  const { user } = useOpenfort();
  const [isAuth, setIsAuth] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      setIsAuth(true);
    }
  }, [user]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Public routes */}
      <Stack.Protected guard={!user}>
        <Stack.Screen name="index" />
      </Stack.Protected>

      {/* Protected routes */}
      <Stack.Protected guard={isAuth}>
        <Stack.Screen name="protected" />
      </Stack.Protected>
    </Stack>
  );
}
