import React from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
    Platform,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface OTPModalProps {
    visible: boolean;
    otpType: 'phone' | 'email';
    target: string; // phone number or email
    otp: string;
    loading: boolean;
    resendTimer: number;
    onClose: () => void;
    onOtpChange: (otp: string) => void;
    onVerify: () => void;
    onResend: () => void;
}

const OTPModal: React.FC<OTPModalProps> = ({
    visible,
    otpType,
    target,
    otp,
    loading,
    resendTimer,
    onClose,
    onOtpChange,
    onVerify,
    onResend,
}) => {
    return (
        <Modal
            animationType='slide'
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.otpModalOverlay}>
                <View style={styles.otpModalContent}>
                    <View style={styles.otpModalHeader}>
                        <Text style={styles.otpModalTitle}>
                            Verify {otpType === 'phone' ? 'Phone Number' : 'Email Address'}
                        </Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={styles.modalClose}>✕</Text>
                        </TouchableOpacity>
                    </View>
                    
                    <View style={styles.otpModalBody}>
                        <Text style={styles.otpDescription}>
                            Enter the 6-digit OTP sent to {target}
                        </Text>
                        
                        <TextInput
                            style={styles.otpInput}
                            placeholder='Enter 6-digit OTP'
                            value={otp}
                            onChangeText={onOtpChange}
                            keyboardType='numeric'
                            maxLength={6}
                            textAlign='center'
                        />
                        
                        <TouchableOpacity
                            style={[
                                styles.verifyButton,
                                (!otp || otp.length !== 6 || loading) && styles.verifyButtonDisabled
                            ]}
                            onPress={onVerify}
                            disabled={!otp || otp.length !== 6 || loading}
                        >
                            {loading ? (
                                <ActivityIndicator color='#fff' />
                            ) : (
                                <Text style={styles.verifyButtonText}>Verify OTP</Text>
                            )}
                        </TouchableOpacity>
                        
                        <View style={styles.resendContainer}>
                            {resendTimer > 0 ? (
                                <Text style={styles.resendTimer}>
                                    Resend OTP in {resendTimer}s
                                </Text>
                            ) : (
                                <TouchableOpacity onPress={onResend}>
                                    <Text style={styles.resendText}>Resend OTP</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    otpModalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    otpModalContent: {
        backgroundColor: '#fff',
        borderRadius: 20,
        width: wp('85%'),
        maxHeight: hp('60%'),
    },
    otpModalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: wp('5%'),
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    otpModalTitle: {
        fontSize: hp('2.2%'),
        fontWeight: '700',
        color: '#333',
    },
    modalClose: {
        fontSize: hp('2.5%'),
        color: '#666',
    },
    otpModalBody: {
        padding: wp('5%'),
        alignItems: 'center',
    },
    otpDescription: {
        fontSize: hp('1.7%'),
        color: '#666',
        textAlign: 'center',
        marginBottom: hp('3%'),
        lineHeight: hp('2.2%'),
    },
    otpInput: {
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingVertical: hp('2%'),
        paddingHorizontal: wp('4%'),
        fontSize: hp('2.5%'),
        color: '#000',
        width: wp('60%'),
        marginBottom: hp('3%'),
        letterSpacing: wp('2%'),
    },
    verifyButton: {
        backgroundColor: '#28be99',
        paddingVertical: hp('1.8%'),
        paddingHorizontal: wp('8%'),
        borderRadius: 12,
        marginBottom: hp('2%'),
        minWidth: wp('50%'),
        alignItems: 'center',
    },
    verifyButtonDisabled: {
        backgroundColor: '#ccc',
    },
    verifyButtonText: {
        color: '#fff',
        fontSize: hp('1.8%'),
        fontWeight: '700',
    },
    resendContainer: {
        alignItems: 'center',
    },
    resendTimer: {
        fontSize: hp('1.6%'),
        color: '#666',
    },
    resendText: {
        fontSize: hp('1.6%'),
        color: '#28be99',
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
});

export default OTPModal;