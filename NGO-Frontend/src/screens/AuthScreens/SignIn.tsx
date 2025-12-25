import AsyncStorage from '@react-native-async-storage/async-storage';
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
import { API_ENDPOINTS } from '../../config/baseUrl';

const ROLE_OPTIONS = [
    { value: 'donor', label: 'Donor' },
    { value: 'volunteer', label: 'Volunteer' },
    { value: 'beneficiary', label: 'Beneficiary' },
    { value: 'member', label: 'Member' },
    { value: 'admin', label: 'Admin' },
];

interface FormData {
    email: string;
    password: string;
    role: string;
}

interface NavigationProps {
    navigate: (screen: string) => void;
}

const SignIn = ({ navigation }: { navigation: NavigationProps }) => {
    const [formData, setFormData] = useState<FormData>({
        email: '',
        password: '',
        role: 'donor',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showRoleOptions, setShowRoleOptions] = useState(false);

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setErrors({});

            // Validation
            if (!formData.email.trim()) {
                setErrors(prev => ({ ...prev, email: 'Email is required' }));
                return;
            }
            if (!formData.password.trim()) {
                setErrors(prev => ({ ...prev, password: 'Password is required' }));
                return;
            }

            console.log('🚀 Login API Request:', {
                url: API_ENDPOINTS.AUTH.LOGIN,
                email: formData.email.trim().toLowerCase(),
                role: formData.role,
                hasPassword: !!formData.password
            });
            // const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({
            //         email: formData.email.trim().toLowerCase(),
            //         password: formData.password,
            //         role: formData.role
            //     })
            // });

            // const data = await response.json();

            // if (response.ok) {
            //     // Store auth token and login status
            //     await AsyncStorage.setItem('authToken', data.token);
            //     await AsyncStorage.setItem('isLoggedIn', 'true');
            //     await AsyncStorage.setItem('userRole', formData.role);

            //     Alert.alert('Success', 'Login successful!');
            //     console.log('Login Successfull');
            //     console.log('Token : ', data.token)
            //         ; console.log('📡 Login API Response:', {
            //             status: response.status,
            //             ok: response.ok,
            //             data: data
            //         });
                // Navigate to main app or dashboard
                navigation.navigate('MainTabs');
            // } else {
            //     Alert.alert('Error', data.error || data.message || 'Login failed');
            // }
        } catch (error) {
            console.error('❌ Login API Error:', {
                error: error,
                message: error.message,
                stack: error.stack
            });
            Alert.alert('Error', 'Network error. Please try again.');

        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (field: keyof FormData, value: string) => {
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
                                source={require('../../assets/images/login.png')}
                                style={styles.heroImage}
                                resizeMode="cover"
                            />
                        </View>
                        <View style={styles.formContainer}>
                            <Text style={styles.formTitle}>ORBOSIS Login</Text>
                            <Text style={styles.formSubtitle}>
                                Access your account to continue
                            </Text>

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

                            {/* Email */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>
                                    Email <Text style={styles.required}>*</Text>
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
                                        <Text style={styles.eyeText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                                    </TouchableOpacity>
                                </View>
                                {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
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
                                        <Text style={styles.submitButtonText}>Login</Text>
                                    </>
                                )}
                            </TouchableOpacity>

                            {/* Login Link */}
                            <View style={styles.loginContainer}>
                                <Text style={styles.loginText}>Don't have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                                    <Text style={styles.loginLink}>Sign Up</Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default SignIn;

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
        justifyContent: 'center',
        alignItems: 'center',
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
        height: '100%',
        width: '100%',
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
    selectedRoleTextContainer: {
        flex: 1,
    },
    selectedRoleLabel: {
        fontSize: hp('1.8%'),
        color: '#333',
        fontWeight: '500',
        marginBottom: 2,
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
    roleOptionDetails: {
        flex: 1,
    },
    roleOptionLabel: {
        fontSize: hp('1.7%'),
        color: '#333',
        fontWeight: '500',
        marginBottom: 2,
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
    eyeButton: {
        padding: 5,
    },
    eyeText: {
        fontSize: hp('2%'),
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
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    loginText: {
        fontSize: hp('1.6%'),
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