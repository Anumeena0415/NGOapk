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
    Platform,
    ActivityIndicator
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary, ImagePickerResponse, MediaType } from 'react-native-image-picker';
import { VolunteerService } from '../../../config/apiService';
import OTPModal from './OTPModal';

interface FileData {
    name: string;
    uri: string;
    type: string;
    size: number;
}

interface FormData {
    fullname: string;
    email: string;
    contact: string;
    gender: string;
    address: string;
    skill: string;
    area: string;
    availability: string;
    emergencyNo: string;
    proof: FileData | null;
}

const VolunteerForm = () => {
    const navigation = useNavigation();
    const [formData, setFormData] = useState<FormData>({
        fullname: "",
        email: "",
        contact: "",
        gender: "",
        address: "",
        skill: "",
        area: "",
        availability: "",
        emergencyNo: "",
        proof: null,
    });

    const [modalVisible, setModalVisible] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Partial<FormData>>({});
    
    // Combined OTP verification states
    const [otpModalVisible, setOtpModalVisible] = useState(false);
    const [otpType, setOtpType] = useState(''); // 'phone' or 'email'
    const [otp, setOtp] = useState('');
    const [otpLoading, setOtpLoading] = useState(false);
    const [phoneVerified, setPhoneVerified] = useState(false);
    const [emailVerified, setEmailVerified] = useState(false);
    const [resendTimer, setResendTimer] = useState(0);

    const preferredArea = [
        { id: '1', label: 'Field Work', value: 'fieldWork' },
        { id: '2', label: 'Online', value: 'online' },
        { id: '3', label: 'Fundraising', value: 'fundraising' },
        { id: '4', label: 'Training', value: 'training' },
    ];

    const frequencyOptions = [
        { id: '1', label: 'Morning', value: 'morning' },
        { id: '2', label: 'Afternoon', value: 'afternoon' },
        { id: '3', label: 'Evening', value: 'evening' },
        { id: '4', label: 'Weekend', value: 'weekend' }
    ];

    const handleInputChange = (field: keyof FormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }

        // Reset phone verification if contact number changes
        if (field === 'contact' && phoneVerified) {
            setPhoneVerified(false);
        }
        
        // Reset email verification if email changes
        if (field === 'email' && emailVerified) {
            setEmailVerified(false);
        }
    };

    const selectFile = async () => {
        const result: ImagePickerResponse = await launchImageLibrary({
            mediaType: 'photo' as MediaType,
            quality: 1,
        });

        if (result.didCancel) return;
        if (result.errorMessage) {
            console.log(result.errorMessage);
            return;
        }

        if (result.assets && result.assets[0]) {
            const image = result.assets[0];
            handleInputChange('proof', {
                name: image.fileName || 'id_proof.jpg',
                uri: image.uri || '',
                type: image.type || 'image/jpeg',
                size: image.fileSize || 0,
            });
        }
    };

    const validateForm = (): boolean => {
        // Note: OTP verification requirements have been commented out for demo flow
        // In production, uncomment the OTP validation lines for security
        const newErrors: Partial<FormData> = {};

        // Required field validation
        if (!formData.fullname.trim()) {
            newErrors.fullname = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        // OTP verification commented out for demo flow
        // else if (!emailVerified) {
        //     newErrors.email = 'Please verify your email with OTP';
        // }

        if (!formData.contact.trim()) {
            newErrors.contact = 'Contact number is required';
        } else if (!/^[0-9]{10}$/.test(formData.contact)) {
            newErrors.contact = 'Please enter a valid 10-digit phone number';
        }
        // OTP verification commented out for demo flow
        // else if (!phoneVerified) {
        //     newErrors.contact = 'Please verify your phone number with otp';
        // }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        }

        if (!formData.skill.trim()) {
            newErrors.skill = 'Skills are required';
        }

        if (!formData.proof) {
            newErrors.proof = 'ID proof is required' as any;
        }

        // Ensure required backend fields are provided
        if (!formData.gender || !formData.gender.trim()) {
            newErrors.gender = 'Gender is required';
        }

        if (!formData.area || !formData.area.trim()) {
            newErrors.area = 'Preferred area is required';
        }

        if (!formData.availability || !formData.availability.trim()) {
            newErrors.availability = 'Availability is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        console.log("🔘 Volunteer Registration Started");
        console.log("📋 Form Data:", formData);

        if (!validateForm()) {
            Alert.alert('Validation Error', 'Please fill all required fields correctly');
            return;
        }

        setLoading(true);

        try {
            // Prepare FormData for API call (React Native compatible)
            // const apiFormData = new FormData();

            // // Add text fields (matching backend schema)
            // apiFormData.append('fullName', formData.fullname.trim());
            // apiFormData.append('email', formData.email.trim().toLowerCase());
            // apiFormData.append('phoneNumber', formData.contact.trim());
            // apiFormData.append('contactNumber', formData.contact.trim()); // Backend expects this field
            // apiFormData.append('address', formData.address.trim());
            // apiFormData.append('skills', formData.skill.trim());
            // apiFormData.append('gender', formData.gender || 'other'); // Add gender field

            // // Emergency contact (required by backend)
            // apiFormData.append('emergencyContactNumber', formData.emergencyNo || formData.contact.trim());

            // // Area of volunteering (use value that matches backend enum)
            // const areaOfVolunteering = formData.area ? formData.area : 'fieldWork';
            // apiFormData.append('areaOfVolunteering', areaOfVolunteering);

            // // Availability (use value that matches backend enum)
            // const availabilityValue = formData.availability ? formData.availability : 'weekend';
            // apiFormData.append('availability', availabilityValue);

            // // Add ID proof file (React Native format)
            // if (formData.proof) {
            //     apiFormData.append('uploadIdProof', {
            //         uri: formData.proof.uri,
            //         type: formData.proof.type,
            //         name: formData.proof.name,
            //     } as any);
            // }

            // Simulate API delay for better UX
            await new Promise(resolve => setTimeout(resolve, 2000));

            console.log("📋 Form data to be sent:", {
                fullName: formData.fullname.trim(),
                email: formData.email.trim().toLowerCase(),
                phoneNumber: formData.contact.trim(),
                contactNumber: formData.contact.trim(),
                address: formData.address.trim(),
                skills: formData.skill.trim(),
                gender: formData.gender || 'other',
                emergencyContactNumber: formData.emergencyNo || formData.contact.trim(),
                areaOfVolunteering: formData.area || 'fieldWork',
                availability: formData.availability || 'weekend',
                hasFile: !!formData.proof
            });

            console.log("🚀 Simulating Volunteer Registration API...");
            console.log("📡 API URL: http://192.168.1.11:3000/api/volunteer/register");
            console.log("📦 FormData prepared with all required fields");

            // ===== API CALLS COMMENTED OUT FOR DEMO =====
            // Prepare FormData for API call (React Native compatible)
            // const apiFormData = new FormData();

            // // Add text fields (matching backend schema)
            // apiFormData.append('fullName', formData.fullname.trim());
            // apiFormData.append('email', formData.email.trim().toLowerCase());
            // apiFormData.append('phoneNumber', formData.contact.trim());
            // apiFormData.append('contactNumber', formData.contact.trim()); // Backend expects this field
            // apiFormData.append('address', formData.address.trim());
            // apiFormData.append('skills', formData.skill.trim());
            // apiFormData.append('gender', formData.gender || 'other'); // Add gender field

            // // Emergency contact (required by backend)
            // apiFormData.append('emergencyContactNumber', formData.emergencyNo || formData.contact.trim());

            // // Area of volunteering (use value that matches backend enum)
            // const areaOfVolunteering = formData.area ? formData.area : 'fieldWork';
            // apiFormData.append('areaOfVolunteering', areaOfVolunteering);

            // // Availability (use value that matches backend enum)
            // const availabilityValue = formData.availability ? formData.availability : 'weekend';
            // apiFormData.append('availability', availabilityValue);

            // // Add ID proof file (React Native format)
            // if (formData.proof) {
            //     apiFormData.append('uploadIdProof', {
            //         uri: formData.proof.uri,
            //         type: formData.proof.type,
            //         name: formData.proof.name,
            //     } as any);
            // }

            // // Direct fetch call (bypassing apiService for FormData compatibility)
            // const response = await fetch('http://192.168.1.11:3000/api/volunteer/register', {
            //     method: 'POST',
            //     body: apiFormData,
            //     headers: {
            //         // Don't set Content-Type - let the browser/RN set it with boundary
            //         'Accept': 'application/json',
            //     },
            // });

            // const responseData = await response.json();
            // console.log("✅ Volunteer Registration Success:", responseData);

            // if (!response.ok) {
            //     throw new Error(responseData.message || 'Registration failed');
            // }
            // ===== END OF COMMENTED API CALLS =====

            Alert.alert(
                'Registration Successful! 🎉',
                `Welcome to Orbosis Foundation, ${formData.fullname}!\n\nYour volunteer application has been submitted successfully. Our team will review your application and contact you soon.`,
                [
                    {
                        text: 'Go to Dashboard',
                        onPress: () => navigation.navigate('VolunteerDashboard' as never)
                    }
                ]
            );

            // Reset form
            setFormData({
                fullname: "",
                email: "",
                contact: "",
                gender: "",
                address: "",
                skill: "",
                area: "",
                availability: "",
                emergencyNo: "",
                proof: null,
            });

        } catch (error: any) {
            console.log("❌ Volunteer Registration Error:", error);
            let errorMessage = 'Registration failed. Please try again.';
            if (error.message) {
                if (error.message.includes('email')) {
                    errorMessage = 'This email is already registered. Please use a different email.';
                } else if (error.message.includes('network') || error.message.includes('fetch')) {
                    errorMessage = 'Network error. Please check your internet connection and try again.';
                } else if (error.message.includes('validation')) {
                    errorMessage = 'Please check your information and try again.';
                } else {
                    errorMessage = error.message;
                }
            }

            Alert.alert('Registration Failed', errorMessage);
        } finally {
            setLoading(false);
        }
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

    // Unified OTP Functions
    const handleSendOtp = async (type) => {
        if (type === 'phone') {
            if (!formData.contact || formData.contact.length !== 10) {
                Alert.alert("Error", "Please enter a valid 10 digit mobile number");
                return;
            }
        } else if (type === 'email') {
            if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                Alert.alert("Error", "Please enter a valid email address");
                return;
            }
        }

        setOtpLoading(true);
        setOtpType(type);
        
        try {
            const target = type === 'phone' ? formData.contact : formData.email;
            console.log(`📱 Sending ${type} OTP to:`, target);
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            setOtpModalVisible(true);
            setResendTimer(60);
            
            // Start countdown timer
            const timer = setInterval(() => {
                setResendTimer(prev => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            Alert.alert('OTP Sent', `OTP has been sent to ${target}`);
        } catch (error) {
            console.error(`${type} OTP Send Error:`, error);
            Alert.alert('Error', `Failed to send ${type} OTP. Please try again.`);
        } finally {
            setOtpLoading(false);
        }
    };

    const handleVerifyOTP = async () => {
        if (!otp || otp.length !== 6) {
            Alert.alert('Error', 'Please enter a valid 6-digit OTP');
            return;
        }

        setOtpLoading(true);
        try {
            const target = otpType === 'phone' ? formData.contact : formData.email;
            console.log(`🔐 Verifying ${otpType} OTP:`, otp, 'for', target);
            
            // Simulate verification
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            if (otpType === 'phone') {
                setPhoneVerified(true);
            } else {
                setEmailVerified(true);
            }
            
            setOtpModalVisible(false);
            setOtp('');
            
            Alert.alert('Success', `${otpType === 'phone' ? 'Phone number' : 'Email'} verified successfully!`);
        } catch (error) {
            console.error(`${otpType} OTP Verification Error:`, error);
            Alert.alert('Error', 'Invalid OTP. Please try again.');
        } finally {
            setOtpLoading(false);
        }
    };

    const handleResendOtp = () => {
        if (resendTimer > 0) return;
        handleSendOtp(otpType);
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
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.formTitle}>Volunteer Registration</Text>
                <Text style={styles.formSubtitle}>
                    Join our mission to empower women through volunteering
                </Text>


                <Text style={styles.sectionTitle}>Personal Information</Text>
                {/* Full name */}
                <Text style={styles.label}>FullName *</Text>
                <TextInput
                    style={[styles.input, errors.fullname && styles.inputError]}
                    placeholder="Enter your fullname"
                    value={formData.fullname}
                    onChangeText={(text) => handleInputChange('fullname', text)}
                />
                {errors.fullname && <Text style={styles.errorText}>{errors.fullname}</Text>}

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
                {/* Phone */}
                <Text style={styles.label}>Contact Number *</Text>
                <View style={styles.phoneContainer}>
                    <TextInput
                        style={[styles.phoneInput, errors.contact && styles.inputError]}
                        placeholder="Enter 10-digit mobile number"
                        value={formData.contact}
                        onChangeText={(text) => handleInputChange('contact', text)}
                        keyboardType="phone-pad"
                        maxLength={10}
                    />
                   {!phoneVerified &&  <TouchableOpacity
                        style={[styles.otpButton, !formData.contact || formData.contact.length !== 10 ? styles.otpButtonDisabled : null]}
                        onPress={() => handleSendOtp('phone')}
                        disabled={!formData.contact || formData.contact.length !== 10 || otpLoading}
                    >
                        {otpLoading ? (
                            <ActivityIndicator size='small' color='#fff' />
                        ) : (
                            <Text style={styles.otpButtonText}>Get OTP</Text>
                        )}
                    </TouchableOpacity>}

                </View>
                {errors.contact && <Text style={styles.errorText}>{errors.contact}</Text>}
                {phoneVerified && (
                    <Text style={styles.verifiedText}>✓ Phone number verified</Text>
                )}



                {/* Email */}
                <Text style={styles.label}>Email *</Text>
                <View style={styles.phoneContainer}>
                    <TextInput
                        style={[
                            emailVerified ? styles.phoneInputVerified : styles.phoneInput,
                            errors.email && styles.inputError
                        ]}
                        placeholder="Enter email address"
                        value={formData.email}
                        onChangeText={(text) => handleInputChange('email', text)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!emailVerified}
                    />
                    {!emailVerified && (
                        <TouchableOpacity
                            style={[styles.otpButton, !formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? styles.otpButtonDisabled : null]}
                            onPress={() => handleSendOtp('email')}
                            disabled={!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) || otpLoading}
                        >
                            {otpLoading ? (
                                <ActivityIndicator size='small' color='#fff' />
                            ) : (
                                <Text style={styles.otpButtonText}>Get OTP</Text>
                            )}
                        </TouchableOpacity>
                    )}
                </View>
                {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                {emailVerified && (
                    <View style={styles.verifiedContainer}>
                        <Text style={styles.verifiedText}>✓ Email verified successfully</Text>
                        <TouchableOpacity 
                            style={styles.changeNumberButton}
                            onPress={() => {
                                setEmailVerified(false);
                                setOtp('');
                            }}
                        >
                            <Text style={styles.changeNumberText}>Change Email</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Address - TextArea */}
                <Text style={styles.label}>Address *</Text>
                <TextInput
                    style={[styles.textArea, errors.address && styles.inputError]}
                    placeholder="Enter complete address"
                    value={formData.address}
                    onChangeText={(text) => handleInputChange('address', text)}
                    multiline={true}
                    numberOfLines={4}
                    textAlignVertical="top"
                />
                {errors.address && <Text style={styles.errorText}>{errors.address}</Text>}

                {/* Skills */}
                <Text style={styles.label}>Skills *</Text>
                <TextInput
                    style={[styles.input, errors.skill && styles.inputError]}
                    placeholder="e.g. Teaching, IT, Marketing etc"
                    value={formData.skill}
                    onChangeText={(text) => handleInputChange('skill', text)}
                    autoCapitalize="none"
                />
                {errors.skill && <Text style={styles.errorText}>{errors.skill}</Text>}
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

                {/* Emergency Contact */}
                <Text style={styles.label}>Emergency Contact Number (Optional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter emergency contact number"
                    value={formData.emergencyNo}
                    onChangeText={(text) => handleInputChange('emergencyNo', text)}
                    keyboardType="phone-pad"
                    maxLength={10}
                />
                {/* Upload ID Proof */}
                <Text style={styles.label}>Upload ID Proof *</Text>
                <View style={styles.uploadContainer}>
                    <TouchableOpacity
                        style={[styles.uploadButton, errors.proof && styles.uploadButtonError]}
                        onPress={selectFile}
                    >
                        <Text style={styles.uploadButtonText}>Choose File</Text>
                    </TouchableOpacity>
                </View>
                {errors.proof && <Text style={styles.errorText}>{errors.proof as string}</Text>}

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

                {/* Submit Button */}
                <TouchableOpacity
                    style={[styles.submitButton, loading && styles.submitButtonDisabled]}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitButtonText}>Register as Volunteer</Text>
                    )}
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

            {/* OTP Modal Component */}
            <OTPModal
                visible={otpModalVisible}
                otpType={otpType as 'phone' | 'email'}
                target={otpType === 'phone' ? formData.contact : formData.email}
                otp={otp}
                loading={otpLoading}
                resendTimer={resendTimer}
                onClose={() => setOtpModalVisible(false)}
                onOtpChange={setOtp}
                onVerify={handleVerifyOTP}
                onResend={handleResendOtp}
            />
        </ScrollView>
    );
};

export default VolunteerForm;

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
        justifyContent: 'flex-start',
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
    inputError: {
        borderColor: '#FF5252',
        backgroundColor: '#FFF5F5',
    },
    errorText: {
        color: '#FF5252',
        fontSize: hp('1.5%'),
        marginTop: hp('0.5%'),
        marginLeft: wp('1%'),
    },
    uploadButtonError: {
        borderColor: '#FF5252',
        backgroundColor: '#FFF5F5',
    },
    submitButtonDisabled: {
        opacity: 0.7,
    },
    phoneContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp('2%'),
    },
    phoneInput: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingVertical: Platform.OS === 'ios' ? hp('1.8%') : hp('1.5%'),
        paddingHorizontal: wp('4%'),
        fontSize: hp('1.8%'),
        color: '#000',
    },
    otpButton: {
        backgroundColor: '#28be99',
        paddingVertical: hp('1.5%'),
        paddingHorizontal: wp('4%'),
        borderRadius: 10,
        minWidth: wp('20%'),
        alignItems: 'center',
        justifyContent: 'center',
    },
    otpButtonDisabled: {
        backgroundColor: '#ccc',
    },
    otpButtonText: {
        color: '#fff',
        fontSize: hp('1.6%'),
        fontWeight: '600',
    },
    verifiedText: {
        color: '#28be99',
        fontSize: hp('1.5%'),
        marginTop: hp('0.5%'),
        fontWeight: '500',
    },
    // Verified container styles
    verifiedContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp('1%'),
    },
    verifiedText: {
        color: '#28be99',
        fontSize: hp('1.5%'),
        fontWeight: '500',
        flex: 1,
    },
    changeNumberButton: {
        backgroundColor: '#f0f0f0',
        paddingVertical: hp('0.8%'),
        paddingHorizontal: wp('3%'),
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    changeNumberText: {
        color: '#666',
        fontSize: hp('1.4%'),
        fontWeight: '500',
    },
    phoneInputVerified: {
        flex: 1,
        backgroundColor: '#E8F5E9', // Light green background
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#28be99', // Green border
        paddingVertical: Platform.OS === 'ios' ? hp('1.8%') : hp('1.5%'),
        paddingHorizontal: wp('4%'),
        fontSize: hp('1.8%'),
        color: '#000',
    },
});