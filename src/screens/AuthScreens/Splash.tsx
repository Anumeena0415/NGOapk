import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  Dimensions,
  TouchableOpacity,
  Image,
  Easing,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } 
from 'react-native-responsive-screen';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const heartBeatAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const textSlideAnim = useRef(new Animated.Value(50)).current;
  
  // Multiple hands/helping elements animation
  const handAnim1 = useRef(new Animated.Value(0)).current;
  const handAnim2 = useRef(new Animated.Value(0)).current;
  const handAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    startAnimations();
    
    const timer = setTimeout(() => {
      navigation.replace('SignUp');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  const startAnimations = () => {
    // Heartbeat animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(heartBeatAnim, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(heartBeatAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ])
    ).start();

    // Main entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 20,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(textSlideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.5)),
      }),
      
      // Progress animation
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 5000,
        useNativeDriver: false,
      }),
      
      // Helping hands animations
      Animated.stagger(200, [
        Animated.timing(handAnim1, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.back(1.5)),
        }),
        Animated.timing(handAnim2, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.back(1.5)),
        }),
        Animated.timing(handAnim3, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.back(1.5)),
        }),
      ]),
    ]).start();
  };

  const handleSkip = () => {
    navigation.replace('SignUp');
  };

  return (
    <SafeAreaView style={{flex : 1}}>
    <ScrollView style={styles.container}>
      <Animated.View
        style={[
          styles.mainContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={{alignItems : 'center',justifyContent : 'center',flex : 1}}>
            {/* NGO Logo/Icon */}
        <View style={styles.logoContainer}>
          <Animated.View
            style={[
              styles.logoCircle,
              {
                transform: [{ scale: heartBeatAnim }],
              },
            ]}
          >
            <View style={styles.logoInner}>
              <Text style={styles.logoText}>OF</Text>
            </View>
            
            {/* Helping Hands Animation */}
            <Animated.View
              style={[
                styles.helpingHand,
                styles.hand1,
                {
                  opacity: handAnim1,
                  transform: [
                    { scale: handAnim1 },
                    { rotate: handAnim1.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg']
                    })}
                  ],
                },
              ]}
            >
              <Text style={styles.handIcon}>🤝</Text>
            </Animated.View>
            
            <Animated.View
              style={[
                styles.helpingHand,
                styles.hand2,
                {
                  opacity: handAnim2,
                  transform: [
                    { scale: handAnim2 },
                    { rotate: handAnim2.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '-360deg']
                    })}
                  ],
                },
              ]}
            >
              <Text style={styles.handIcon}>❤️</Text>
            </Animated.View>
            
            <Animated.View
              style={[
                styles.helpingHand,
                styles.hand3,
                {
                  opacity: handAnim3,
                  transform: [
                    { scale: handAnim3 },
                    { rotate: handAnim3.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg']
                    })}
                  ],
                },
              ]}
            >
              <Text style={styles.handIcon}>🌍</Text>
            </Animated.View>
          </Animated.View>
        </View>

        {/* NGO Title and Tagline */}
        <Animated.View
          style={[
            styles.titleContainer,
            {
              transform: [{ translateY: textSlideAnim }],
            },
          ]}
        >
          <Text style={styles.ngoTitle}>Orbosis Foundation</Text>
          <Text style={styles.ngoSubtitle}>
            Non-Profit Organization
          </Text>
          
         
        </Animated.View>

        {/* Interactive Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSkip}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>
          
       
          
          <TouchableOpacity
            style={styles.infoButton}
            onPress={() => Alert.alert('Visit www.orbosisfoundation.org/ for more information')}
          >
            <Text style={styles.infoButtonText}>
               Learn About Our Work
            </Text>
          </TouchableOpacity>
        </View>
        </View>
      </Animated.View>
    </ScrollView>
    </SafeAreaView>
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
    paddingVertical : hp('20%')
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#2E7D32', // NGO green color
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#1B5E20',
  },
  logoText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#2E7D32',
    letterSpacing: 1,
  },
  helpingHand: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hand1: {
    top: -10,
    right: -10,
    backgroundColor: '#FF7043', // Coral color
  },
  hand2: {
    bottom: -10,
    left: -10,
    backgroundColor: '#29B6F6', // Light blue
  },
  hand3: {
    bottom: -10,
    right: -10,
    backgroundColor: '#66BB6A', // Light green
  },
  handIcon: {
    fontSize: 24,
  },
  titleContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop : 30,
  },
  ngoTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1B5E20',
    textAlign: 'center',
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  ngoSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    fontWeight: '600',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    backgroundColor: '#FF7043',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    width: '70%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF7043',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  infoButton: {
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#29B6F6',
  },
  infoButtonText: {
    color: '#29B6F6',
    fontSize: 13,
    fontWeight: '500',
  },
});