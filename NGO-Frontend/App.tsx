import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View ,Text} from 'react-native';
import AppNavigator from './src/navigation/MainNavigation';

function App() {
  return (
   <AppNavigator/>
  );
}  
   
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
   
export default App;
    