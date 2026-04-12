import { Stack } from "expo-router";
import { UserProvider } from "../context/UserContext";
import { DeviceProvider } from "../context/DeviceContext";

export default function RootLayout() {
  return (
    <UserProvider>
      <DeviceProvider>
        <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
        <Stack.Screen name="admin/index" />
        <Stack.Screen name="user/index" />
        <Stack.Screen name="admin/users" />
        <Stack.Screen name="admin/devices" />
      </Stack>
    </DeviceProvider>
  </UserProvider>
);
}
