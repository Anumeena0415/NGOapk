import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Image } from "react-native";

import Home from "../screens/HomeScreens/HomeScreen/Home";
import Notification from "../screens/Notification/Notification";
import Feedback from "../screens/Feedback/Feedback";
import UserProfile from "../screens/UserProfile/UserProfile";
import Other from "../screens/Other/Other";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#28be99",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "#fff",
          paddingVertical: 2,
          height: 60,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={require("../assets/icons/home.png")}
              style={{ width: 23, height: 23, tintColor: color }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Notification"
        component={Notification}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={require("../assets/icons/notification.png")}
              style={{ width: 23, height: 23, tintColor: color }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Feedback"
        component={Feedback}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={require("../assets/icons/review.png")}
              style={{ width: 23, height: 23, tintColor: color }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={UserProfile}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={require("../assets/icons/user.png")}
              style={{ width: 23, height: 23, tintColor: color }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Other"
        component={Other}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={require("../assets/icons/other.png")}
              style={{ width: 21, height: 21, tintColor: color }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
