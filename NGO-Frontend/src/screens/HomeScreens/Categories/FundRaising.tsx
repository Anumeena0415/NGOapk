import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const FundRaising = () => {
  const navigation = useNavigation();

  // Simple campaigns data
  const campaigns = [
    {
      id: 1,
      title: 'Clean Water Project',
      amount: '₹32,45,000',
      target: '₹50,00,000'
    },
    {
      id: 2,
      title: 'Digital Education',
      amount: '₹18,75,000',
      target: '₹25,00,000'
    },
    {
      id: 3,
      title: 'Healthcare Equipment',
      amount: '₹45,25,000',
      target: '₹75,00,000'
    },
    {
      id: 4,
      title: 'School Renovation',
      amount: '₹20,00,000',
      target: '₹20,00,000'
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

        <Text style={styles.headerTitle}>Fund Raising</Text>
        <View style={{ width: 40 }}></View>
      </View>

      <ScrollView
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Simple Stats */}
        <View style={styles.statsBox}>
          <Text style={styles.statsTitle}>Total Raised</Text>
          <Text style={styles.statsAmount}>₹2.45 Cr</Text>
          <Text style={styles.statsSubtitle}>From 12,345 donors</Text>
        </View>

        {/* Campaigns List */}
        <View style={styles.listContainer}>
          <Text style={styles.listTitle}>Active Campaigns</Text>

          {campaigns.map(campaign => (
            <View key={campaign.id} style={styles.campaignItem}>
              <View>
                <Text style={styles.campaignTitle}>{campaign.title}</Text>
                <Text style={styles.campaignAmount}>Raised: {campaign.amount}</Text>
                <Text style={styles.campaignTarget}>Target: {campaign.target}</Text>
              </View>
              <TouchableOpacity style={styles.donateButton}>
                <Text style={styles.donateButtonText}>Donate</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Info Section */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>About Fund Raising</Text>
          <Text style={styles.infoText}>
            Funds are raised for development projects. All donations are transparently tracked and utilized for public welfare.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default FundRaising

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
  statsAmount: {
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
  listTitle: {
    fontSize: wp('4.8%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('2%'),
  },
  campaignItem: {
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
  campaignTitle: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.5%'),
  },
  campaignAmount: {
    fontSize: wp('3.8%'),
    color: '#28be99',
    fontWeight: '500',
    marginBottom: hp('0.3%'),
  },
  campaignTarget: {
    fontSize: wp('3.5%'),
    color: '#666',
  },
  donateButton: {
    backgroundColor: '#28be99',
    borderRadius: wp('2%'),
    paddingHorizontal: wp('6%'),
    paddingVertical: hp('1%'),
  },
  donateButtonText: {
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