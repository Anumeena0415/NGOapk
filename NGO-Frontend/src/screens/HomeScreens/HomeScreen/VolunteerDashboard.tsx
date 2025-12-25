import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Image,
    Alert,
    RefreshControl,
    Platform,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

interface Task {
    id: string;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'completed';
    priority: 'low' | 'medium' | 'high';
    dueDate: string;
    location?: string;
}

interface Event {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    type: 'workshop' | 'training' | 'fieldwork' | 'meeting';
}

interface Stats {
    totalHours: number;
    completedTasks: number;
    upcomingEvents: number;
    impactScore: number;
}

const VolunteerDashboard = () => {
    const navigation = useNavigation();
    const [refreshing, setRefreshing] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');

    // Dummy data
    const [stats, setStats] = useState<Stats>({
        totalHours: 45,
        completedTasks: 12,
        upcomingEvents: 3,
        impactScore: 85,
    });

    const [tasks, setTasks] = useState<Task[]>([
        {
            id: '1',
            title: 'Community Survey',
            description: 'Conduct survey in rural areas about women empowerment needs',
            status: 'pending',
            priority: 'high',
            dueDate: '2024-01-15',
            location: 'Village Rampur',
        },
        {
            id: '2',
            title: 'Training Material Preparation',
            description: 'Prepare materials for upcoming skill development workshop',
            status: 'in-progress',
            priority: 'medium',
            dueDate: '2024-01-12',
        },
        {
            id: '3',
            title: 'Event Documentation',
            description: 'Document last week\'s workshop with photos and feedback',
            status: 'completed',
            priority: 'low',
            dueDate: '2024-01-08',
        },
    ]);

    const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([
        {
            id: '1',
            title: 'Skill Development Workshop',
            date: '2024-01-15',
            time: '10:00 AM',
            location: 'Community Center, Sector 12',
            type: 'workshop',
        },
        {
            id: '2',
            title: 'Volunteer Training Session',
            date: '2024-01-18',
            time: '2:00 PM',
            location: 'NGO Office',
            type: 'training',
        },
        {
            id: '3',
            title: 'Field Visit',
            date: '2024-01-20',
            time: '9:00 AM',
            location: 'Village Sundarpur',
            type: 'fieldwork',
        },
    ]);

    const onRefresh = async () => {
        setRefreshing(true);
        // Simulate API call
        setTimeout(() => {
            setRefreshing(false);
            Alert.alert('Success', 'Dashboard refreshed!');
        }, 1500);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return '#FF9800';
            case 'in-progress': return '#2196F3';
            case 'completed': return '#4CAF50';
            default: return '#757575';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return '#F44336';
            case 'medium': return '#FF9800';
            case 'low': return '#4CAF50';
            default: return '#757575';
        }
    };

    const getEventTypeIcon = (type: string) => {
        switch (type) {
            case 'workshop': return '🎓';
            case 'training': return '📚';
            case 'fieldwork': return '🌾';
            case 'meeting': return '👥';
            default: return '📅';
        }
    };

    const renderOverview = () => (
        <View>
            {/* Stats Cards */}
            <View style={styles.statsContainer}>
                <View style={styles.statsRow}>
                    <View style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}>
                        <Text style={styles.statNumber}>{stats.totalHours}</Text>
                        <Text style={styles.statLabel}>Hours Volunteered</Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: '#E8F5E9' }]}>
                        <Text style={styles.statNumber}>{stats.completedTasks}</Text>
                        <Text style={styles.statLabel}>Tasks Completed</Text>
                    </View>
                </View>
                <View style={styles.statsRow}>
                    <View style={[styles.statCard, { backgroundColor: '#FFF3E0' }]}>
                        <Text style={styles.statNumber}>{stats.upcomingEvents}</Text>
                        <Text style={styles.statLabel}>Upcoming Events</Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: '#F3E5F5' }]}>
                        <Text style={styles.statNumber}>{stats.impactScore}%</Text>
                        <Text style={styles.statLabel}>Impact Score</Text>
                    </View>
                </View>
            </View>

            {/* Quick Actions */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.quickActionsContainer}>
                    <TouchableOpacity style={styles.quickActionCard}>
                        <Text style={styles.quickActionIcon}>📝</Text>
                        <Text style={styles.quickActionText}>Log Hours</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickActionCard}>
                        <Text style={styles.quickActionIcon}>📋</Text>
                        <Text style={styles.quickActionText}>View Tasks</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickActionCard}>
                        <Text style={styles.quickActionIcon}>📅</Text>
                        <Text style={styles.quickActionText}>Events</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickActionCard}>
                        <Text style={styles.quickActionIcon}>👤</Text>
                        <Text style={styles.quickActionText}>Profile</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Recent Tasks */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Recent Tasks</Text>
                {tasks.slice(0, 3).map((task) => (
                    <View key={task.id} style={styles.taskCard}>
                        <View style={styles.taskHeader}>
                            <Text style={styles.taskTitle}>{task.title}</Text>
                            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(task.status) }]}>
                                <Text style={styles.statusText}>{task.status}</Text>
                            </View>
                        </View>
                        <Text style={styles.taskDescription}>{task.description}</Text>
                        <View style={styles.taskFooter}>
                            <Text style={styles.taskDate}>Due: {task.dueDate}</Text>
                            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) }]}>
                                <Text style={styles.priorityText}>{task.priority}</Text>
                            </View>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );

    const renderTasks = () => (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Tasks</Text>
            {tasks.map((task) => (
                <View key={task.id} style={styles.taskCard}>
                    <View style={styles.taskHeader}>
                        <Text style={styles.taskTitle}>{task.title}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(task.status) }]}>
                            <Text style={styles.statusText}>{task.status}</Text>
                        </View>
                    </View>
                    <Text style={styles.taskDescription}>{task.description}</Text>
                    <View style={styles.taskFooter}>
                        <Text style={styles.taskDate}>Due: {task.dueDate}</Text>
                        <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) }]}>
                            <Text style={styles.priorityText}>{task.priority}</Text>
                        </View>
                    </View>
                    {task.location && (
                        <Text style={styles.taskLocation}>📍 {task.location}</Text>
                    )}
                </View>
            ))}
        </View>
    );

    const renderEvents = () => (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            {upcomingEvents.map((event) => (
                <View key={event.id} style={styles.eventCard}>
                    <View style={styles.eventHeader}>
                        <Text style={styles.eventIcon}>{getEventTypeIcon(event.type)}</Text>
                        <View style={styles.eventInfo}>
                            <Text style={styles.eventTitle}>{event.title}</Text>
                            <Text style={styles.eventType}>{event.type.toUpperCase()}</Text>
                        </View>
                    </View>
                    <View style={styles.eventDetails}>
                        <Text style={styles.eventDate}>📅 {event.date} at {event.time}</Text>
                        <Text style={styles.eventLocation}>📍 {event.location}</Text>
                    </View>
                    <TouchableOpacity style={styles.joinButton}>
                        <Text style={styles.joinButtonText}>Join Event</Text>
                    </TouchableOpacity>
                </View>
            ))}
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Image source={require('../../../assets/icons/back.png')}  style={styles.backIcon}/>
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.headerTitle}>Volunteer Dashboard</Text>
                        <Text style={styles.headerSubtitle}>Welcome back, John!</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.profileButton}>
                    <Text style={styles.profileIcon}>👤</Text>
                </TouchableOpacity>
            </View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
                    onPress={() => setActiveTab('overview')}
                >
                    <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
                        Overview
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'tasks' && styles.activeTab]}
                    onPress={() => setActiveTab('tasks')}
                >
                    <Text style={[styles.tabText, activeTab === 'tasks' && styles.activeTabText]}>
                        Tasks
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'events' && styles.activeTab]}
                    onPress={() => setActiveTab('events')}
                >
                    <Text style={[styles.tabText, activeTab === 'events' && styles.activeTabText]}>
                        Events
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'tasks' && renderTasks()}
                {activeTab === 'events' && renderEvents()}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: wp('4%'),
        paddingVertical: hp('2%'),
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        width: wp('10%'),
        height: wp('10%'),
        borderRadius: wp('5%'),
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: wp('3%'),
    },
    backIcon: {
       width : 20,
       height : 20
    },
    headerTitle: {
        fontSize: hp('2.2%'),
        fontWeight: '700',
        color: '#333',
    },
    headerSubtitle: {
        fontSize: hp('1.6%'),
        color: '#666',
        marginTop: 2,
    },
    profileButton: {
        width: wp('12%'),
        height: wp('12%'),
        borderRadius: wp('6%'),
        backgroundColor: '#28be99',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileIcon: {
        fontSize: hp('2.5%'),
        color: '#fff',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        paddingHorizontal: wp('4%'),
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    tab: {
        flex: 1,
        paddingVertical: hp('1.5%'),
        alignItems: 'center',
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: '#28be99',
    },
    tabText: {
        fontSize: hp('1.7%'),
        color: '#666',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#28be99',
        fontWeight: '600',
    },
    content: {
        flex: 1,
        paddingHorizontal: wp('4%'),
        paddingTop : 10
    },
    section: {
        marginVertical: hp('1%'),
    },
    sectionTitle: {
        fontSize: hp('2%'),
        fontWeight: '700',
        color: '#333',
        marginBottom: hp('1.5%'),
        marginTop: hp('1%'),
    },
    statsContainer: {
        marginVertical: hp('1%'),
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp('1%'),
    },
    statCard: {
        flex: 1,
        padding: wp('4%'),
        borderRadius: 12,
        alignItems: 'center',
        marginHorizontal: wp('1%'),
    },
    statNumber: {
        fontSize: hp('2.8%'),
        fontWeight: '700',
        color: '#333',
    },
    statLabel: {
        fontSize: hp('1.4%'),
        color: '#666',
        textAlign: 'center',
        marginTop: 4,
    },
    quickActionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    quickActionCard: {
        width: wp('21%'),
        aspectRatio: 1,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('1%'),
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    quickActionIcon: {
        fontSize: hp('3%'),
        marginBottom: hp('0.5%'),
    },
    quickActionText: {
        fontSize: hp('1.3%'),
        color: '#333',
        textAlign: 'center',
        fontWeight: '500',
    },
    taskCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: wp('4%'),
        marginBottom: hp('1%'),
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('1%'),
    },
    taskTitle: {
        fontSize: hp('1.8%'),
        fontWeight: '600',
        color: '#333',
        flex: 1,
        marginRight: wp('2%'),
    },
    statusBadge: {
        paddingHorizontal: wp('2%'),
        paddingVertical: hp('0.5%'),
        borderRadius: 12,
    },
    statusText: {
        fontSize: hp('1.2%'),
        color: '#fff',
        fontWeight: '500',
    },
    taskDescription: {
        fontSize: hp('1.5%'),
        color: '#666',
        lineHeight: hp('2%'),
        marginBottom: hp('1%'),
    },
    taskFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    taskDate: {
        fontSize: hp('1.4%'),
        color: '#666',
    },
    priorityBadge: {
        paddingHorizontal: wp('2%'),
        paddingVertical: hp('0.3%'),
        borderRadius: 8,
    },
    priorityText: {
        fontSize: hp('1.1%'),
        color: '#fff',
        fontWeight: '500',
        textTransform: 'uppercase',
    },
    taskLocation: {
        fontSize: hp('1.4%'),
        color: '#28be99',
        marginTop: hp('0.5%'),
    },
    eventCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: wp('4%'),
        marginBottom: hp('1%'),
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    eventHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('1%'),
    },
    eventIcon: {
        fontSize: hp('3%'),
        marginRight: wp('3%'),
    },
    eventInfo: {
        flex: 1,
    },
    eventTitle: {
        fontSize: hp('1.8%'),
        fontWeight: '600',
        color: '#333',
    },
    eventType: {
        fontSize: hp('1.2%'),
        color: '#28be99',
        fontWeight: '500',
        marginTop: 2,
    },
    eventDetails: {
        marginBottom: hp('1.5%'),
    },
    eventDate: {
        fontSize: hp('1.5%'),
        color: '#666',
        marginBottom: hp('0.5%'),
    },
    eventLocation: {
        fontSize: hp('1.5%'),
        color: '#666',
    },
    joinButton: {
        backgroundColor: '#28be99',
        paddingVertical: hp('1%'),
        paddingHorizontal: wp('4%'),
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    joinButtonText: {
        fontSize: hp('1.5%'),
        color: '#fff',
        fontWeight: '600',
    },
});

export default VolunteerDashboard;