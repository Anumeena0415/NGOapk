import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'

const OngoingProjects = () => {
  const navigation = useNavigation();
  
  // Sample projects data
  const projects = [
    {
      id: 1,
      name: 'Clean Water Initiative',
      location: 'Rural Maharashtra',
      progress: 65,
      startDate: 'Jan 2024',
      endDate: 'Jun 2024'
    },
    {
      id: 2,
      name: 'Digital Education Program',
      location: 'Urban Centers',
      progress: 40,
      startDate: 'Feb 2024',
      endDate: 'Aug 2024'
    },
    {
      id: 3,
      name: 'Healthcare Outreach',
      location: 'Remote Villages',
      progress: 80,
      startDate: 'Dec 2023',
      endDate: 'May 2024'
    },
    {
      id: 4,
      name: 'Skill Development Center',
      location: 'City Hub',
      progress: 25,
      startDate: 'Mar 2024',
      endDate: 'Sep 2024'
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
     
             <Text style={styles.headerTitle}>Ongoing Projects</Text>
             <View style={{ width: 40 }}></View>
           </View>

      <ScrollView 
        style={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats */}
        <View style={styles.statsBox}>
          <Text style={styles.statsTitle}>Active Projects</Text>
          <Text style={styles.statsCount}>{projects.length}</Text>
          <Text style={styles.statsSubtitle}>Currently running</Text>
        </View>

        {/* Projects List */}
        <View style={styles.listContainer}>
          {projects.map(project => (
            <View key={project.id} style={styles.projectItem}>
              <View>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectLocation}>{project.location}</Text>
                <Text style={styles.projectDates}>{project.startDate} - {project.endDate}</Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${project.progress}%` }]} />
                  </View>
                  <Text style={styles.progressText}>{project.progress}%</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>About Projects</Text>
          <Text style={styles.infoText}>
            These are active development projects currently being implemented across different locations.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default OngoingProjects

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
  projectItem: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  projectName: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: hp('0.5%'),
  },
  projectLocation: {
    fontSize: wp('3.5%'),
    color: '#666',
    marginBottom: hp('0.5%'),
  },
  projectDates: {
    fontSize: wp('3.2%'),
    color: '#28be99',
    marginBottom: hp('1%'),
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: hp('0.8%'),
    backgroundColor: '#f0f0f0',
    borderRadius: wp('0.4%'),
    marginRight: wp('3%'),
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#28be99',
    borderRadius: wp('0.4%'),
  },
  progressText: {
    fontSize: wp('3.5%'),
    color: '#28be99',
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