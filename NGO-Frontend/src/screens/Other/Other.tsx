import { Image, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Other = () => {
  const navigation = useNavigation();
  const logout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          onPress: async () => {
            await AsyncStorage.removeItem("isLoggedIn");
            navigation.reset({
              index: 0,
              routes: [{ name: "SignIn" }],
            });
          },
        },
      ]
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Other Services</Text>
      </View>
      <View style={styles.otherContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('AboutNGO')} style={[
          styles.otherCard,
          styles.unreadNotification
        ]}>
          <Text style={styles.otherTitle} >About NGO</Text>
          <Image source={require('../../assets/icons/right-arrow.png')} style={{ width: 15, height: 15 }} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('OurTeams')} style={[
          styles.otherCard,
          styles.unreadNotification
        ]}>
          <Text style={styles.otherTitle}>Our Team</Text>
          <Image source={require('../../assets/icons/right-arrow.png')} style={{ width: 15, height: 15 }} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('PrivacyPolicy')} style={[
          styles.otherCard,
          styles.unreadNotification
        ]}>
          <Text style={styles.otherTitle}>Privacy policy</Text>
          <Image source={require('../../assets/icons/right-arrow.png')} style={{ width: 15, height: 15 }} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Terms')} style={[
          styles.otherCard,
          styles.unreadNotification
        ]}>
          <Text style={styles.otherTitle}>Terms & Conditions</Text>
          <Image source={require('../../assets/icons/right-arrow.png')} style={{ width: 15, height: 15 }} />
        </TouchableOpacity>
        <TouchableOpacity style={[
          styles.otherCard,
          styles.unreadNotification
        ]} onPress={logout}>
          <Text style={styles.otherTitle}>Logout</Text>
          <Image source={require('../../assets/icons/right-arrow.png')} style={{ width: 15, height: 15 }} />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Other;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    // borderBottomWidth: 1,
    // borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28be99ff',
  },
  otherContainer: {
    paddingHorizontal: 15
  },
  otherCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: '#28be99ff',
  },
  otherTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
})