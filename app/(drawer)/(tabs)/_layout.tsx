import Button from "@/Components/Button";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, router } from "expo-router";
import { getAuth, signOut } from "firebase/auth";
import { View, Image } from "react-native";

export default function TabsLayout() {
  const auth = getAuth();

  auth.onAuthStateChanged((user) => {
    if (!user) router.replace("/");
  });

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        headerTitle: () => (
          <Image
            source={require("../../../assets/images/logo.jpg")}
            style={{
              width: 45,
              height: 45,
              borderRadius: 25,
            }}
          />
        ),

        headerStyle: {
          backgroundColor: "#004add",
        },

        headerTintColor: "#fff",

        headerShadowVisible: false,

        tabBarStyle: {
          backgroundColor: "#004add",
        },

      }}
    >

      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={
                focused
                  ? "home-sharp"
                  : "home-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="about"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={
                focused
                  ? "people"
                  : "people-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="Agendamento"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={
                focused
                  ? "cart"
                  : "cart-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="feedback"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={
                focused
                  ? "information-circle"
                  : "information-circle-outline"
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