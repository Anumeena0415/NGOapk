import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Modal,
    FlatList,
    Alert,
    Platform
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';

const VolunteerScreen = () => {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        dob: "",
        profession: "",
        contact: "",
        gender: "",
        address: "",
        skill: "",
        area: "",
        availability: "",
        emergencyNo: "",
        proof: "",
    });

    const [modalVisible, setModalVisible] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const preferredArea = [
        { id: '1', label: 'Field Work', value: 'fieldWork' },
        { id: '2', label: 'Online', value: 'online' },
        { id: '3', label: 'Fund Raising', value: 'fundRaising' },
        { id: '4', label: 'Training', value: 'training' },
    ];

    const frequencyOptions = [
        { id: '1', label: 'One-Time', value: 'oneTime' },
        { id: '2', label: 'Monthly', value: 'monthly' },
        { id: '3', label: 'Quarterly', value: 'quarterly' },
        { id: '4', label: 'Yearly', value: 'yearly' }
    ];

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const selectFile = async () => {
        const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 1,
        });

        if (result.didCancel) return;
        if (result.errorMessage) {
            console.log(result.errorMessage);
            return;
        }

        const image = result.assets[0];

        handleInputChange('proof', {
            name: image.fileName,
            uri: image.uri,
            type: image.type,
            size: image.fileSize,
        });
    };

    const handleSubmit = () => {
        // Basic validation
        if (!formData.fullname || !formData.email || !formData.contact || !formData.address) {
            Alert.alert('Error', 'Please fill all required fields');
            return;
        }

        if (!formData.mode || !formData.amount || !formData.frequency) {
            Alert.alert('Error', 'Please fill all donation details');
            return;
        }

        if (formData.consent.length === 0) {
            Alert.alert('Error', 'Please select at least one communication method');
            return;
        }

        console.log("Form Data:", formData);
        Alert.alert('Success', 'Form Submitted Successfully!');
    };

    const genderOptions = [
        { id: '1', label: 'Male', value: 'male' },
        { id: '2', label: 'Female', value: 'female' },
        { id: '3', label: 'Other', value: 'other' }
    ];

    const getDropdownData = () => {
        switch (activeDropdown) {
            case 'area':
                return preferredArea;
            case 'availability':
                return frequencyOptions;
            case 'gender':
                return genderOptions;
            default:
                return [];
        }
    };

    const getDropdownTitle = () => {
        switch (activeDropdown) {
            case 'area':
                return 'Select Preferred Area';
            case 'availability':
                return 'Select Availability';
            case 'gender':
                return 'Select Gender';
            default:
                return 'Select Option';
        }
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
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

                <Text style={styles.headerTitle}>Volunteer</Text>
                <View style={{ width: 40 }}></View>
            </View>
            <View style={styles.formContainer}>
                <Text style={styles.formSubtitle}>
                    Join our mission to empower women through volunteering
                </Text>


                <Text style={styles.sectionTitle}>Personal Information</Text>
                {/* Full name */}
                <Text style={styles.label}>FullName *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your fullname"
                    value={formData.fullname}
                    onChangeText={(text) => handleInputChange('fullname', text)}
                />

                <Text style={styles.label}>Gender</Text>
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => {
                        setActiveDropdown('gender');
                        setModalVisible(true);
                    }}
                >
                    <Text style={styles.dropdownButtonText}>
                        {formData.gender
                            ? genderOptions.find(g => g.value === formData.gender)?.label
                            : "Select gender"}
                    </Text>
                    <Image
                        source={require('../../../assets/icons/down-arrow.png')}
                        style={styles.dropdownIcon}
                    />
                </TouchableOpacity>


                {/* Phone */}
                <Text style={styles.label}>Contact Number *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter 10-digit mobile number"
                    value={formData.contact}
                    onChangeText={(text) => handleInputChange('contact', text)}
                    keyboardType="phone-pad"
                    maxLength={10}
                />

                {/* Email */}
                <Text style={styles.label}>Email *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter email address"
                    value={formData.email}
                    onChangeText={(text) => handleInputChange('email', text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                {/* Address - TextArea */}
                <Text style={styles.label}>Address *</Text>
                <TextInput
                    style={styles.textArea}
                    placeholder="Enter complete address"
                    value={formData.address}
                    onChangeText={(text) => handleInputChange('address', text)}
                    multiline={true}
                    numberOfLines={4}
                    textAlignVertical="top"
                />
                {/* Section Header */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Volunteering Preferences</Text>
                </View>

                {/* Preferred Area */}
                <Text style={styles.label}>Preferred Area</Text>
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => {
                        setActiveDropdown('area');
                        setModalVisible(true);
                    }}
                >
                    <Text style={styles.dropdownButtonText}>
                        {formData.area ?
                            preferredArea.find(mode => mode.value === formData.area)?.label || formData.area
                            : "Select area"}
                    </Text>
                    <Image
                        source={require('../../../assets/icons/down-arrow.png')}
                        style={styles.dropdownIcon}
                    />
                </TouchableOpacity>

                {/* Availability */}
                <Text style={styles.label}>Availability</Text>
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => {
                        setActiveDropdown('availability');
                        setModalVisible(true);
                    }}
                >
                    <Text style={styles.dropdownButtonText}>
                        {formData.availability ?
                            frequencyOptions.find(mode => mode.value === formData.availability)?.label || formData.availability
                            : "Select availability"}
                    </Text>
                    <Image
                        source={require('../../../assets/icons/down-arrow.png')}
                        style={styles.dropdownIcon}
                    />
                </TouchableOpacity>

                {/* Amount */}
                <Text style={styles.label}>Emergency Contact Number</Text>
                <View style={styles.amountContainer}>
                    <TextInput
                        style={[styles.input, styles.amountInput]}
                        placeholder="Enter emergency No"
                        value={formData.emergencyNo}
                        onChangeText={(text) => handleInputChange('amount', text)}
                        keyboardType="phone-pad"
                    />
                </View>


                {/* Upload Payment Proof */}
                <Text style={styles.label}>Upload ID Proof</Text>
                <View style={styles.uploadContainer}>
                    <TouchableOpacity
                        style={styles.uploadButton}
                        onPress={selectFile}
                    >
                        {/* <Image
                            source={require('../../../assets/icons/upload.png')}
                            style={styles.uploadIcon}
                        /> */}
                        <Text style={styles.uploadButtonText}>Choose File</Text>
                    </TouchableOpacity>
                </View>

                {formData.proof && (
                    <View style={styles.selectedFileContainer}>
                        <Text style={styles.selectedFileText} numberOfLines={1}>
                            Selected: {formData?.proof?.name}
                        </Text>
                        <TouchableOpacity onPress={() => handleInputChange('proof', null)}>
                            <Text style={styles.removeFileText}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}


                {/* Submit Button */}
                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>Register as Volunteer</Text>
                </TouchableOpacity>
            </View>

            {/* Dropdown Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>{getDropdownTitle()}</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.modalClose}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={getDropdownData()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.dropdownItem}
                                    onPress={() => {
                                        if (activeDropdown === 'area') {
                                            handleInputChange('area', item.value);
                                        }
                                        else if (activeDropdown === 'availability') {
                                            handleInputChange('availability', item.value);
                                        }
                                        else if (activeDropdown === 'gender') {
                                            handleInputChange('gender', item.value)
                                        }
                                        setModalVisible(false);
                                    }}
                                >
                                    <Text style={styles.dropdownItemText}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                            keyExtractor={(item) => item.id}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </View>
            </Modal>

        </ScrollView>
    );
};

export default VolunteerScreen;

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
    formContainer: {
        padding: wp('5%'),
        width: wp('90%'),
        alignSelf: 'center',
    },
    formTitle: {
        fontSize: hp('3%'),
        fontWeight: '800',
        color: '#28be99',
        textAlign: 'center',
        marginBottom: hp('1%'),
    },
    formSubtitle: {
        fontSize: hp('1.8%'),
        color: '#555',
        textAlign: 'center',
        marginBottom: hp('3%'),
        lineHeight: hp('2.5%'),
    },
    sectionHeader: {
        marginTop: hp('3%'),
        marginBottom: hp('1.5%'),
        paddingBottom: hp('1%'),
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    sectionTitle: {
        fontSize: hp('2.2%'),
        fontWeight: '700',
        color: '#333',
    },
    label: {
        fontSize: hp('1.8%'),
        color: '#333',
        marginBottom: hp('0.8%'),
        marginTop: hp('1.5%'),
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingVertical: Platform.OS === 'ios' ? hp('1.8%') : hp('1.5%'),
        paddingHorizontal: wp('4%'),
        fontSize: hp('1.8%'),
        color: '#000',
    },
    textArea: {
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingVertical: hp('1.8%'),
        paddingHorizontal: wp('4%'),
        fontSize: hp('1.8%'),
        color: '#000',
        minHeight: hp('10%'),
        textAlignVertical: 'top',
    },
    dropdownButton: {
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingVertical: Platform.OS === 'ios' ? hp('1.8%') : hp('1.5%'),
        paddingHorizontal: wp('4%'),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dropdownButtonText: {
        fontSize: hp('1.8%'),
        color: '#000',
    },
    dropdownIcon: {
        width: wp('4%'),
        height: wp('4%'),
        tintColor: '#666',
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    uploadContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp('1%'),
    },
    uploadButton: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#28be99',
        paddingVertical: hp('1.5%'),
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: wp('1%'),
    },
    cameraButton: {
        backgroundColor: '#e8f7f3',
        borderColor: '#28be99',
    },
    uploadIcon: {
        width: wp('5%'),
        height: wp('5%'),
        marginRight: wp('2%'),
        tintColor: '#28be99',
    },
    uploadButtonText: {
        fontSize: hp('1.6%'),
        color: '#28be99',
        fontWeight: '600',
    },
    selectedFileContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#e8f7f3',
        padding: wp('3%'),
        borderRadius: 8,
        marginTop: hp('1%'),
    },
    selectedFileText: {
        fontSize: hp('1.6%'),
        color: '#28be99',
        flex: 1,
    },
    removeFileText: {
        fontSize: hp('1.6%'),
        color: '#ff4444',
        fontWeight: '600',
    },
    consentContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: hp('1%'),
    },
    consentButton: {
        backgroundColor: '#F8F9FA',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingVertical: hp('1.2%'),
        paddingHorizontal: wp('4%'),
        marginRight: wp('2%'),
        marginBottom: hp('1%'),
    },
    consentButtonSelected: {
        backgroundColor: '#28be99',
        borderColor: '#28be99',
    },
    consentButtonText: {
        fontSize: hp('1.6%'),
        color: '#666',
        fontWeight: '500',
    },
    consentButtonTextSelected: {
        color: '#fff',
    },
    consentNote: {
        fontSize: hp('1.4%'),
        color: '#777',
        fontStyle: 'italic',
        marginTop: hp('1%'),
    },
    submitButton: {
        backgroundColor: '#28be99',
        paddingVertical: hp('2%'),
        borderRadius: 12,
        marginTop: hp('4%'),
        marginBottom: hp('4%'),
        alignItems: 'center',
    },
    submitButtonText: {
        color: '#fff',
        fontSize: hp('2%'),
        fontWeight: '700',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: hp('50%'),
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: wp('5%'),
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    modalTitle: {
        fontSize: hp('2%'),
        fontWeight: '700',
        color: '#333',
    },
    modalClose: {
        fontSize: hp('2.5%'),
        color: '#666',
    },
    dropdownItem: {
        paddingVertical: hp('1.8%'),
        paddingHorizontal: wp('5%'),
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    dropdownItemText: {
        fontSize: hp('1.8%'),
        color: '#333',
    },
});