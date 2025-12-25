import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const Announcement = () => {
  const navigation = useNavigation();

  // Sample announcements data
  const announcements = [
    {
      id: 1,
      title: 'New Training Program',
      date: '15 April 2024',
      description: 'Join our new training program starting next month.'
    },
    {
      id: 2,
      title: 'Office Holiday',
      date: '10 April 2024',
      description: 'Office will remain closed on 14th April.'
    },
    {
      id: 3,
      title: 'Monthly Meeting',
      date: '05 April 2024',
      description: 'Monthly review meeting scheduled for 20th April.'
    },
    {
      id: 4,
      title: 'New Initiative Launch',
      date: '01 April 2024',
      description: 'Launching new community initiative from May 2024.'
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

        <Text style={styles.headerTitle}>Announcement</Text>
        <View style={{ width: 40 }}></View>
      </View>

      <ScrollView
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats */}
        <View style={styles.statsBox}>
          <Text style={styles.statsTitle}>Recent Announcements</Text>
          <Text style={styles.statsCount}>{announcements.length}</Text>
          <Text style={styles.statsSubtitle}>Total announcements</Text>
        </View>

        {/* Announcements List */}
        <View style={styles.listContainer}>
          {announcements.map(announcement => (
            <View key={announcement.id} style={styles.announcementItem}>
              <View>
                <Text style={styles.announcementTitle}>{announcement.title}</Text>
                <Text style={styles.announcementDate}>{announcement.date}</Text>
                <Text style={styles.announcementDescription}>{announcement.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>About Announcements</Text>
          <Text style={styles.infoText}>
            Important updates, events, and news will be posted here regularly.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default Announcement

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
  announcementItem: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  announcementTitle: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.5%'),
  },
  announcementDate: {
    fontSize: wp('3.2%'),
    color: '#28be99',
    marginBottom: hp('1%'),
  },
  announcementDescription: {
    fontSize: wp('3.8%'),
    color: '#666',
    lineHeight: hp('2.5%'),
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