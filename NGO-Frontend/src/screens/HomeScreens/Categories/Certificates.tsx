import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const Certificates = () => {
  const navigation = useNavigation();
  
  // Sample certificates data
  const certificates = [
    {
      id: 1,
      title: 'Completion Certificate',
      date: '15 March 2024',
      type: 'Training Program'
    },
    {
      id: 2,
      title: 'Appreciation Certificate',
      date: '10 February 2024',
      type: 'Volunteer Service'
    },
    {
      id: 3,
      title: 'Participation Certificate',
      date: '25 January 2024',
      type: 'Workshop'
    },
    {
      id: 4,
      title: 'Recognition Certificate',
      date: '05 December 2023',
      type: 'Donation'
    }
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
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
              
                      <Text style={styles.headerTitle}>Certificates</Text>
                      <View style={{ width: 40 }}></View>
                    </View>
     
      <ScrollView 
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats */}
        <View style={styles.statsBox}>
          <Text style={styles.statsTitle}>Your Certificates</Text>
          <Text style={styles.statsCount}>{certificates.length}</Text>
          <Text style={styles.statsSubtitle}>Total earned</Text>
        </View>

        {/* Certificates List */}
        <View style={styles.listContainer}>
          {certificates.map(cert => (
            <View key={cert.id} style={styles.certificateItem}>
              <View>
                <Text style={styles.certificateTitle}>{cert.title}</Text>
                <Text style={styles.certificateType}>{cert.type}</Text>
                <Text style={styles.certificateDate}>Issued: {cert.date}</Text>
              </View>
              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>About Certificates</Text>
          <Text style={styles.infoText}>
            Certificates are issued for completed programs, donations, and volunteer services.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default Certificates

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
  certificateItem: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  certificateTitle: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.5%'),
  },
  certificateType: {
    fontSize: wp('3.5%'),
    color: '#28be99',
    marginBottom: hp('0.3%'),
  },
  certificateDate: {
    fontSize: wp('3.2%'),
    color: '#666',
  },
  viewButton: {
    backgroundColor: '#28be99',
    borderRadius: wp('2%'),
    paddingHorizontal: wp('6%'),
    paddingVertical: hp('1%'),
  },
  viewButtonText: {
    fontSize: wp('3.8%'),
    color: '#fff',
    fontWeight: '600',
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