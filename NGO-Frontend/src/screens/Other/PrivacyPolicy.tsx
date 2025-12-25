import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const PrivacyPolicy = () => {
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

        <Text style={styles.headerTitle}>Privacy Policy</Text>

        {/* Dummy View for alignment */}
        <View style={{ width: wp('8%') }} />
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Section 1 */}
        <View style={styles.card}>
          <Text style={styles.heading}>1. Information We Collect</Text>
          <Text style={styles.description}>
            We collect information you provide directly to us, such as when you register
            as a volunteer, apply for membership, or contact us.
          </Text>
        </View>

        {/* Section 2 */}
        <View style={styles.card}>
          <Text style={styles.heading}>2. How We Use Your Information</Text>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>To provide and maintain our services</Text>
          </View>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>To communicate with you about programs and opportunities</Text>
          </View>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>To improve our services and develop new ones</Text>
          </View>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>To comply with legal obligations</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>3. Information Sharing</Text>
          <Text style={styles.description}>
            We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>4. Data Security</Text>
          <Text style={styles.description}>
           We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>5. Your Rights</Text>
          <Text style={styles.description}>
            You have the right to access, update, or delete your personal information. Contact us at info@orbosis.org to exercise these rights.
          </Text>
        </View>

          <View style={styles.card}>
          <Text style={styles.heading}>6. Contact Us</Text>
          <Text style={styles.description}>
            If you have questions about this Privacy Policy, please contact us at info@orbosis.org
          </Text>
        </View>

      </ScrollView>
    </View>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },

  header: {
    width: '100%',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('4%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },

  backButton: {
    width: wp('9%'),
    height: wp('9%'),
    borderRadius: wp('4.5%'),
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backIcon: {
    width: '55%',
    height: '55%',
    tintColor: '#333',
  },

  headerTitle: {
    fontSize: wp('5.5%'),
    fontWeight: '700',
    color: '#28be99',
  },

  scrollContent: {
    padding: wp('4%'),
    paddingBottom: hp('8%'),
  },

  card: {
    backgroundColor: '#fff',
    padding: wp('4%'),
    borderRadius: 12,
    marginBottom: hp('1%'),
    // elevation: 2,
  },

  heading: {
    fontSize: wp('4.6%'),
    fontWeight: '700',
    color: '#222',
    marginBottom: hp('1%'),
  },

  description: {
    fontSize: wp('3.8%'),
    color: '#555',
    lineHeight: 22,
  },

  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: hp('0.8%'),
  },

  bulletDot: {
    width: 8,
    height: 8,
    backgroundColor: '#28be99',
    marginTop: 6,
    borderRadius: 4,
    marginRight: 8,
  },
});
