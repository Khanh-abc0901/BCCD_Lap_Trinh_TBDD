import { Stack } from "expo-router";
import { UserProvider } from "../context/UserContext";

export default function RootLayout() {
  return (
    <UserProvider>
      <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
        <Stack.Screen name="admin/index" />
        <Stack.Screen name="user/index" />
        <Stack.Screen name="admin/users" />
      </Stack>
    </UserProvider>
  );
}
