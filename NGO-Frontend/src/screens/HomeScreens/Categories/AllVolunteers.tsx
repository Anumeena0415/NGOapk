import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const AllVolunteers = () => {
  const navigation = useNavigation();
  
  // Volunteers data
  const volunteers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      hours: '120',
      role: 'Field Volunteer'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      location: 'Delhi',
      hours: '85',
      role: 'Education Volunteer'
    },
    {
      id: 3,
      name: 'Amit Singh',
      location: 'Bangalore',
      hours: '150',
      role: 'Medical Volunteer'
    },
    {
      id: 4,
      name: 'Sunita Patel',
      location: 'Ahmedabad',
      hours: '95',
      role: 'Admin Volunteer'
    },
    {
      id: 5,
      name: 'Vikram Reddy',
      location: 'Hyderabad',
      hours: '110',
      role: 'Field Volunteer'
    },
    {
      id: 6,
      name: 'Neha Gupta',
      location: 'Pune',
      hours: '75',
      role: 'Education Volunteer'
    }
  ];

  return (
    <View style={styles.container}>
     <View style={styles.header}>
             <TouchableOpacity
               style={styles.backButton}
               onPress={() => navigation.goBack()}
             >
               <Image
                 source={require('../../../assets/icons/back.png')}
                 style={styles.backIcon}
               />
             </TouchableOpacity>
     
             <Text style={styles.headerTitle}>All Volunteers</Text>
             <View style={{ width: 40 }}></View>
           </View>

      <ScrollView 
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats */}
        <View style={styles.statsBox}>
          <Text style={styles.statsTitle}>Active Volunteers</Text>
          <Text style={styles.statsCount}>{volunteers.length}</Text>
          <Text style={styles.statsSubtitle}>Total volunteers</Text>
        </View>

        {/* Volunteers List */}
        <View style={styles.listContainer}>
          {volunteers.map(volunteer => (
            <View key={volunteer.id} style={styles.volunteerItem}>
              <View>
                <Text style={styles.volunteerName}>{volunteer.name}</Text>
                <Text style={styles.volunteerLocation}>{volunteer.location}</Text>
                <View style={styles.detailsRow}>
                  <Text style={styles.volunteerHours}>{volunteer.hours} hours</Text>
                  <Text style={styles.volunteerRole}>{volunteer.role}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>About Volunteers</Text>
          <Text style={styles.infoText}>
            Our volunteers contribute their time and skills to support various community projects and initiatives.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default AllVolunteers

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: '#fff',
    },
    header: {
      width: '100%',
      paddingVertical: hp('2%'),
      paddingHorizontal: wp('4%'),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    backButton: {
      width: wp('8%'),
      height: wp('8%'),
      borderRadius: wp('4%'),
      backgroundColor: '#F2F2F2',
      justifyContent: 'center',
      alignItems: 'center',
    },
    backIcon: {
      width: '60%',
      height: '60%',
      tintColor: '#111',
    },
  
    headerTitle: {
      fontSize: wp('5.5%'),
      fontWeight: '700',
      color: '#28be99',
    },
  mainContainer: {
    flex: 1,
    paddingHorizontal: wp('4%'),
  },
  statsBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: wp('3%'),
    padding: wp('5%'),
    marginTop: hp('3%'),
    marginBottom: hp('3%'),
    alignItems: 'center',
  },
  statsTitle: {
    fontSize: wp('4%'),
    color: '#666',
    marginBottom: hp('0.5%'),
  },
  statsCount: {
    fontSize: wp('7%'),
    fontWeight: '700',
    color: '#28be99',
    marginBottom: hp('0.5%'),
  },
  statsSubtitle: {
    fontSize: wp('3.5%'),
    color: '#666',
  },
  listContainer: {
    marginBottom: hp('3%'),
  },
  volunteerItem: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  volunteerName: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.5%'),
  },
  volunteerLocation: {
    fontSize: wp('3.5%'),
    color: '#666',
    marginBottom: hp('1%'),
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  volunteerHours: {
    fontSize: wp('3.5%'),
    color: '#28be99',
    fontWeight: '500',
  },
  volunteerRole: {
    fontSize: wp('3.2%'),
    color: '#666',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.3%'),
    borderRadius: wp('1%'),
  },
  infoBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: wp('3%'),
    padding: wp('5%'),
    marginBottom: hp('3%'),
  },
  infoTitle: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('1%'),
  },
  infoText: {
    fontSize: wp('3.8%'),
    color: '#666',
    lineHeight: hp('2.8%'),
  },
});