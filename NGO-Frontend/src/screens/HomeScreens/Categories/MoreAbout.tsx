import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const MoreAbout = () => {
  const navigation = useNavigation();
  
  // About sections
  const aboutSections = [
    {
      id: 1,
      title: 'Our Mission',
      content: 'To empower women through education, skills, and opportunities so they can live with dignity and independence.'
    },
    {
      id: 2,
      title: 'Our Vision',
      content: 'A society where every woman has the right to learn, work, and lead a life of respect.'
    },
    {
      id: 3,
      title: 'Our Impact',
      content: 'Empower a woman, and you empower an entire generation.'
    },
    {
      id: 4,
      title: 'Our Work',
      content: 'We work across education, healthcare, environment, and community development sectors.'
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
        <Text style={styles.headerTitle}>More About</Text>
        <View style={{ width: 40 }}></View>
      </View>

      <ScrollView 
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro */}
        <View style={styles.introBox}>
          <Text style={styles.introTitle}>About Us</Text>
          <Text style={styles.introText}>
            Learn more about our organization, mission, and values.
          </Text>
        </View>

        {/* About Sections */}
        <View style={styles.listContainer}>
          {aboutSections.map(section => (
            <View key={section.id} style={styles.sectionItem}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionContent}>{section.content}</Text>
            </View>
          ))}
        </View>
        {/* Quick Facts */}
        <View style={styles.factsSection}>
          <Text style={styles.sectionHeader}>Quick Facts</Text>
          
          <View style={styles.factItem}>
            <Text style={styles.factLabel}>Founded</Text>
            <Text style={styles.factValue}>2018</Text>
          </View>
          
          <View style={styles.factItem}>
            <Text style={styles.factLabel}>Projects</Text>
            <Text style={styles.factValue}>50+</Text>
          </View>
          
          <View style={styles.factItem}>
            <Text style={styles.factLabel}>Communities</Text>
            <Text style={styles.factValue}>100+</Text>
          </View>
          
          <View style={styles.factItem}>
            <Text style={styles.factLabel}>Volunteers</Text>
            <Text style={styles.factValue}>500+</Text>
          </View>
        </View>

        {/* Contact Info */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionHeader}>Get in Touch</Text>
          
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactButtonText}>Contact Us</Text>
          </TouchableOpacity>
          
          <Text style={styles.contactInfo}>
            Email: info@organization.com{'\n'}
            Phone: +91 12345 67890
          </Text>
        </View>

        {/* Final Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Thank you for your interest in our work. Together, we can create lasting change.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default MoreAbout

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
  introBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: wp('3%'),
    padding: wp('5%'),
    marginTop: hp('3%'),
    marginBottom: hp('3%'),
    alignItems: 'center',
  },
  introTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('1%'),
  },
  introText: {
    fontSize: wp('3.8%'),
    color: '#666',
    textAlign: 'center',
    lineHeight: hp('2.8%'),
  },
  listContainer: {
    marginBottom: hp('3%'),
  },
  sectionItem: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#28be99',
    marginBottom: hp('1%'),
  },
  sectionContent: {
    fontSize: wp('3.8%'),
    color: '#666',
    lineHeight: hp('2.5%'),
  },
  factsSection: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('3%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  sectionHeader: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('2%'),
  },
  factItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
    paddingBottom: hp('1%'),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  factLabel: {
    fontSize: wp('3.8%'),
    color: '#666',
  },
  factValue: {
    fontSize: wp('4%'),
    color: '#28be99',
    fontWeight: '600',
  },
  contactSection: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('3%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
    alignItems: 'center',
  },
  contactButton: {
    backgroundColor: '#28be99',
    borderRadius: wp('3%'),
    paddingHorizontal: wp('8%'),
    paddingVertical: hp('1.5%'),
    marginBottom: hp('2%'),
  },
  contactButtonText: {
    fontSize: wp('4%'),
    color: '#fff',
    fontWeight: '600',
  },
  contactInfo: {
    fontSize: wp('3.5%'),
    color: '#666',
    textAlign: 'center',
    lineHeight: hp('2.5%'),
  },
  infoBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: wp('3%'),
    padding: wp('5%'),
    marginBottom: hp('3%'),
  },
  infoText: {
    fontSize: wp('3.8%'),
    color: '#666',
    textAlign: 'center',
    lineHeight: hp('2.8%'),
    fontStyle: 'italic',
  },
});