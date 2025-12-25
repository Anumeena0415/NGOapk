import { Image, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const AboutNGO = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Image
            source={require('../../assets/icons/back.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>About Us</Text>
        <View style={{ width: 40 }}></View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/about.jpg')}
              style={styles.logoImage}
            />
            <View style={styles.logoOverlay} />
          </View>

          <Text style={styles.heroTitle}>Orbosis Foundation</Text>
        </View>

        {/* Mission Section */}
        <View style={styles.missionSection}>
          <View style={styles.missionCard}>
            <Text style={styles.missionText}>
              Orbosis Foundation is a women empowerment NGO dedicated to uplifting underprivileged women and girls through education, skill development, and livelihood initiatives. Our focus is to create sustainable change by equipping women with the tools, knowledge, and confidence they need to lead independent and fulfilling lives.
            </Text>
          </View>
        </View>

        {/* --- NEW CONTENT ADDED BELOW --- */}

        {/* Focus Areas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Focus Areas</Text>
          <Text style={styles.sectionText}>• Providing access to quality education for girls in slum and rural communities.</Text>
          <Text style={styles.sectionText}>• Offering vocational training such as stitching, digital literacy & handicrafts.</Text>
          <Text style={styles.sectionText}>• Teaching financial literacy to help women manage money confidently.</Text>
        </View>

        {/* Impact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Impact</Text>
          <Text style={styles.sectionText}>
            Through our community-driven programs, we have helped hundreds of women develop skills, build confidence, and create a better future for themselves and their families. Our efforts continue to inspire change and encourage inclusive growth in underserved areas.
          </Text>
        </View>

        {/* Vision Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Vision</Text>
          <Text style={styles.sectionText}>
            To build a world where every woman—regardless of her background—has equal opportunities, freedom of choice, and the power to shape her own future. We strive to uplift communities through empowerment, education, and sustainable development.
          </Text>

          <View style={styles.highlightQuote}>
            <Text style={styles.quoteText}>
              "When a woman stands strong, her entire community thrives."
            </Text>
          </View>
        </View>



      </ScrollView>
    </View>
  )
}

export default AboutNGO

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
  scrollContent: {
    paddingBottom: hp('5%'),
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  logoContainer: {
    width: wp('40%'),
    height: wp('40%'),
    borderRadius: wp('20%'),
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('2%'),
    elevation: 5,
    shadowColor: '#28be99',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    borderWidth: 4,
    borderColor: '#fff',
  },
  logoImage: {
    width: '100%',
    height: '100%',
    borderRadius: wp('20%'),
  },
  logoOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: wp('20%'),
    backgroundColor: 'rgba(40, 190, 153, 0.1)',
  },
  heroTitle: {
    fontSize: wp('7%'),
    fontWeight: '800',
    color: '#1a5c4d',
    marginBottom: hp('1%'),
    textAlign: 'center',
  },
  missionSection: {
    paddingHorizontal: wp('3%'),
  },
  missionCard: {
    borderRadius: 16,
    padding: wp('3%'),
  },
  missionText: {
    fontSize: wp('4.2%'),
    lineHeight: wp('7%'),
    color: '#495057',
    marginBottom: hp('2%'),
  },
  highlightQuote: {
    backgroundColor: '#E8F6F3',
    borderLeftWidth: 4,
    borderLeftColor: '#28be99',
    padding: wp('4%'),
    borderRadius: 8,
    marginTop: hp('1%'),
  },
  quoteText: {
    fontSize: wp('4%'),
    fontStyle: 'italic',
    color: '#1a5c4d',
    fontWeight: '600',
    textAlign: 'center',
  },

  /* --- NEW STYLES ADDED FOR EXTRA CONTENT --- */
  section: {
    paddingHorizontal: wp('5%'),
    marginTop: hp('2.5%'),
  },
  sectionTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    color: '#28be99',
    marginBottom: hp('1%'),
  },
  sectionText: {
    fontSize: wp('4%'),
    lineHeight: wp('6.5%'),
    color: '#495057',
    marginBottom: hp('1%'),
  },
})
