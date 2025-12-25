// Example usage of baseUrl configuration
// This file shows how to use the API endpoints in your React Native components

import { API_ENDPOINTS, buildUrl, buildUrlWithQuery } from './baseUrl';

// Example 1: Simple API call
const loginUser = async (email, password) => {
  try {
    const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Example 2: API call with dynamic ID
const deleteGalleryItem = async (galleryId, authToken) => {
  try {
    const url = buildUrl(API_ENDPOINTS.GALLERY.DELETE, galleryId);
    
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      },
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Delete gallery error:', error);
    throw error;
  }
};

// Example 3: API call with query parameters
const getAllGalleries = async (page = 1, limit = 10) => {
  try {
    const url = buildUrlWithQuery(API_ENDPOINTS.GALLERY.GET_ALL, {
      page,
      limit,
    });
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get galleries error:', error);
    throw error;
  }
};

// Example 4: File upload API call
const createGallery = async (formData, authToken) => {
  try {
    const response = await fetch(API_ENDPOINTS.GALLERY.CREATE, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        // Don't set Content-Type for FormData, let the browser set it
      },
      body: formData, // FormData object with images
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Create gallery error:', error);
    throw error;
  }
};

// Example 5: Register donor with file upload
const registerDonor = async (donorData, paymentProofFile, authToken) => {
  try {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(donorData).forEach(key => {
      formData.append(key, donorData[key]);
    });
    
    // Add file
    if (paymentProofFile) {
      formData.append('uploadPaymentProof', paymentProofFile);
    }
    
    const response = await fetch(API_ENDPOINTS.DONOR.REGISTER, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
      body: formData,
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Register donor error:', error);
    throw error;
  }
};

// Example 6: Using with React Native's fetch or axios
import axios from 'axios';

const apiClient = axios.create({
  baseURL: API_ENDPOINTS.AUTH.BASE,
  timeout: 10000,
});

// Add request interceptor for auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken(); // Your token retrieval function
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Example usage with axios
const getUserProfile = async () => {
  try {
    const response = await apiClient.get('/me');
    return response.data;
  } catch (error) {
    console.error('Get profile error:', error);
    throw error;
  }
};

// Example 7: React Native component usage
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';

const GalleryScreen = () => {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGalleries();
  }, []);

  const fetchGalleries = async () => {
    try {
      setLoading(true);
      const data = await getAllGalleries(1, 20);
      setGalleries(data.galleries || []);
    } catch (error) {
      console.error('Failed to fetch galleries:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <Text>Gallery</Text>
      <FlatList
        data={galleries}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Text>{item.title}</Text>
        )}
      />
    </View>
  );
};

export {
  loginUser,
  deleteGalleryItem,
  getAllGalleries,
  createGallery,
  registerDonor,
  getUserProfile,
  GalleryScreen,
};