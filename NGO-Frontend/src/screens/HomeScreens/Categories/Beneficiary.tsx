import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const Beneficiary = () => {
  const navigation = useNavigation();
  
  // Dummy beneficiary data
  const beneficiaries = [
    {
      id: 1,
      name: 'Rahul Sharma',
      age: 32,
      location: 'Mumbai, Maharashtra',
      supportType: 'Medical Support',
      amount: '₹25,000',
      status: 'Active',
      avatarColor: '#4A90E2'
    },
    {
      id: 2,
      name: 'Priya Patel',
      age: 28,
      location: 'Ahmedabad, Gujarat',
      supportType: 'Education Support',
      amount: '₹18,000',
      status: 'Completed',
      avatarColor: '#E84855'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      age: 45,
      location: 'Delhi, NCR',
      supportType: 'Livelihood Support',
      amount: '₹35,000',
      status: 'Active',
      avatarColor: '#28be99'
    },
    {
      id: 4,
      name: 'Sunita Devi',
      age: 52,
      location: 'Patna, Bihar',
      supportType: 'Medical Support',
      amount: '₹42,000',
      status: 'Active',
      avatarColor: '#FF9F1C'
    },
    {
      id: 5,
      name: 'Rajesh Verma',
      age: 38,
      location: 'Lucknow, UP',
      supportType: 'Educational Support',
      amount: '₹15,000',
      status: 'Completed',
      avatarColor: '#9B5DE5'
    },
    {
      id: 6,
      name: 'Meena Kumari',
      age: 29,
      location: 'Jaipur, Rajasthan',
      supportType: 'Skill Development',
      amount: '₹22,000',
      status: 'Active',
      avatarColor: '#00BBF9'
    }
  ];

  // Dummy stats
  const stats = {
    totalBeneficiaries: '156',
    activeCases: '89',
    totalAmount: '₹42.5L',
    completedCases: '67'
  };

  const renderAvatar = (beneficiary) => {
    const initials = beneficiary.name.split(' ').map(n => n[0]).join('');
    return (
      <View style={[styles.avatar, { backgroundColor: beneficiary.avatarColor }]}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
    );
  };

  const BeneficiaryCard = ({ beneficiary }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        {renderAvatar(beneficiary)}
        <View style={styles.beneficiaryInfo}>
          <Text style={styles.beneficiaryName}>{beneficiary.name}</Text>
          <Text style={styles.beneficiaryAge}>Age: {beneficiary.age}</Text>
        </View>
        <View style={[styles.statusBadge, 
          { backgroundColor: beneficiary.status === 'Active' ? '#E8F5E9' : '#FFF3E0' }
        ]}>
          <Text style={[styles.statusText, 
            { color: beneficiary.status === 'Active' ? '#2E7D32' : '#EF6C00' }
          ]}>
            {beneficiary.status}
          </Text>
        </View>
      </View>
      
      <View style={styles.cardBody}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Location:</Text>
          <Text style={styles.detailValue}>{beneficiary.location}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Support Type:</Text>
          <Text style={styles.detailValue}>{beneficiary.supportType}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Amount:</Text>
          <Text style={styles.amountValue}>{beneficiary.amount}</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.viewButton}>
        <Text style={styles.viewButtonText}>View Details</Text>
      </TouchableOpacity>
    </View>
  );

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
         
                 <Text style={styles.headerTitle}>Beneficiary</Text>
                 <View style={{ width: 40 }}></View>
               </View>

      <ScrollView 
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <Text style={styles.statsTitle}>Impact Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.totalBeneficiaries}</Text>
              <Text style={styles.statLabel}>Total Beneficiaries</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.activeCases}</Text>
              <Text style={styles.statLabel}>Active Cases</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.totalAmount}</Text>
              <Text style={styles.statLabel}>Total Amount</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.completedCases}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* Beneficiary List */}
        <View style={styles.listContainer}>
          <Text style={styles.listTitle}>Recent Beneficiaries</Text>
          
          {beneficiaries.map(beneficiary => (
            <BeneficiaryCard key={beneficiary.id} beneficiary={beneficiary} />
          ))}
        </View>

        {/* Footer Note */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Making a difference, one life at a time
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default Beneficiary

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
  },
  statsContainer: {
    paddingHorizontal: wp('4%'),
    paddingTop: hp('3%'),
    paddingBottom: hp('2%'),
  },
  statsTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('2%'),
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: wp('44%'),
    backgroundColor: '#F8F9FA',
    borderRadius: wp('3%'),
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('4%'),
    marginBottom: hp('2%'),
    alignItems: 'center',
  },
  statNumber: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: '#28be99',
    marginBottom: hp('0.5%'),
  },
  statLabel: {
    fontSize: wp('3.2%'),
    color: '#666',
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: wp('4%'),
    paddingBottom: hp('4%'),
  },
  listTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('2%'),
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  avatar: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  avatarText: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#fff',
  },
  beneficiaryInfo: {
    flex: 1,
  },
  beneficiaryName: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.3%'),
  },
  beneficiaryAge: {
    fontSize: wp('3.5%'),
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    borderRadius: wp('2%'),
  },
  statusText: {
    fontSize: wp('3%'),
    fontWeight: '500',
  },
  cardBody: {
    marginBottom: hp('2%'),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('1%'),
  },
  detailLabel: {
    fontSize: wp('3.8%'),
    color: '#666',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: wp('3.8%'),
    color: '#1a1a1a',
    fontWeight: '400',
  },
  amountValue: {
    fontSize: wp('4%'),
    color: '#28be99',
    fontWeight: '600',
  },
  viewButton: {
    backgroundColor: '#28be99',
    borderRadius: wp('3%'),
    paddingVertical: hp('1.2%'),
    alignItems: 'center',
  },
  viewButtonText: {
    fontSize: wp('3.8%'),
    color: '#fff',
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: wp('4%'),
    paddingBottom: hp('4%'),
    alignItems: 'center',
  },
  footerText: {
    fontSize: wp('3.8%'),
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});