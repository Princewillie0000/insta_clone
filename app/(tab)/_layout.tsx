import { Foundation, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import React from "react";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarInactiveBackgroundColor: "black",
        tabBarActiveBackgroundColor: "gray",
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "red",
        headerShown: false,
        tabBarShowLabel: false,
        lazy: true,
        tabBarStyle: {
          borderTopWidth: 0,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Foundation name="home" size={28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="account-circle" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
