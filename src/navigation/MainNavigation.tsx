import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AboutScreen from "../screens/AuthScreens/Splash";
import Splash from "../screens/AuthScreens/Splash";
import SignUp from "../screens/AuthScreens/SignUp";
import SignIn from "../screens/AuthScreens/SignIn";
import Home from "../screens/HomeScreens/Home";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Main" component={Splash} options={{ headerShown: false }} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="SignUp" component={SignUp} options={{ headerShown: false }}/>
        <Stack.Screen name='SignIn' component={SignIn} options={{headerShown : false}}/>
        <Stack.Screen name='Home' component={Home} options={{headerShown : false}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
