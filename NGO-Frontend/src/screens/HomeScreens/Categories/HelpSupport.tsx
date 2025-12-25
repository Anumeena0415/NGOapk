import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const HelpSupport = () => {
  const navigation = useNavigation();
  
  // FAQ data
  const faqs = [
    {
      id: 1,
      question: 'How to donate to a project?',
      answer: 'Go to Fund Raising section, select a project and click Donate button.'
    },
    {
      id: 2,
      question: 'How to track my donation?',
      answer: 'Your donation history is available in your profile section.'
    },
    {
      id: 3,
      question: 'How to get certificates?',
      answer: 'Certificates are automatically issued after completing programs.'
    },
    {
      id: 4,
      question: 'How to contact support?',
      answer: 'Use the contact form below or email us at support@org.com'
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

        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }}></View>
      </View>

      <ScrollView 
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Help */}
        <View style={styles.statsBox}>
          <Text style={styles.statsTitle}>Need Help?</Text>
          <Text style={styles.helpText}>We're here to assist you</Text>
        </View>

        {/* FAQ Section */}
        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          {faqs.map(faq => (
            <View key={faq.id} style={styles.faqItem}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </View>
          ))}
        </View>

        {/* Contact Options */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Contact Options</Text>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactType}>Email</Text>
            <Text style={styles.contactValue}>support@org.com</Text>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactType}>Phone</Text>
            <Text style={styles.contactValue}>+91 12345 67890</Text>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactType}>Hours</Text>
            <Text style={styles.contactValue}>Mon-Fri, 9AM-6PM</Text>
          </View>
        </View>

        {/* Contact Form */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Send Message</Text>
          
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactButtonText}>Contact Us</Text>
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Need Immediate Help?</Text>
          <Text style={styles.infoText}>
            For urgent matters, please call our helpline directly.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default HelpSupport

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
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.5%'),
  },
  helpText: {
    fontSize: wp('3.8%'),
    color: '#666',
  },
  listContainer: {
    marginBottom: hp('3%'),
  },
  sectionTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('2%'),
  },
  faqItem: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  faqQuestion: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('1%'),
  },
  faqAnswer: {
    fontSize: wp('3.8%'),
    color: '#666',
    lineHeight: hp('2.5%'),
  },
  contactSection: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('3%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  contactItem: {
    marginBottom: hp('2%'),
  },
  contactType: {
    fontSize: wp('3.8%'),
    color: '#666',
    marginBottom: hp('0.3%'),
  },
  contactValue: {
    fontSize: wp('4%'),
    color: '#28be99',
    fontWeight: '500',
  },
  formSection: {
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
  },
  contactButtonText: {
    fontSize: wp('4%'),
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