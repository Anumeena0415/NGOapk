import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import AboutScreen from "../screens/AuthScreens/Splash";
import Splash from "../screens/AuthScreens/Splash";
import SignUp from "../screens/AuthScreens/SignUp";
import SignIn from "../screens/AuthScreens/SignIn";
import Home from "../screens/HomeScreens/HomeScreen/Home";
import TabNavigation from "./TabNavigation";
import DonationForm from "../screens/HomeScreens/HomeScreen/DonationForm";
import VolunteerForm from "../screens/HomeScreens/HomeScreen/VolunteerForm";
import PrivacyPolicy from "../screens/Other/PrivacyPolicy";
import Terms from "../screens/Other/Terms";
import OurTeams from "../screens/Other/OurTeams";
import AboutNGO from "../screens/Other/AboutNGO";
import Donation from "../screens/HomeScreens/Categories/Donation";
import Beneficiary from "../screens/HomeScreens/Categories/Beneficiary";
import FundRaising from "../screens/HomeScreens/Categories/FundRaising";
import Certificates from "../screens/HomeScreens/Categories/Certificates";
import Announcement from "../screens/HomeScreens/Categories/Announcement";
import OngoingProjects from "../screens/HomeScreens/Categories/OngoingProjects";
import HelpSupport from "../screens/HomeScreens/Categories/HelpSupport";
import AllVolunteers from "../screens/HomeScreens/Categories/AllVolunteers";
import MoreAbout from "../screens/HomeScreens/Categories/MoreAbout";
import VolunteerScreen from "../screens/HomeScreens/Categories/VolunteerScreen";
import CampaignScreen from "../screens/HomeScreens/Categories/CampaignScreen";
import EventScreen from "../screens/HomeScreens/Categories/EventScreen";
import VolunteerDashboard from "../screens/HomeScreens/HomeScreen/VolunteerDashboard";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  // 🔵 Check login status from AsyncStorage
  useEffect(() => {
    const checkLoginStatus = async () => {
      const value = await AsyncStorage.getItem("isLoggedIn");
      setIsLoggedIn(value === "true"); // convert to true/false
    };
    checkLoginStatus();
  }, []);

  // Wait while checking login status
  if (isLoggedIn === null) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* Splash FIRST always */}
        <Stack.Screen name="Splash" component={Splash} />

        {/* Auth Screens */}
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="SignUp" component={SignUp} />

        {/* Main App */}
        <Stack.Screen name="MainTabs" component={TabNavigation} />
        <Stack.Screen name="DonationForm" component={DonationForm} />
        <Stack.Screen name="VolunteerForm" component={VolunteerForm} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
        <Stack.Screen name="Terms" component={Terms} />
        <Stack.Screen name="AboutNGO" component={AboutNGO} />
        <Stack.Screen name="OurTeams" component={OurTeams} />
        <Stack.Screen name="Donation" component={Donation} />
        <Stack.Screen name="VolunteerScreen" component={VolunteerScreen} />
        <Stack.Screen name="Beneficiary" component={Beneficiary} />
        <Stack.Screen name="FundRaising" component={FundRaising} />
        <Stack.Screen name="Certificates" component={Certificates} />
        <Stack.Screen name="Announcement" component={Announcement} />
        <Stack.Screen name="OngoingProjects" component={OngoingProjects} />
        <Stack.Screen name="HelpSupport" component={HelpSupport} />
        <Stack.Screen name="AllVolunteer" component={AllVolunteers} />
        <Stack.Screen name="MoreAbout" component={MoreAbout} />
        <Stack.Screen name="CampaignScreen" component={CampaignScreen} />
        <Stack.Screen name="EventScreen" component={EventScreen} />
        <Stack.Screen name='VolunteerDashboard' component={VolunteerDashboard}/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
