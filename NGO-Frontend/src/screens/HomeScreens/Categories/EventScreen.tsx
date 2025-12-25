import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  category: 'workshop' | 'fundraiser' | 'awareness' | 'volunteer';
  status: 'upcoming' | 'ongoing' | 'completed';
  participants: number;
  maxParticipants: number;
}

const EventScreen = () => {
  const navigation = useNavigation();
  const [events, setEvents] = useState<Event[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Dummy event data
  const dummyEvents: Event[] = [
    {
      id: '1',
      title: 'Women Empowerment Workshop',
      description: 'A comprehensive workshop on skill development and entrepreneurship for women.',
      image: require('../../../assets/images/event-1.png'),
      date: '2024-01-15',
      time: '10:00 AM',
      location: 'Community Center, Delhi',
      category: 'workshop',
      status: 'upcoming',
      participants: 45,
      maxParticipants: 100,
    },
    {
      id: '2',
      title: 'Charity Gala Night',
      description: 'Annual fundraising gala with dinner, entertainment, and silent auction.',
      image: require('../../../assets/images/event-2.png'),
      date: '2024-01-20',
      time: '7:00 PM',
      location: 'Grand Hotel, Mumbai',
      category: 'fundraiser',
      status: 'upcoming',
      participants: 120,
      maxParticipants: 200,
    },
    {
      id: '3',
      title: 'Health Awareness Camp',
      description: 'Free health checkups and awareness sessions on preventive healthcare.',
      image: require('../../../assets/images/event-3.png'),
      date: '2024-01-10',
      time: '9:00 AM',
      location: 'Rural Health Center, Rajasthan',
      category: 'awareness',
      status: 'ongoing',
      participants: 200,
      maxParticipants: 300,
    },
    {
      id: '4',
      title: 'Tree Plantation Drive',
      description: 'Community tree plantation initiative to promote environmental conservation.',
      image: require('../../../assets/images/event-4.png'),
      date: '2024-01-25',
      time: '6:00 AM',
      location: 'City Park, Bangalore',
      category: 'volunteer',
      status: 'upcoming',
      participants: 80,
      maxParticipants: 150,
    },
    {
      id: '5',
      title: 'Education Fair 2023',
      description: 'Annual education fair showcasing scholarship opportunities and career guidance.',
      image: require('../../../assets/images/event-5.png'),
      date: '2023-12-15',
      time: '10:00 AM',
      location: 'Exhibition Center, Chennai',
      category: 'awareness',
      status: 'completed',
      participants: 500,
      maxParticipants: 500,
    },
  ];

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => {
    // Simulate API call
    setTimeout(() => {
      setEvents(dummyEvents);
      setRefreshing(false);
    }, 1000);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadEvents();
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'workshop':
        return '#FF6B6B';
      case 'fundraiser':
        return '#4ECDC4';
      case 'awareness':
        return '#FFD166';
      case 'volunteer':
        return '#06D6A0';
      default:
        return '#666';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return '#28be99ff';
      case 'ongoing':
        return '#FF6B6B';
      case 'completed':
        return '#06D6A0';
      default:
        return '#666';
    }
  };

  const handleEventPress = (event: Event) => {
    Alert.alert(
      event.title,
      `${event.description}\n\nDate: ${new Date(event.date).toLocaleDateString()}\nTime: ${event.time}\nLocation: ${event.location}\n\nParticipants: ${event.participants}/${event.maxParticipants}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: event.status === 'upcoming' ? 'Register' : 'View Details', 
          onPress: () => {
            if (event.status === 'upcoming') {
              Alert.alert('Registration', 'Registration functionality will be implemented soon!');
            }
          }
        },
      ]
    );
  };

  const renderEventCard = ({ item }: { item: Event }) => (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => handleEventPress(item)}
      activeOpacity={0.8}
    >
      <Image source={ item.image } style={styles.eventImage} />
      
      <View style={styles.eventContent}>
        <View style={styles.badgeContainer}>
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
            <Text style={styles.badgeText}>{item.category.toUpperCase()}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
          </View>
        </View>

        <Text style={styles.eventTitle}>{item.title}</Text>
        <Text style={styles.eventDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.eventDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📅</Text>
            <Text style={styles.detailText}>
              {new Date(item.date).toLocaleDateString()} at {item.time}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📍</Text>
            <Text style={styles.detailText} numberOfLines={1}>
              {item.location}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>👥</Text>
            <Text style={styles.detailText}>
              {item.participants}/{item.maxParticipants} participants
            </Text>
          </View>
        </View>

        {/* Progress bar for participants */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { 
                  width: `${Math.min((item.participants / item.maxParticipants) * 100, 100)}%`,
                  backgroundColor: getCategoryColor(item.category)
                }
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {Math.round((item.participants / item.maxParticipants) * 100)}%
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const upcomingEvents = events.filter(e => e.status === 'upcoming');
  const ongoingEvents = events.filter(e => e.status === 'ongoing');
  const completedEvents = events.filter(e => e.status === 'completed');

  return (
    <SafeAreaView style={styles.container}>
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
      
                      <Text style={styles.headerTitle}>Events</Text>
                      <View style={{ width: 40 }}></View>
                  </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{upcomingEvents.length}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{ongoingEvents.length}</Text>
            <Text style={styles.statLabel}>Ongoing</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{completedEvents.length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        {/* Ongoing Events */}
        {ongoingEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔴 Ongoing Events</Text>
            <FlatList
              data={ongoingEvents}
              renderItem={renderEventCard}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📅 Upcoming Events</Text>
            <FlatList
              data={upcomingEvents}
              renderItem={renderEventCard}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}

        {/* Completed Events */}
        {completedEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>✅ Completed Events</Text>
            <FlatList
              data={completedEvents}
              renderItem={renderEventCard}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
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
  content: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minWidth: 80,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28be99ff',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#264653',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  eventCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  eventContent: {
    padding: 20,
  },
  badgeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#264653',
    marginBottom: 8,
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
  },
  eventDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 10,
    width: 20,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginRight: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    minWidth: 35,
  },
});

export default EventScreen;