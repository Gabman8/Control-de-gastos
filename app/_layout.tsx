
import { Stack } from "expo-router";
import { BudgetProvider } from "../context/BudgetContent";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <BudgetProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }} />
      </BudgetProvider>
    </SafeAreaProvider>
  );
}
