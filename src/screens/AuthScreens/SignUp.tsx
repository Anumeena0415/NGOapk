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

const ROLE_OPTIONS = [
    { value: 'donor', label: 'Donor' },
    { value: 'volunteer', label: 'Volunteer' },
    { value: 'beneficiary', label: 'Beneficiary' },
    { value: 'member', label: 'Member'},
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
        receiveUpdates: true,
        occupation: '',
        country: '',
        city: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showRoleOptions, setShowRoleOptions] = useState(false);

    const validateForm = () => {
        let newErrors = {};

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

        const phoneRegex = /^[0-9]{10,15}$/;
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain uppercase, lowercase & number';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.occupation.trim() && formData.role === 'volunteer') {
            newErrors.occupation = 'Occupation is required for volunteers';
        }

        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'You must accept the terms & conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        // if (!validateForm()) {
        //     Alert.alert('Validation Error', 'Please fix all errors before submitting.');
        //     return;
        // }

        setLoading(true);

        try {
            // Simulate API call
            // await new Promise(resolve => setTimeout(resolve, 2000))
            Alert.alert(
                'Registration Successful!',
                'Welcome to Orbosis Foundation. Please check your email for verification.',
                [
                    {
                        onPress: () => navigation.navigate('SignIn')
                    }
                ]
            );
        } catch (error) {
            Alert.alert('Registration Failed', error.message || 'Something went wrong');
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
                                    Phone Number <Text style={styles.required}>*</Text>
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
        height: wp('20%'),
        width: wp('20%'),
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
        color: '#6B21A8',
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
        color: '#6B21A8',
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
        backgroundColor: '#6B21A8',
        paddingVertical: hp('2%'),
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('2%'),
        shadowColor: '#6B21A8',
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
        color: '#6B21A8',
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