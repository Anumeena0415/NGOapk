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
import Category from '../Categories/Category';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const NGOApp = () => {
    const navigation = useNavigation();

    interface Feature {
        id: string;
        icon: any;
        title: string;
        description: string;
        color: string;
    }

    const features: Feature[] = [
        {
            id: '1',
            icon: require('../../../assets/images/donate.png'),
            title: 'Donate',
            description: 'Support causes with secure donations',
            color: '#FF6B6B'
        },
        {
            id: '2',
            icon: require('../../../assets/images/volunteer.png'),
            title: 'Volunteer',
            description: 'Join hands as a volunteer',
            color: '#4ECDC4'
        },
        {
            id: '3',
            icon: require('../../../assets/images/campaign.jpg'),
            title: 'Campaigns',
            description: 'Start or join campaigns',
            color: '#FFD166'
        },
        {
            id: '4',
            icon: require('../../../assets/images/events.jpg'),
            title: 'Events',
            description: 'Participate in events',
            color: '#06D6A0'
        }
    ];

    const handleFeaturePress = (item: Feature) => {
        switch (item.title) {
            case 'Donate':
                navigation.navigate('DonationForm' as never);
                break;
            case 'Volunteer':
                navigation.navigate('VolunteerForm' as never);
                break;
            case 'Campaigns':
                navigation.navigate('CampaignScreen' as never);
                break;
            case 'Events':
                navigation.navigate('EventScreen' as never);
                break;
            default:
                console.log('Feature pressed:', item.title);
        }
    };

    const renderFeature = ({ item }: { item: Feature }) => (
        <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleFeaturePress(item)}
            activeOpacity={0.8}
        >
            <View style={[styles.featureIcon, { backgroundColor: `${item.color}20` }]}>
                <Image source={item.icon} style={{width : '100%',height : '100%',borderRadius : 50,resizeMode : 'cover'}} />
            </View>
            <Text style={styles.featureTitle}>{item.title}</Text>
            <Text style={styles.featureDescription}>{item.description}</Text>
        </TouchableOpacity>
    );



    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor='#28be99ff' barStyle="light-content" />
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
                        dotColor='#fff'
                        activeDotColor='#28be99ff'
                    >
                        <View style={styles.slide}>
                            <Image
                                source={require('../../../assets/images/banner1.jpg')}
                                style={styles.image}
                            />
                        </View>
                        <View style={styles.slide}>
                            <Image
                                source={require('../../../assets/images/banner2.jpg')}
                                style={styles.image}
                            />
                        </View>
                        <View style={styles.slide}>
                            <Image
                                source={require('../../../assets/images/banner3.jpg')}
                                style={styles.image}
                            />
                        </View>
                    </Swiper>
                    <Text style={styles.heroTitle}>Where Women Lead Society Thrives</Text>
                    <Text style={styles.heroSubtitle}>
                        Together, we build a future where every woman can learn, earn, and lead with confidence.
                    </Text>
                    <View style={styles.heroButtons}>
                        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={()=>navigation.navigate('DonationForm')}>
                            <Text style={styles.buttonTextPrimary}>Donate Now</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={()=>navigation.navigate('VolunteerForm')}>
                            <Text style={styles.buttonTextSecondary}>Volunteer</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <Category/>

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
        backgroundColor: '#28be99ff',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    logoContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    logoText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        // marginLeft: 10,
        textAlign: 'center'
    },
    hero: {
        padding: 20,
        backgroundColor: '#e9f0eeff',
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
        borderColor: '#28be99ff',
    },
    buttonTextPrimary: {
        color: 'white',
        fontWeight: '600',
        fontSize: 16,
    },
    buttonTextSecondary: {
        color: '#28be99ff',
        fontWeight: '600',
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
        color: '#28be99ff',
        fontWeight: '600',
    },
    featuresList: {
        paddingLeft: 20,
        paddingVertical: 20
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
});

export default NGOApp;