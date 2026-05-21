import Button from "@/Components/Button";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, router } from "expo-router";
import { getAuth, signOut } from "firebase/auth";
import { View } from "react-native";

export default function TabsLayout() {
  const auth = getAuth();

  auth.onAuthStateChanged((user) => {
    if (!user) router.replace("/");
  });

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#a1a6ed",

        headerStyle: {
          backgroundColor: "#214067",
        },

        headerShadowVisible: false,

        headerTintColor: "#fff",

        tabBarStyle: {
          backgroundColor: "#214067",
        },

        headerRight: () => (
          <View style={{ marginRight: 10 }}>
            <Button label="Sair" theme="red" onPress={() => signOut(auth)} />
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: "Página inicial",

          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              color={color}
              size={24}
            />
          ),

          headerLeft: () => <></>,
        }}
      />

      <Tabs.Screen
        name="local-to-do"
        options={{
          headerTitle: "Tarefas Local",

          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "checkmark-circle" : "checkmark-circle-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="cloud-to-do"
        options={{
          headerTitle: "Tarefas na Nuvem",

          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "cloud-sharp" : "cloud-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="about"
        options={{
          headerTitle: "Sobre",

          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={
                focused ? "information-circle" : "information-circle-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
