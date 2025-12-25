import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthService } from '../../config/apiService';



const ROLE_OPTIONS = [
    { value: 'donor', label: 'Donor' },
    // { value: 'volunteer', label: 'Volunteer' },
    // { value: 'beneficiary', label: 'Beneficiary' },
    { value: 'member', label: 'Member' },
    // { value: 'admin', label: 'Admin' },
];

const SignUp = ({ navigation }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        role: 'donor',
        acceptTerms: false,
        occupation: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showRoleOptions, setShowRoleOptions] = useState(false);
    const validateForm = () => {
        let newErrors = {};

        // Required fields for backend API
        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        } else if (formData.fullName.length < 2) {
            newErrors.fullName = 'Name is too short';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        // Optional validations (only if fields are filled)
        if (formData.phone && formData.phone.trim()) {
            const phoneRegex = /^[0-9]{10,15}$/;
            if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
                newErrors.phone = 'Please enter a valid phone number';
            }
        }

        if (formData.role === 'volunteer' && !formData.occupation.trim()) {
            newErrors.occupation = 'Occupation is required for volunteers';
        }

        // Terms and conditions validation
        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'Please accept the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        console.log("🔘 Create Account button pressed!");
        console.log("📋 Current form data:", formData);
        
        const isValid = validateForm();
        console.log("✅ Form validation result:", isValid);
        console.log("❌ Current errors:", errors);
        
        if (!isValid) {
            console.log("⚠️ Form validation failed, stopping submission");
            Alert.alert('Validation Error', 'Please fill all required fields correctly.');
            return;
        }

        setLoading(true);

        try {
            console.log("📌 Form Data Before API Call:", formData);

            // Prepare data for backend API (only required fields)
            const apiData = {
                fullName: formData.fullName.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                role: formData.role,
            };

            console.log("🚀 Calling Registration API...");
            
            // Call the backend registration API
            const response = await AuthService.register(apiData);

            console.log("✅ Registration API Response:", response);

            // Store token if provided
            if (response.token) {
                await AsyncStorage.setItem('authToken', response.token);
                console.log("🔐 Auth token stored successfully");
            }

            // Store additional user data locally for profile completion
            const userData = {
                ...formData,
                userId: response.user?._id,
                memberId: response.user?.memberId,
                role: response.user?.role || formData.role,
            };

            await AsyncStorage.setItem("userData", JSON.stringify(userData));
            console.log("📦 User data stored locally for profile completion");

            Alert.alert(
                'Registration Successful! 🎉',
                `Welcome to Orbosis Foundation, ${response.user?.fullName || formData.fullName}!\n\nYour Member ID: ${response.user?.memberId || 'Pending'}\n\nYou can now sign in to access all features.`,
                [
                    {
                        text: 'Sign In Now',
                        onPress: () => navigation.navigate('SignIn')
                    }
                ]
            );

        } catch (error) {
            console.log("❌ Registration Error:", error);

            let errorMessage = 'Registration failed. Please try again.';

            if (error.message) {
                if (error.message.includes('email')) {
                    errorMessage = 'This email is already registered. Please use a different email or sign in.';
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

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const getCurrentRoleOption = () => {
        return ROLE_OPTIONS.find(option => option.value === formData.role) || ROLE_OPTIONS[0];
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    <View style={styles.container}>
                        {/* Hero Image */}
                        <View style={styles.imageWrapper}>
                            <Image
                                source={require('../../assets/images/register.png')}
                                style={styles.heroImage}
                                resizeMode="cover"
                            />
                        </View>
                        {/* Form Container */}
                        <View style={styles.formContainer}>
                            <Text style={styles.formTitle}>Create Account</Text>
                            <Text style={styles.formSubtitle}>
                                Join Orbosis Foundation and make a difference
                            </Text>

                            {/* Role Selection - Dropdown Style */}
                            <View style={styles.roleContainer}>
                                <Text style={styles.sectionLabel}>
                                    Role <Text style={styles.required}>*</Text>
                                </Text>

                                <View style={styles.selectBox}>
                                    <TouchableOpacity
                                        style={styles.selectedRoleBox}
                                        onPress={() => setShowRoleOptions(!showRoleOptions)}
                                        activeOpacity={0.7}
                                    >
                                        <View style={styles.selectedRoleTextContainer}>
                                            <Text style={styles.selectedRoleLabel}>
                                                {getCurrentRoleOption().label}
                                            </Text>

                                        </View>
                                        <Text style={styles.expandIcon}>
                                            {showRoleOptions ? '▲' : '▼'}
                                        </Text>
                                    </TouchableOpacity>

                                    {showRoleOptions && (
                                        <View style={styles.roleOptionsList}>
                                            {ROLE_OPTIONS.map((option) => (
                                                <TouchableOpacity
                                                    key={option.value}
                                                    style={[
                                                        styles.roleOptionItem,
                                                        formData.role === option.value && styles.roleOptionItemSelected
                                                    ]}
                                                    onPress={() => {
                                                        handleInputChange('role', option.value);
                                                        setShowRoleOptions(false);
                                                    }}
                                                    activeOpacity={0.7}
                                                >
                                                    <View style={styles.roleOptionDetails}>
                                                        <Text style={styles.roleOptionLabel}>{option.label}</Text>
                                                    </View>
                                                    {formData.role === option.value && (
                                                        <Text style={styles.selectedCheck}>✓</Text>
                                                    )}
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </View>
                            </View>

                            {/* Full Name */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>
                                    Full Name <Text style={styles.required}>*</Text>
                                </Text>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={[styles.input, errors.fullName && styles.inputError]}
                                        placeholder="John Doe"
                                        value={formData.fullName}
                                        onChangeText={(text) => handleInputChange('fullName', text)}
                                        autoCapitalize="words"
                                    />
                                </View>
                                {errors.fullName ? <Text style={styles.errorText}>{errors.fullName}</Text> : null}
                            </View>

                            {/* Email */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>
                                    Email Address <Text style={styles.required}>*</Text>
                                </Text>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={[styles.input, errors.email && styles.inputError]}
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChangeText={(text) => handleInputChange('email', text)}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                    />
                                </View>
                                {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
                            </View>

                            {/* Phone */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>
                                    Phone Number (Optional)
                                </Text>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={[styles.input, errors.phone && styles.inputError]}
                                        placeholder="+1 234 567 8900"
                                        value={formData.phone}
                                        onChangeText={(text) => handleInputChange('phone', text)}
                                        keyboardType="phone-pad"
                                    />
                                </View>
                                {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
                            </View>

                            {/* Password */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>
                                    Password <Text style={styles.required}>*</Text>
                                </Text>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={[styles.input, errors.password && styles.inputError]}
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChangeText={(text) => handleInputChange('password', text)}
                                        secureTextEntry={!showPassword}
                                    />
                                    <TouchableOpacity
                                        onPress={() => setShowPassword(!showPassword)}
                                        style={styles.eyeButton}
                                    >
                                    </TouchableOpacity>
                                </View>
                                {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
                            </View>

                            {/* Confirm Password */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>
                                    Confirm Password <Text style={styles.required}>*</Text>
                                </Text>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={[styles.input, errors.confirmPassword && styles.inputError]}
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChangeText={(text) => handleInputChange('confirmPassword', text)}
                                        secureTextEntry={!showConfirmPassword}
                                    />
                                    <TouchableOpacity
                                        onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                        style={styles.eyeButton}
                                    >

                                    </TouchableOpacity>
                                </View>
                                {errors.confirmPassword ? (
                                    <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                                ) : null}
                            </View>

                            {/* Occupation (for volunteers) */}
                            {formData.role === 'volunteer' && (
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>
                                        Occupation/Profession <Text style={styles.required}>*</Text>
                                    </Text>
                                    <View style={styles.inputWrapper}>
                                        <TextInput
                                            style={[styles.input, errors.occupation && styles.inputError]}
                                            placeholder="Software Engineer, Teacher, Doctor, etc."
                                            value={formData.occupation}
                                            onChangeText={(text) => handleInputChange('occupation', text)}
                                        />
                                    </View>
                                    {errors.occupation ? <Text style={styles.errorText}>{errors.occupation}</Text> : null}
                                </View>
                            )}

                            {/* Terms and Conditions */}
                            <View style={styles.termsContainer}>
                                <TouchableOpacity 
                                    style={styles.checkbox}
                                    onPress={() => handleInputChange('acceptTerms', !formData.acceptTerms)}
                                    activeOpacity={0.7}
                                >
                                    <View style={[
                                        styles.checkboxBox, 
                                        formData.acceptTerms && styles.checkboxBoxChecked
                                    ]}>
                                        {formData.acceptTerms && (
                                            <Text style={{ color: '#fff', fontSize: hp('1.5%'), fontWeight: 'bold' }}>✓</Text>
                                        )}
                                    </View>
                                    <Text style={styles.termsText}>
                                        I agree to the{' '}
                                        <Text style={styles.termsLink}>Terms & Conditions</Text>
                                        {' '}and{' '}
                                        <Text style={styles.termsLink}>Privacy Policy</Text>
                                    </Text>
                                </TouchableOpacity>
                                {errors.acceptTerms ? <Text style={styles.errorText}>{errors.acceptTerms}</Text> : null}
                            </View>

                            {/* Submit Button */}
                            <TouchableOpacity
                                style={[styles.submitButton, loading && styles.submitButtonDisabled]}
                                onPress={handleSubmit}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <>
                                        <Text style={styles.submitButtonText}>Create Account</Text>
                                    </>
                                )}
                            </TouchableOpacity>

                            {/* Login Link */}
                            <View style={styles.loginContainer}>
                                <Text style={styles.loginText}>Already have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                                    <Text style={styles.loginLink}>Sign In</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Divider */}
                            <View style={styles.divider}>
                                <View style={styles.dividerLine} />
                                <Text style={styles.dividerText}>or</Text>
                                <View style={styles.dividerLine} />
                            </View>

                            {/* Social Sign Up */}
                           // Replace the social buttons section with this:

                            {/* Social Sign Up */}
                            <Text style={styles.helpText}>Need help? Contact Us</Text>

                            <View style={styles.socialContainer}>
                                <TouchableOpacity style={styles.socialButton}>
                                    <Text style={styles.socialButtonText}>Email</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.socialButton}>
                                    <Text style={styles.socialButtonText}>Whatsapp</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.socialButton}>
                                    <Text style={styles.socialButtonText}>Call</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default SignUp;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        // backgroundColor: '#f3f3f3ff',
        padding: hp('2%'),
    },
    imageWrapper: {
        height: wp('18%'),
        width: wp('18%'),
        borderRadius: wp('15%'),
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    heroImage: {
        height: '120%',
        width: '120%',
        resizeMode: 'cover',
    },
    formContainer: {
        borderRadius: 20,
        padding: wp('3%'),
        width: wp('90%')
    },
    formTitle: {
        fontSize: hp('3%'),
        fontWeight: '800',
        color: '#28be99ff',
        marginBottom: hp('1%'),
        textAlign: 'center',
    },
    formSubtitle: {
        fontSize: hp('1.8%'),
        color: '#666',
        textAlign: 'center',
        marginBottom: hp('3%'),
        lineHeight: hp('2.2%'),
    },
    // Role Selection Styles
    roleContainer: {
        marginBottom: hp('2%'),
    },
    sectionLabel: {
        fontSize: hp('1.7%'),
        fontWeight: '600',
        color: '#333',
        marginBottom: hp('1%'),
    },
    required: {
        color: '#FF5252',
    },
    selectBox: {
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        overflow: 'hidden',
    },
    selectedRoleBox: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('1.8%'),
    },
    selectedRoleIcon: {
        fontSize: hp('2.2%'),
        marginRight: wp('2%'),
    },
    selectedRoleTextContainer: {
        flex: 1,
    },
    selectedRoleLabel: {
        fontSize: hp('1.8%'),
        color: '#333',
        fontWeight: '500',
        marginBottom: 2,
    },
    selectedRoleDescription: {
        fontSize: hp('1.3%'),
        color: '#666',
        lineHeight: hp('1.6%'),
    },
    expandIcon: {
        fontSize: hp('1.8%'),
        color: '#666',
        marginLeft: wp('2%'),
    },
    roleOptionsList: {
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    roleOptionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('1.5%'),
        backgroundColor: '#fff',
    },
    roleOptionItemSelected: {
        backgroundColor: '#E8F5E9',
    },
    roleOptionIcon: {
        fontSize: hp('2.2%'),
        marginRight: wp('3%'),
        width: wp('6%'),
    },
    roleOptionDetails: {
        flex: 1,
    },
    roleOptionLabel: {
        fontSize: hp('1.7%'),
        color: '#333',
        fontWeight: '500',
        marginBottom: 2,
    },
    roleOptionDesc: {
        fontSize: hp('1.3%'),
        color: '#666',
        lineHeight: hp('1.6%'),
    },
    selectedCheck: {
        fontSize: hp('1.8%'),
        color: '#2E7D32',
        fontWeight: 'bold',
        marginLeft: wp('2%'),
    },
    // Input Field Styles
    inputContainer: {
        marginBottom: hp('1.5%'),
    },
    label: {
        fontSize: hp('1.7%'),
        fontWeight: '600',
        color: '#333',
        marginBottom: hp('1%'),
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingHorizontal: wp('3%'),
    },
    inputIcon: {
        marginRight: wp('2%'),
    },
    input: {
        flex: 1,
        paddingVertical: hp('1.5%'),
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
    hintText: {
        color: '#666',
        fontSize: hp('1.4%'),
        marginTop: hp('0.5%'),
        fontStyle: 'italic',
    },
    eyeButton: {
        padding: 5,
    },
    row: {
        flexDirection: 'row',
        marginBottom: hp('1.5%'),
    },
    termsContainer: {
        marginTop: hp('1%'),
        marginBottom: hp('1.5%'),
    },
    checkbox: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkboxBox: {
        width: hp('2.5%'),
        height: hp('2.5%'),
        borderRadius: 4,
        backgroundColor: '#E0E0E0',
        marginRight: wp('2%'),
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxBoxChecked: {
        backgroundColor: '#2E7D32',
    },
    termsText: {
        fontSize: hp('1.6%'),
        color: '#666',
        flex: 1,
        lineHeight: hp('2.2%'),
    },
    termsLink: {
        color: '#28be99ff',
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
    newsletterContainer: {
        marginBottom: hp('2%'),
    },
    newsletterText: {
        fontSize: hp('1.6%'),
        color: '#666',
        flex: 1,
        lineHeight: hp('2.2%'),
    },
    submitButton: {
        backgroundColor: '#28be99ff',
        paddingVertical: hp('2%'),
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('2%'),
        shadowColor: '#28be99ff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    submitButtonDisabled: {
        opacity: 0.7,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: hp('2%'),
        fontWeight: '700',
        marginRight: wp('2%'),
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    dividerText: {
        paddingHorizontal: wp('4%'),
        color: '#666',
        fontSize: hp('1.6%'),
    },
    helpText: {
        paddingHorizontal: wp('4%'),
        color: '#000',
        fontSize: hp('1.6%'),
        alignSelf: 'center',
        paddingBottom: hp('1%')
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp('3%'),
    },
    socialButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp('0.5%'),
        borderRadius: 10,
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: '#E9ECEF',
        marginHorizontal: wp('1%'),
    },
    socialButtonText: {
        fontSize: hp('1.6%'),
        fontWeight: '500',
        color: '#333',
        marginLeft: wp('2%'),
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    loginText: {
        fontSize: hp('1.6%'),
        color: '#666',
    },
    loginLink: {
        fontSize: hp('1.6%'),
        color: '#28be99ff',
        fontWeight: '700',
    },
    ngoInfo: {
        backgroundColor: '#E8F5E9',
        padding: wp('3%'),
        borderRadius: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#2E7D32',
    },
    ngoInfoText: {
        fontSize: hp('1.4%'),
        color: '#1B5E20',
        marginBottom: hp('0.5%'),
    },
});