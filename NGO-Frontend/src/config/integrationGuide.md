# NGO Backend API Integration Guide

## 🚀 Quick Start

### 1. Import API Services
```javascript
import { AuthService, DonationService, VolunteerService } from './config/apiService';
// Or import specific services
import { APIServices } from './config/apiService';
```

### 2. Basic Usage Examples

#### User Authentication
```javascript
// Register User
const registerUser = async (userData) => {
  try {
    const response = await AuthService.register({
      fullName: "John Doe",
      email: "john@example.com",
      password: "password123"
    });
    console.log('Registration successful:', response);
  } catch (error) {
    console.error('Registration failed:', error.message);
  }
};

// Login User
const loginUser = async (email, password) => {
  try {
    const response = await AuthService.login(email, password);
    // Store token for future requests
    await AsyncStorage.setItem('authToken', response.token);
    return response;
  } catch (error) {
    console.error('Login failed:', error.message);
  }
};
```

#### Volunteer Registration
```javascript
const registerVolunteer = async (volunteerData, idProofFile) => {
  try {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(volunteerData).forEach(key => {
      formData.append(key, volunteerData[key]);
    });
    
    // Add ID proof file
    if (idProofFile) {
      formData.append('uploadIdProof', {
        uri: idProofFile.uri,
        type: idProofFile.type,
        name: idProofFile.name,
      });
    }
    
    const response = await VolunteerService.register(formData);
    console.log('Volunteer registered:', response);
  } catch (error) {
    console.error('Volunteer registration failed:', error.message);
  }
};
```

#### Donation Registration
```javascript
const registerDonation = async (donationData, paymentProofFile) => {
  try {
    const formData = new FormData();
    
    // Add donation details
    formData.append('fullName', donationData.fullName);
    formData.append('email', donationData.email);
    formData.append('contactNumber', donationData.contactNumber);
    formData.append('address', donationData.address);
    formData.append('donationAmount', donationData.amount);
    formData.append('fundraisingId', donationData.campaignId || ''); // Optional
    
    // Add payment proof
    if (paymentProofFile) {
      formData.append('uploadPaymentProof', {
        uri: paymentProofFile.uri,
        type: paymentProofFile.type,
        name: paymentProofFile.name,
      });
    }
    
    const response = await DonationService.registerDonor(formData);
    console.log('Donation registered:', response);
  } catch (error) {
    console.error('Donation registration failed:', error.message);
  }
};
```

#### Gallery Management
```javascript
const createGallery = async (galleryData, imageFiles) => {
  try {
    const formData = new FormData();
    
    formData.append('title', galleryData.title);
    formData.append('description', galleryData.description);
    
    // Add multiple images (max 10)
    imageFiles.forEach((file, index) => {
      formData.append('galleryImages', {
        uri: file.uri,
        type: file.type,
        name: file.name || `image_${index}.jpg`,
      });
    });
    
    const response = await GalleryService.create(formData);
    console.log('Gallery created:', response);
  } catch (error) {
    console.error('Gallery creation failed:', error.message);
  }
};
```

#### Fundraising Campaigns
```javascript
const createCampaign = async (campaignData, imageFile) => {
  try {
    const formData = new FormData();
    
    formData.append('title', campaignData.title);
    formData.append('description', campaignData.description);
    formData.append('targetAmount', campaignData.targetAmount);
    
    if (imageFile) {
      formData.append('image', {
        uri: imageFile.uri,
        type: imageFile.type,
        name: imageFile.name,
      });
    }
    
    const response = await FundraisingService.create(formData);
    console.log('Campaign created:', response);
  } catch (error) {
    console.error('Campaign creation failed:', error.message);
  }
};

// Get all campaigns
const getCampaigns = async () => {
  try {
    const campaigns = await FundraisingService.getAll();
    return campaigns;
  } catch (error) {
    console.error('Failed to fetch campaigns:', error.message);
  }
};
```

## 📱 React Native Component Examples

### Authentication Screen
```javascript
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert } from 'react-native';
import { AuthService } from '../config/apiService';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      setLoading(true);
      const response = await AuthService.login(email, password);
      
      // Store token
      await AsyncStorage.setItem('authToken', response.token);
      
      // Navigate to main app
      navigation.navigate('MainTabs');
      
    } catch (error) {
      Alert.alert('Login Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />
      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        style={{ backgroundColor: '#007bff', padding: 15, borderRadius: 5 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Campaign List Screen
```javascript
import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, Image, TouchableOpacity } from 'react-native';
import { FundraisingService } from '../config/apiService';

const CampaignListScreen = ({ navigation }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      const response = await FundraisingService.getAll();
      setCampaigns(response.data || []);
    } catch (error) {
      console.error('Failed to load campaigns:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderCampaign = ({ item }) => (
    <TouchableOpacity
      style={{ padding: 15, borderBottomWidth: 1, borderColor: '#eee' }}
      onPress={() => navigation.navigate('CampaignDetails', { campaign: item })}
    >
      {item.image && (
        <Image
          source={{ uri: `http://localhost:3000/uploads/${item.image}` }}
          style={{ width: '100%', height: 200, borderRadius: 10 }}
        />
      )}
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 10 }}>
        {item.title}
      </Text>
      <Text style={{ color: '#666', marginTop: 5 }}>
        {item.description}
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
        <Text style={{ fontWeight: 'bold' }}>
          Raised: ₹{item.payment || 0}
        </Text>
        <Text style={{ color: '#666' }}>
          Target: ₹{item.targetAmount}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading campaigns...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={campaigns}
        renderItem={renderCampaign}
        keyExtractor={(item) => item._id}
        refreshing={loading}
        onRefresh={loadCampaigns}
      />
    </View>
  );
};
```

## 🔐 Authentication Token Management

### Setup Token Storage
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Update the getAuthToken function in apiService.js
const getAuthToken = async () => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    return token;
  } catch (error) {
    console.error('Failed to get auth token:', error);
    return null;
  }
};

// Store token after login
const storeAuthToken = async (token) => {
  try {
    await AsyncStorage.setItem('authToken', token);
  } catch (error) {
    console.error('Failed to store auth token:', error);
  }
};

// Remove token on logout
const removeAuthToken = async () => {
  try {
    await AsyncStorage.removeItem('authToken');
  } catch (error) {
    console.error('Failed to remove auth token:', error);
  }
};
```

## 📊 Data Fetching Patterns

### Loading States
```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const fetchData = async () => {
  try {
    setLoading(true);
    setError(null);
    const response = await APIService.getData();
    setData(response.data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

### Error Handling
```javascript
const handleApiError = (error) => {
  if (error.message.includes('401')) {
    // Unauthorized - redirect to login
    navigation.navigate('Login');
  } else if (error.message.includes('403')) {
    // Forbidden - show access denied
    Alert.alert('Access Denied', 'You do not have permission to perform this action');
  } else {
    // General error
    Alert.alert('Error', error.message);
  }
};
```

## 🎯 Integration Checklist

### ✅ Authentication Flow
- [ ] User registration
- [ ] User login
- [ ] Token storage
- [ ] Auto-login on app start
- [ ] Logout functionality
- [ ] Password reset flow

### ✅ Core Features
- [ ] Volunteer registration
- [ ] Beneficiary registration
- [ ] Member registration
- [ ] Donation processing
- [ ] Campaign management
- [ ] Gallery management

### ✅ File Uploads
- [ ] Profile pictures
- [ ] ID proof documents
- [ ] Payment proof documents
- [ ] Gallery images
- [ ] Campaign images

### ✅ Data Display
- [ ] User profiles
- [ ] Campaign lists
- [ ] Gallery displays
- [ ] Donation history
- [ ] Certificates

### ✅ Admin Features
- [ ] Admin dashboard
- [ ] User management
- [ ] Certificate generation
- [ ] Audit reports

## 🔧 Environment Configuration

### Development
```javascript
// In baseUrl.js
const BASE_URL = 'http://localhost:3000';
```

### Production
```javascript
// In baseUrl.js
const BASE_URL = 'https://your-production-domain.com';
```

### Physical Device Testing
```javascript
// Replace with your computer's IP address
const BASE_URL = 'http://192.168.1.100:3000';
```

## 📝 Notes

1. **File Uploads**: Always use FormData for file uploads
2. **Authentication**: Most endpoints require authentication token
3. **Error Handling**: Implement proper error handling for all API calls
4. **Loading States**: Show loading indicators during API calls
5. **Offline Support**: Consider implementing offline data caching
6. **Image URLs**: Prepend base URL to image paths from server
7. **Validation**: Validate data before sending to API
8. **Security**: Never store sensitive data in plain text

This integration guide covers all the APIs available in your NGO backend. Use the appropriate service based on your feature requirements!