import { Stack } from "expo-router";
import { AuthContextProvider } from "../contexts/authContext";
import { BodyMetricContextProvider } from "../contexts/bodyMetricContext";

export default function RootLayout() {
  return (
    <AuthContextProvider>
      <BodyMetricContextProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="register/index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="login/index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="editdata/index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="start/start"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="start/trainingInProgress"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="start/finish"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="hydration/[hydrationId]"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="hydration/settings"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="registerActivity/index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="addActivity/index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="dashboard/index"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="bodyMetrics/informationPage"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="bodyMetrics/index"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="bodyMetrics/bodyMetricList"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="bodyMetrics/textInputsMetrics"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="bodyMetrics/[bodyMetricId]"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
        </Stack>
      </BodyMetricContextProvider>
    </AuthContextProvider>
  );
}
