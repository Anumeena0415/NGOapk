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
  { value: 'member', label: 'Member' },
];

const Feedback = ({ navigation }) => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    subject: '',
    address : "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = () => {
    Alert.alert("Feedback Submitted!!")
    // navigation.navigate("MainTabs");
    setFormData('');


  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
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
            {/* Form Container */}
            <View style={styles.formContainer}>
              <Text style={styles.formTitle}>FEEDBACK</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>
                  FullName
                </Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={[styles.input]}
                    placeholder="Full Name"
                    value={formData.fullname}
                    onChangeText={(text) => handleInputChange('fullname', text)}
                    autoCapitalize='words'
                  />
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>
                  Email
                </Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={[styles.input]}
                    placeholder="Email"
                    value={formData.email}
                    onChangeText={(text) => handleInputChange('email', text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>
                  Subject
                </Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={[styles.input]}
                    placeholder="Subject"
                    value={formData.password}
                    onChangeText={(text) => handleInputChange('password', text)}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.label}>Address </Text>
              <TextInput
                style={styles.textArea}
                placeholder="Enter complete address"
                value={formData.address}
                onChangeText={(text) => handleInputChange('address', text)}
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
              />
              {/* Submit Button */}
              <TouchableOpacity
                style={[styles.submitButton, loading && styles.submitButtonDisabled]}
                onPress={handleSubmit}
                disabled={loading}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Feedback;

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
    // backgroundColor: '#f3f3f3ff',
    padding: hp('2%'),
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
  textArea: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    paddingVertical: hp('1.8%'),
    paddingHorizontal: wp('4%'),
    fontSize: hp('1.8%'),
    color: '#000',
    minHeight: hp('15%'),
    textAlignVertical: 'top',
    marginBottom: 10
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
});