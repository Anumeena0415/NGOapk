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


const Donation = () => {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contact: "",
        organization: "",
        address: "",
        panNumber: "",
        GSTNumber: "",
        mode: "",
        amount: "",
        frequency: "",
        proof: null,
        consent: []
    });

    const [modalVisible, setModalVisible] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const paymentModes = [
        { id: '1', label: 'Bank Transfer', value: 'bankTransfer' },
        { id: '2', label: 'UPI', value: 'upi' },
        { id: '3', label: 'Check', value: 'check' },
        { id: '4', label: 'Cash', value: 'cash' },
        { id: '5', label: 'QR Code', value: 'qr' }
    ];

    const frequencyOptions = [
        { id: '1', label: 'One-Time', value: 'oneTime' },
        { id: '2', label: 'Monthly', value: 'monthly' },
        { id: '3', label: 'Quarterly', value: 'quarterly' },
        { id: '4', label: 'Yearly', value: 'yearly' }
    ];

    const consentOptions = [
        { id: '1', label: 'WhatsApp', value: 'whatsapp' },
        { id: '2', label: 'Phone Call', value: 'call' },
        { id: '3', label: 'SMS', value: 'sms' }
    ];

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleConsentToggle = (value) => {
        const currentConsent = [...formData.consent];
        if (currentConsent.includes(value)) {
            const index = currentConsent.indexOf(value);
            currentConsent.splice(index, 1);
        } else {
            currentConsent.push(value);
        }
        setFormData(prev => ({ ...prev, consent: currentConsent }));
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
        if (!formData.name || !formData.email || !formData.contact || !formData.address) {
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

    const renderDropdownItem = ({ item }) => (
        <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => {
                if (activeDropdown === 'mode') {
                    handleInputChange('mode', item.value);
                } else if (activeDropdown === 'frequency') {
                    handleInputChange('frequency', item.value);
                }
                setModalVisible(false);
            }}
        >
            <Text style={styles.dropdownItemText}>{item.label}</Text>
        </TouchableOpacity>
    );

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

                <Text style={styles.headerTitle}>Donation</Text>
                <View style={{ width: 40 }}></View>
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.formSubtitle}>
                    Support our mission to empower women through skills development
                </Text>

                {/* Full Name */}
                <Text style={styles.label}>Name *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChangeText={(text) => handleInputChange('name', text)}
                />

                {/* Organization */}
                <Text style={styles.label}>Organization</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter organization name (optional)"
                    value={formData.organization}
                    onChangeText={(text) => handleInputChange('organization', text)}
                />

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
                    <Text style={styles.sectionTitle}>Tax Information</Text>
                </View>

                {/* PAN Number */}
                <Text style={styles.label}>PAN Number</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter PAN number"
                    value={formData.panNumber}
                    onChangeText={(text) => handleInputChange('panNumber', text)}
                    maxLength={10}
                    autoCapitalize="characters"
                />

                {/* GST Number */}
                <Text style={styles.label}>GST Number</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter GST number"
                    value={formData.GSTNumber}
                    onChangeText={(text) => handleInputChange('GSTNumber', text)}
                    maxLength={15}
                />

                {/* Section Header */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Donation Details</Text>
                </View>

                {/* Preferred Mode */}
                <Text style={styles.label}>Preferred Payment Mode *</Text>
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => {
                        setActiveDropdown('mode');
                        setModalVisible(true);
                    }}
                >
                    <Text style={styles.dropdownButtonText}>
                        {formData.mode ?
                            paymentModes.find(mode => mode.value === formData.mode)?.label || formData.mode
                            : "Select payment mode"}
                    </Text>
                    <Image
                        source={require('../../../assets/icons/down-arrow.png')}
                        style={styles.dropdownIcon}
                    />
                </TouchableOpacity>

                {/* Amount */}
                <Text style={styles.label}>Amount *</Text>
                <View style={styles.amountContainer}>
                    <Text style={styles.currencySymbol}>₹</Text>
                    <TextInput
                        style={[styles.input, styles.amountInput]}
                        placeholder="Enter amount"
                        value={formData.amount}
                        onChangeText={(text) => handleInputChange('amount', text)}
                        keyboardType="numeric"
                    />
                </View>

                {/* Frequency */}
                <Text style={styles.label}>Donation Frequency *</Text>
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => {
                        setActiveDropdown('frequency');
                        setModalVisible(true);
                    }}
                >
                    <Text style={styles.dropdownButtonText}>
                        {formData.frequency ?
                            frequencyOptions.find(freq => freq.value === formData.frequency)?.label || formData.frequency
                            : "Select frequency"}
                    </Text>
                    <Image
                        source={require('../../../assets/icons/down-arrow.png')}
                        style={styles.dropdownIcon}
                    />
                </TouchableOpacity>

                {/* Upload Payment Proof */}
                <Text style={styles.label}>Upload Payment Proof</Text>
                <View style={styles.uploadContainer}>
                    <TouchableOpacity
                        style={styles.uploadButton}
                        onPress={selectFile}
                    >
                        <Text style={styles.uploadButtonText}>Choose File</Text>
                    </TouchableOpacity>
                </View>

                {formData.proof && (
                    <View style={styles.selectedFileContainer}>
                        <Text style={styles.selectedFileText} numberOfLines={1}>
                            Selected: {formData.proof.name}
                        </Text>
                        <TouchableOpacity onPress={() => handleInputChange('proof', null)}>
                            <Text style={styles.removeFileText}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Section Header */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Consent</Text>
                </View>

                {/* Consent Options */}
                <Text style={styles.label}>Preferred Communication Method *</Text>
                <View style={styles.consentContainer}>
                    {consentOptions.map((option) => (
                        <TouchableOpacity
                            key={option.id}
                            style={[
                                styles.consentButton,
                                formData.consent.includes(option.value) && styles.consentButtonSelected
                            ]}
                            onPress={() => handleConsentToggle(option.value)}
                        >
                            <Text style={[
                                styles.consentButtonText,
                                formData.consent.includes(option.value) && styles.consentButtonTextSelected
                            ]}>
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.consentNote}>
                    By selecting communication methods, you agree to receive updates about our programs
                </Text>

                {/* Submit Button */}
                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>Register as Donor</Text>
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
                            <Text style={styles.modalTitle}>
                                {activeDropdown === 'mode' ? 'Select Payment Mode' : 'Select Frequency'}
                            </Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.modalClose}>✕</Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={activeDropdown === 'mode' ? paymentModes : frequencyOptions}
                            renderItem={renderDropdownItem}
                            keyExtractor={(item) => item.id}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
};

export default Donation;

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
    currencySymbol: {
        fontSize: hp('2.2%'),
        fontWeight: '600',
        color: '#333',
        marginRight: wp('2%'),
    },
    amountInput: {
        flex: 1,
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