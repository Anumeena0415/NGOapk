// App.js
import React from 'react';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Image,
    FlatList,
    Dimensions,
    TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Swiper from 'react-native-swiper';

const { width } = Dimensions.get('window');

const NGOApp = () => {

    const features = [
        {
            id: '1',
            icon: require('../../assets/images/donate.png'),
            title: 'Donate',
            description: 'Support causes with secure donations',
            color: '#FF6B6B'
        },
        {
            id: '2',
            icon: require('../../assets/images/volunteer.png'),
            title: 'Volunteer',
            description: 'Join hands as a volunteer',
            color: '#4ECDC4'
        },
        {
            id: '3',
            icon: require('../../assets/images/campaign.png'),
            title: 'Campaigns',
            description: 'Start or join campaigns',
            color: '#FFD166'
        },
        {
            id: '4',
            icon: require('../../assets/images/events.jpg'),
            title: 'Events',
            description: 'Participate in events',
            color: '#06D6A0'
        }
    ];

    const events = [
        {
            id: '1',
            title: 'Beach Cleanup Drive',
            date: 'Mar 15, 2024',
            location: 'Santa Monica Beach',
            participants: 120
        },
        {
            id: '2',
            title: 'Food Distribution',
            date: 'Mar 20, 2024',
            location: 'Downtown Shelter',
            participants: 80
        }
    ];

    const renderFeature = ({ item }) => (
        <TouchableOpacity style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: `${item.color}20` }]}>
             
            </View>
            <Text style={styles.featureTitle}>{item.title}</Text>
            <Text style={styles.featureDescription}>{item.description}</Text>
        </TouchableOpacity>
    );



    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor='#6B21A8' barStyle="light-content" />
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <View style={styles.logoContainer}>
                        <Text style={styles.logoText}>ORBOSIS FOUNDATION</Text>
                    </View>
                </View>

            </View>
            <ScrollView showsVerticalScrollIndicator={false}>


                {/* Hero Section */}
                <View style={styles.hero}>
                    <Swiper
                        style={styles.wrapper}
                        autoplay={true}
                        autoplayTimeout={3}   
                    >
                        <View style={styles.slide}>
                            <Image
                                source={require('../../assets/images/banner1.jpg')}
                                style={styles.image}
                            />
                        </View>
                        <View style={styles.slide}>
                            <Image
                                source={require('../../assets/images/banner2.jpg')}
                                style={styles.image}
                            />
                        </View>
                        <View style={styles.slide}>
                            <Image
                                source={require('../../assets/images/banner3.jpg')}
                                style={styles.image}
                            />
                        </View>
                    </Swiper>
                    <Text style={styles.heroTitle}>Where Women Lead Society Thrives</Text>
                    <Text style={styles.heroSubtitle}>
                        Together, we build a future where every woman can learn, earn, and lead with confidence.
                    </Text>
                    <View style={styles.heroButtons}>
                        <TouchableOpacity style={[styles.button, styles.primaryButton]}>
                            <Text style={styles.buttonTextPrimary}>Donate Now</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
                            <Text style={styles.buttonTextSecondary}>Volunteer</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                {/* Features */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>How You Can Help</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={features}
                        renderItem={renderFeature}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.featuresList}
                    />
                </View>
                {/* CTA Section */}
                <View style={styles.ctaContainer}>
                    <Text style={styles.ctaTitle}>Ready to Make an Impact?</Text>
                    <Text style={styles.ctaText}>
                        Join our community of changemakers and start making a difference today
                    </Text>
                    <TouchableOpacity style={styles.ctaButton}>
                        <Text style={styles.ctaButtonText}>Get Started</Text>
                    </TouchableOpacity>
                </View>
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
        backgroundColor: '#6B21A8',
        paddingHorizontal: 20,
        paddingVertical: 30,
        paddingBottom: 15,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    logoContainer: {
         flex : 1,
         alignItems: 'center',
         justifyContent : 'center'
    },
    logoText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        // marginLeft: 10,
        textAlign : 'center'
    },
    hero: {
        padding: 20,
        backgroundColor: '#f5f2f7ff',
        marginBottom: 20,
    },
    wrapper: {
        height: 220,
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
    caption: {
        position: 'absolute',
        bottom: 25,
        fontSize: 22,
        color: 'white',
        fontWeight: 'bold',
        textShadowColor: '#000',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 6,
    },
    dot: {
        backgroundColor: 'rgba(255,255,255,0.4)',
        width: 8,
        height: 8,
        borderRadius: 4,
        margin: 3,
    },
    activeDot: {
        backgroundColor: '#fff',
        width: 12,
        height: 12,
        borderRadius: 6,
        margin: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 40,
        fontWeight: 'bold',
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#264653',
        marginVertical: 10,
    },
    heroSubtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
        lineHeight: 22,
    },
    heroButtons: {
        flexDirection: 'row',
        gap: 10,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        flex: 1,
    },
    primaryButton: {
        backgroundColor: '#FF6B6B',
    },
    secondaryButton: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#6B21A8',
    },
    buttonTextPrimary: {
        color: 'white',
        fontWeight: '600',
        marginLeft: 8,
        fontSize: 16,
    },
    buttonTextSecondary: {
        color: '#6B21A8',
        fontWeight: '600',
        marginLeft: 8,
        fontSize: 16,
    },
    section: {
        marginBottom: 25,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#264653',
    },
    seeAll: {
        color: '#6B21A8',
        fontWeight: '600',
    },
    featuresList: {
        paddingLeft: 20,
        paddingVertical : 20
    },
    featureCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        width: 150,
        marginRight: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    featureIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#264653',
        marginBottom: 5,
    },
    featureDescription: {
        fontSize: 12,
        color: '#666',
        lineHeight: 16,
    },
    campaignsList: {
        paddingLeft: 20,
    },
    campaignCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        width: 280,
        marginRight: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    campaignHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    categoryTag: {
        backgroundColor: '#E9F5F3',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
    },
    categoryText: {
        color: '#6B21A8',
        fontSize: 12,
        fontWeight: '600',
    },
    campaignTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#264653',
        marginBottom: 5,
    },
    campaignOrg: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    progressBar: {
        flex: 1,
        height: 6,
        backgroundColor: '#E9E9E9',
        borderRadius: 3,
        marginRight: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#6B21A8',
        borderRadius: 3,
    },
    progressText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#264653',
    },
    campaignFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    amountText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#264653',
    },
    targetText: {
        fontSize: 14,
        color: '#666',
    },
    eventCard: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 15,
        marginHorizontal: 20,
        marginBottom: 10,
        padding: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    eventDate: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E9F5F3',
        borderRadius: 10,
        padding: 15,
        marginRight: 15,
    },
    eventDay: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#6B21A8',
    },
    eventMonth: {
        fontSize: 12,
        color: '#666',
        fontWeight: '600',
    },
    eventContent: {
        flex: 1,
    },
    eventTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#264653',
        marginBottom: 8,
    },
    eventDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    eventText: {
        fontSize: 14,
        color: '#666',
        marginLeft: 8,
    },
    participants: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    ctaContainer: {
        backgroundColor: '#264653',
        margin: 20,
        borderRadius: 20,
        padding: 25,
        alignItems: 'center',
        marginBottom: 30,
    },
    ctaTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 10,
        textAlign: 'center',
    },
    ctaText: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 22,
    },
    ctaButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#6B21A8',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
    },
    ctaButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
        marginRight: 10,
    },
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#E9E9E9',
        paddingVertical: 10,
        paddingHorizontal: 5,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 5,
    },
    navCenter: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addButton: {
        backgroundColor: '#6B21A8',
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -30,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    navText: {
        fontSize: 12,
        marginTop: 5,
    },
});

export default NGOApp;