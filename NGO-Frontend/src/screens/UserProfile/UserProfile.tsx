import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserProfile = () => {
  const [userData, setUserData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});

  // Fetch user data from AsyncStorage
  const fetchUserData = async () => {
    try {
      const storedData = await AsyncStorage.getItem('userData');
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        console.log('📦 Fetched User Data:', parsedData);
        setUserData(parsedData);
        setEditedData(parsedData); // Initialize edited data
      }
    } catch (error) {
      console.log('❌ Error fetching user data:', error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleEditToggle = () => {
    if (isEditing) {
      // If already editing, save changes
      handleSave();
    } else {
      // Start editing
      setIsEditing(true);
    }
  };

  const handleInputChange = (field, value) => {
    setEditedData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    try {
      // Validation
      if (!editedData.fullName?.trim()) {
        Alert.alert('Error', 'Full name is required');
        return;
      }
      
      if (!editedData.email?.trim()) {
        Alert.alert('Error', 'Email is required');
        return;
      }
      
      if (!editedData.phone?.trim()) {
        Alert.alert('Error', 'Phone number is required');
        return;
      }

      // Save to AsyncStorage
      await AsyncStorage.setItem('userData', JSON.stringify(editedData));
      
      // Update local state
      setUserData(editedData);
      setIsEditing(false);
      
      Alert.alert('Success', 'Profile updated successfully!');
      console.log('💾 Saved User Data:', editedData);
      
    } catch (error) {
      console.log('❌ Error saving user data:', error);
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  const handleCancel = () => {
    // Revert to original data
    setEditedData(userData);
    setIsEditing(false);
  };

  if (!userData) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Loading user data...</Text>
      </View>
    );
  }

  const renderField = (label, field, value, isEditable = true) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}:</Text>
      {isEditing && isEditable ? (
        <TextInput
          style={styles.input}
          value={editedData[field] || ''}
          onChangeText={(text) => handleInputChange(field, text)}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      ) : (
        <Text style={styles.value}>{value}</Text>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>User Profile</Text>
        <TouchableOpacity 
          style={styles.iconContainer}
          onPress={handleEditToggle}
        >
          <Image
            source={require('../../assets/icons/editing.png')}
            style={[styles.editIcon, isEditing && styles.saveIcon]}
          />
          <Text style={styles.editText}>
            {isEditing ? 'Save' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* User Details */}
      <View style={styles.formContainer}>
 
        <Image source={require('../../assets/images/login.png')} style={{width : 80,height: 80,alignSelf : 'center',marginBottom : 20}}/>
        {renderField('Full Name', 'fullName', userData.fullName)}
        {renderField('Email', 'email', userData.email)}
        {renderField('Phone', 'phone', userData.phone)}
        
        {/* Role - Not editable */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Role:</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{userData.role}</Text>
          </View>
        </View>

        {/* Action Buttons (Only visible in edit mode) */}
        {isEditing && (
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={[styles.button, styles.cancelButton]}
              onPress={handleCancel}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
            >
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default UserProfile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28be99ff',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  editIcon: {
    width: 20,
    height: 20,
    tintColor: '#28be99ff',
    marginRight: 6,
  },
  saveIcon: {
    tintColor: '#4CAF50',
  },
  editText: {
    color: '#28be99ff',
    fontWeight: '600',
    fontSize: 16,
  },
  formContainer: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  input: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#28be99ff',
  },
  roleBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  roleText: {
    color: '#28be99ff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  saveButton: {
    backgroundColor: '#28be99ff',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 16,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28be99ff',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E8E8E8',
  },
  additionalActions: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 24,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  actionIcon: {
    width: 20,
    height: 20,
    tintColor: '#666',
    marginRight: 12,
  },
  actionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  logoutText: {
    color: '#FF6B6B',
  },
});