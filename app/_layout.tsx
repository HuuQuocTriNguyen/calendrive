import "@/global.css"
import { tokenCache } from "@/libs/tokenCache"
import { ClerkProvider, useAuth, } from "@clerk/clerk-expo"
import { useFonts } from "expo-font"
import { Redirect, SplashScreen, Stack } from "expo-router"
import { useEffect } from "react"
import { Text, View } from "react-native"
SplashScreen.preventAutoHideAsync();

function InitialLayout() {
  const {
    isLoaded,
    isSignedIn,
  } = useAuth();

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="font-sans-semibold text-primary">
          Loading...
        </Text>
      </View>
    );
  }

  if (!isSignedIn) {
    return (
      <Redirect href="/(auth)/sign-in" />
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}

export default function RootLayout() {
  const [fontsLoaded] =
    useFonts({
      "sans-regular":
        require("../assets/fonts/PlusJakartaSans-Regular.ttf"),

      "sans-bold":
        require("../assets/fonts/PlusJakartaSans-Bold.ttf"),

      "sans-medium":
        require("../assets/fonts/PlusJakartaSans-Medium.ttf"),

      "sans-semibold":
        require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),

      "sans-extrabold":
        require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),

      "sans-light":
        require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ClerkProvider tokenCache={tokenCache}>
      <InitialLayout />
    </ClerkProvider>
  );
}