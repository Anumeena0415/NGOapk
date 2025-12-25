import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  TouchableOpacity,
  Easing,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SplashScreen = ({ navigation }) => {

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    startAnimations();
    checkLoginStatus();
  }, []);

  // Check login state
  const checkLoginStatus = async () => {
    try {
      const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');

      setTimeout(() => {
        if (isLoggedIn === 'true') {
          navigation.replace('MainTabs');      
        } else {
          navigation.replace('SignIn');    
        }
      }, 3000);
      
    } catch (error) {
      console.error('Error checking login:', error);
      navigation.replace('SignIn');
    }
  };

  const startAnimations = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSkip = () => {
    navigation.replace('SignIn');
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.mainContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>OF</Text>
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.ngoTitle}>Orbosis Foundation</Text>
          <Text style={styles.ngoSubtitle}>Making a Difference Together</Text>
        </View>

      
      </Animated.View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp('8%'),
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('4%'),
  },
  logoCircle: {
    width: wp('30%'),
    height: wp('30%'),
    borderRadius: wp('15%'),
    backgroundColor: '#28be99',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: wp('10%'),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: hp('6%'),
  },
  ngoTitle: {
    fontSize: wp('7%'),
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: hp('1%'),
  },
  ngoSubtitle: {
    fontSize: wp('4%'),
    color: '#666',
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#28be99',
    paddingVertical: hp('1.8%'),
    paddingHorizontal: wp('12%'),
    borderRadius: wp('3%'),
  },
  startButtonText: {
    fontSize: wp('4.2%'),
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
