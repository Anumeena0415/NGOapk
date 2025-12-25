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

interface Campaign {
    id: string;
    title: string;
    description: string;
    image: string;
    targetAmount: number;
    raisedAmount: number;
    endDate: string;
    status: 'active' | 'completed' | 'upcoming';
}

const CampaignScreen = () => {
    const navigation = useNavigation();
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    // Dummy campaign data
    const dummyCampaigns: Campaign[] = [
        {
            id: '1',
            title: 'Education for All',
            description: 'Providing quality education to underprivileged children in rural areas.',
            image: require('../../../assets/images/campaign-1.png'),
            targetAmount: 100000,
            raisedAmount: 65000,
            endDate: '2024-12-31',
            status: 'active',
        },
        {
            id: '2',
            title: 'Clean Water Initiative',
            description: 'Building wells and water purification systems in remote villages.',
            image: require('../../../assets/images/campaign-2.png'),
            targetAmount: 75000,
            raisedAmount: 45000,
            endDate: '2024-11-30',
            status: 'active',
        },
        {
            id: '3',
            title: 'Women Empowerment Program',
            description: 'Skill development and entrepreneurship training for women.',
            image: require('../../../assets/images/campaign-3.png'),
            targetAmount: 50000,
            raisedAmount: 50000,
            endDate: '2024-10-15',
            status: 'completed',
        },
        {
            id: '4',
            title: 'Healthcare for Rural Areas',
            description: 'Mobile medical units and health awareness programs.',
            image: require('../../../assets/images/campaign-4.png'),
            targetAmount: 120000,
            raisedAmount: 0,
            endDate: '2025-01-15',
            status: 'upcoming',
        },
    ];

    useEffect(() => {
        loadCampaigns();
    }, []);

    const loadCampaigns = () => {
        // Simulate API call
        setTimeout(() => {
            setCampaigns(dummyCampaigns);
            setRefreshing(false);
        }, 1000);
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadCampaigns();
    };

    const getProgressPercentage = (raised: number, target: number) => {
        return Math.min((raised / target) * 100, 100);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return '#28be99ff';
            case 'completed':
                return '#06D6A0';
            case 'upcoming':
                return '#FFD166';
            default:
                return '#666';
        }
    };

    const handleCampaignPress = (campaign: Campaign) => {
        Alert.alert(
            campaign.title,
            `${campaign.description}\n\nTarget: ₹${campaign.targetAmount.toLocaleString()}\nRaised: ₹${campaign.raisedAmount.toLocaleString()}`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Donate', onPress: () => navigation.navigate('DonationForm' as never) },
            ]
        );
    };

    const renderCampaignCard = ({ item }: { item: Campaign }) => (
        <TouchableOpacity
            style={styles.campaignCard}
            onPress={() => handleCampaignPress(item)}
            activeOpacity={0.8}
        >
            <Image source={item.image} style={styles.campaignImage} />

            <View style={styles.campaignContent}>
                <View style={styles.statusContainer}>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                        <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
                    </View>
                </View>

                <Text style={styles.campaignTitle}>{item.title}</Text>
                <Text style={styles.campaignDescription} numberOfLines={2}>
                    {item.description}
                </Text>

                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${getProgressPercentage(item.raisedAmount, item.targetAmount)}%` }
                            ]}
                        />
                    </View>
                    <Text style={styles.progressText}>
                        {getProgressPercentage(item.raisedAmount, item.targetAmount).toFixed(0)}%
                    </Text>
                </View>

                <View style={styles.amountContainer}>
                    <Text style={styles.raisedAmount}>₹{item.raisedAmount.toLocaleString()}</Text>
                    <Text style={styles.targetAmount}>of ₹{item.targetAmount.toLocaleString()}</Text>
                </View>

                <Text style={styles.endDate}>Ends: {new Date(item.endDate).toLocaleDateString()}</Text>
            </View>
        </TouchableOpacity>
    );

    const activeCampaigns = campaigns.filter(c => c.status === 'active');
    const completedCampaigns = campaigns.filter(c => c.status === 'completed');
    const upcomingCampaigns = campaigns.filter(c => c.status === 'upcoming');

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

                <Text style={styles.headerTitle}>Campaigns</Text>
                <View style={{ width: 40 }}></View>
            </View>

            <ScrollView
                style={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{activeCampaigns.length}</Text>
                        <Text style={styles.statLabel}>Active</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{completedCampaigns.length}</Text>
                        <Text style={styles.statLabel}>Completed</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{upcomingCampaigns.length}</Text>
                        <Text style={styles.statLabel}>Upcoming</Text>
                    </View>
                </View>

                {/* Active Campaigns */}
                {activeCampaigns.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Active Campaigns</Text>
                        <FlatList
                            data={activeCampaigns}
                            renderItem={renderCampaignCard}
                            keyExtractor={(item) => item.id}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                )}

                {/* Upcoming Campaigns */}
                {upcomingCampaigns.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Upcoming Campaigns</Text>
                        <FlatList
                            data={upcomingCampaigns}
                            renderItem={renderCampaignCard}
                            keyExtractor={(item) => item.id}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                )}

                {/* Completed Campaigns */}
                {completedCampaigns.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Completed Campaigns</Text>
                        <FlatList
                            data={completedCampaigns}
                            renderItem={renderCampaignCard}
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
    campaignCard: {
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
    campaignImage: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    campaignContent: {
        padding: 20,
    },
    statusContainer: {
        alignItems: 'flex-end',
        marginBottom: 10,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    campaignTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#264653',
        marginBottom: 8,
    },
    campaignDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 15,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    progressBar: {
        flex: 1,
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        marginRight: 10,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#28be99ff',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#28be99ff',
        minWidth: 35,
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 8,
    },
    raisedAmount: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#28be99ff',
        marginRight: 5,
    },
    targetAmount: {
        fontSize: 14,
        color: '#666',
    },
    endDate: {
        fontSize: 12,
        color: '#999',
        fontStyle: 'italic',
    },
});

export default CampaignScreen;