import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CategoryItem {
  id: string;
  name: string;
  icon: any;
  screen: string;
}

export const categoryData: CategoryItem[] = [
  { id: '3', name: 'Beneficiary', icon: require('../../../assets/images/beneficiary.jpg'), screen: 'Beneficiary' },
  { id: '5', name: 'Fund Raising', icon: require('../../../assets/images/fund.png'), screen: 'FundRaising' },
  { id: '6', name: 'Certificates', icon: require('../../../assets/images/certificate.jpg'), screen: 'Certificates' },
  { id: '7', name: 'Announcement', icon: require('../../../assets/images/announcement.jpg'), screen: 'Announcement' },
  { id: '8', name: 'Ongoing Projects', icon: require('../../../assets/images/projects.jpg'), screen: 'OngoingProjects' },
  { id: '9', name: 'Help & Support', icon: require('../../../assets/images/help.jpg'), screen: 'HelpSupport' },
  { id: '10', name: 'All Volunteers', icon: require('../../../assets/images/volunteering.jpg'), screen: 'AllVolunteer' },
  { id: '1', name: 'About', icon: require('../../../assets/images/aboutNGO.jpg'), screen: 'MoreAbout' },
  // { id: '2', name: 'Membership Card', icon: require('../../../assets/images/card.jpg'),screen : 'MemshipCard'},
  // { id: '4', name: 'Donation Receipt', icon: require('../../../assets/images/receipt.jpg'), screen: 'DonationReceipt'},
  // { id: '11', name: 'Membership Certificate' , icon : require('../../../assets/images/certificate-member.png'), screen : 'MembershipCertificate'},
  // { id:'12', name:'Appointment Letter', icon : require('../../../assets/images/appointment-letter.jpg'),screen : 'AppointmentLetter'}
];

const { width } = Dimensions.get('window');
const NUM_COLUMNS = 3;
const ITEM_MARGIN = 10;
const ITEM_WIDTH = (width - ITEM_MARGIN * (NUM_COLUMNS * 2)) / NUM_COLUMNS;

interface CategoryItemProps {
  item: CategoryItem;
  onPress: (item: CategoryItem) => void;
}

const CategoryItemComponent = ({ item, onPress }: CategoryItemProps) => {
  return (
    <TouchableOpacity
      style={styles.categoryItem}
      onPress={() => onPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Image source={item.icon} style={styles.icon} />
      </View>

      <Text style={styles.categoryName} numberOfLines={2}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );
};

const Category = () => {
  const navigation = useNavigation();
  const handleCategoryPress = (item: CategoryItem) => {
    console.log('Hello')
    if (item.screen) {
      navigation.navigate(item.screen as never);
    } else {
      console.warn('No screen assigned for', item.name);
    }
  };

  const renderCategoryItem = ({ item }: { item: CategoryItem }) => (
    <CategoryItemComponent item={item} onPress={handleCategoryPress} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Categories</Text>
      </View>

      <FlatList
        data={categoryData}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLUMNS}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
      />
    </SafeAreaView>
  );
};

export default Category;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  listContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingBottom: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: ITEM_MARGIN,
  },
  categoryItem: {
    width: ITEM_WIDTH,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    elevation: 5,
    marginHorizontal: ITEM_MARGIN,
  },
  iconContainer: {
    width: ITEM_WIDTH * 0.5,
    height: ITEM_WIDTH * 0.5,
    borderRadius: ITEM_WIDTH * 0.25,
    backgroundColor: '#e8f4fc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
    lineHeight: 18,
  },
});
