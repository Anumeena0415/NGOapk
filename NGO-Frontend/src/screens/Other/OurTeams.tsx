import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Swiper from 'react-native-swiper';

const OurTeams = () => {
  const navigation = useNavigation();

  // Leadership Team Data
  const leadershipTeam = [
    {
      id: 1,
      name: 'Pooja Satankar',
      role: 'CEO & Founder',
      department: 'Leads the overall vision, operations, and direction of Orbosis Foundation.',
      image: require('../../assets/images/pooja.jpg'),
    },
    {
      id: 2,
      name: 'Pooja Mogal',
      role: 'COO',
      department: 'Oversees daily operations, program implementation, and coordination.',
      image: require('../../assets/images/Pooja-mongal.jpg'),
    },
    {
      id: 3,
      name: 'Shruti Agrawal',
      role: 'CFO',
      department: 'Manages finances, budgeting, and transparency in all processes.',
      image: require('../../assets/images/Shruti-Agrawal.jpg'),
    },
    {
      id: 4,
      name: 'Reetu Agrawal',
      role: 'CMO',
      department: 'Handles branding, social media, and public outreach campaigns.',
      image: require('../../assets/images/Reetu.jpg'),
    },
    {
      id: 5,
      name: 'Prabhat Agrawal',
      role: 'CTO',
      department: 'Leads digital transformation, website development, and tech initiatives.',
      image: require('../../assets/images/prabhat.jpg'),
    },
  ];

  // Managing Team Data
  const managingTeam = [
    {
      id: 1,
      name: 'Ruchi Verma',
      role: 'HR & Volunteer Head',
      department: 'Managing human resources and volunteer coordination',
      image: require('../../assets/images/people.png'),
    },
    {
      id: 2,
      name: 'Pranita Ji',
      role: 'Program Manager',
      department: 'Overseeing program implementation and management',
      image: require('../../assets/images/people.png'),
    },
    {
      id: 3,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },
     {
      id: 4,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },
     {
      id: 5,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },
     {
      id: 6,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },
     {
      id: 7,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },

     {
      id: 8,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },
     {
      id: 9,
      name: 'Utkarsh',
      role: 'Fundraising & Donor Relations Officer',
      department: 'Managing fundraising activities and donor relationships',
      image: require('../../assets/images/people.png'),
    },
  ];

  // Single Team Member Card
  const LeaderShipTeam = ({ member }) => (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Image source={member.image} style={styles.avatarImage} />
      </View>
      <Text style={styles.memberName}>{member.name}</Text>
      <Text style={styles.memberRole}>{member.role}</Text>
      <Text style={styles.memberDepartment}>{member.department}</Text>
    </View>
  );

  const ManagingTeam = ({ member }) => (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Image source={member.image} style={[styles.avatarImage,{tintColor : '#28be99',width : '70%',height : '70%',alignSelf : 'center'}]} />
      </View>
      <Text style={styles.memberName}>{member.name}</Text>
      <Text style={styles.memberRole}>{member.role}</Text>
      <Text style={styles.memberDepartment}>{member.department}</Text>
    </View>
  );

  // Swiper with 2 Cards per Slide
  const LeadershipTeamSwiper = ({ title, data }) => {
    const slides = [];
    const chunkSize = 1;

    for (let i = 0; i < data.length; i += chunkSize) {
      slides.push(data.slice(i, i + chunkSize));
    }

    return (
      <View style={styles.swiperContainer}>
        <Text style={styles.sectionTitle}>{title}</Text>

        <Swiper
          style={styles.swiper}
          showsButtons={false}
          autoplay
          autoplayTimeout={3}
          showsPagination
          dotColor="#E0E0E0"
          activeDotColor="#28be99"
          paginationStyle={styles.paginationStyle}
        >
          {slides.map((slide, index) => (
            <View key={index} style={styles.slideRow}>
              {slide.map((member) => (
                <LeaderShipTeam key={member.id} member={member} />
              ))}
            </View>
          ))}
        </Swiper>
      </View>
    );
  };

  const ManagingTeamSwiper = ({ title, data }) => {
    const slides = [];
    const chunkSize = 1;

    for (let i = 0; i < data.length; i += chunkSize) {
      slides.push(data.slice(i, i + chunkSize));
    }

    return (
      <View style={styles.swiperContainer}>
        <Text style={styles.sectionTitle}>{title}</Text>

        <Swiper
          style={styles.swiper}
          showsButtons={false}
          autoplay
          autoplayTimeout={3}
          showsPagination
          dotColor="#E0E0E0"
          activeDotColor="#28be99"
          paginationStyle={styles.paginationStyle}
        >
          {slides.map((slide, index) => (
            <View key={index} style={styles.slideRow}>
              {slide.map((member) => (
                <ManagingTeam key={member.id} member={member} />
              ))}
            </View>
          ))}
        </Swiper>
      </View>
    );
  };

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
     
             <Text style={styles.headerTitle}>Our Team</Text>
             <View style={{ width: 40 }}></View>
           </View>

      {/* Main Content */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <LeadershipTeamSwiper title="Leadership Team" data={leadershipTeam} />
        <ManagingTeamSwiper title="Managing Team" data={managingTeam} />
      </ScrollView>
    </View>
  );
};

export default OurTeams;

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
    paddingBottom: hp('8%'),
  },

  swiperContainer: {
    marginVertical: hp('2%'),
  },

  sectionTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    color: '#1a1a1a',
    alignSelf: 'center',
    marginBottom: hp('1%'),
  },

  swiper: {
    height: hp('32%'),
  },

  slideRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: hp('1%'),
  },

  card: {
    width: wp('80%'),
    backgroundColor: '#fff',
    borderRadius: wp('4%'),
    padding: wp('5%'),
    alignItems: 'center',
    elevation: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },

  avatar: {
    width: wp('22%'),
    height: wp('22%'),
    borderRadius: wp('11%'),
    overflow: 'hidden',
    marginBottom: hp('1.5%'),
    borderWidth: 2,
    borderColor: '#28be99',
    alignItems : 'center',
    justifyContent : 'center'
  },

  avatarImage: {
    width: '100%',
    height: '100%',
  },

  memberName: {
    fontSize: wp('4%'),
    fontWeight: '700',
    textAlign: 'center',
  },

  memberRole: {
    fontSize: wp('3.5%'),
    color: '#28be99',
    fontWeight: '600',
    marginVertical: hp('0.5%'),
    textAlign: 'center',
  },

  memberDepartment: {
    fontSize: wp('3%'),
    color: '#666',
    textAlign: 'center',
  },

  paginationStyle: {
    bottom: hp('1%'),
  },

  footer: {
    marginTop: hp('2%'),
    paddingHorizontal: wp('6%'),
    alignItems: 'center',
  },

  footerText: {
    fontSize: wp('4%'),
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
