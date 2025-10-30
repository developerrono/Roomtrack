import { Stack } from 'expo-router';

// Auth stack for Login/Register. Disable header for a clean look.
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Login/Register" }} />
    </Stack>
  );
}