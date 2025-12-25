import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Terms = () => {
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

        <Text style={styles.headerTitle}>Terms & Conditions</Text>

        {/* Dummy View for alignment */}
        <View style={{ width: wp('8%') }} />
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Section 1 */}
        <View style={styles.card}>
          <Text style={styles.heading}>1. Acceptance of Terms</Text>
          <Text style={styles.description}>
            By accessing and using Orbosis Foundation's services, you accept and agree to be bound by the terms and provision of this agreement.
          </Text>
        </View>

        {/* Section 2 */}
        <View style={styles.card}>
          <Text style={styles.heading}>2. Volunteer Responsibilities</Text>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>Maintain confidentiality of beneficiary information</Text>
          </View>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>Attend scheduled training sessions and activities</Text>
          </View>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>Represent the organization with integrity</Text>
          </View>

          <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.description}>Follow safety guidelines and protocols</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>3. Code of Conduct</Text>
          <Text style={styles.description}>
           All volunteers and members must adhere to our code of conduct, which includes respect for all individuals, non-discrimination, and professional behavior.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>4. Limitation of Liability</Text>
          <Text style={styles.description}>
           Orbosis Foundation shall not be liable for any indirect, incidental, special, consequential, or punitive damages.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>5. Contact Information</Text>
          <Text style={styles.description}>
            For questions about these terms, please contact us at info@orbosis.org
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default Terms;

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
    paddingHorizontal: wp('5%'),
    paddingVertical : wp('4%'),
    borderRadius: 12,
    marginBottom: hp('1%'),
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
