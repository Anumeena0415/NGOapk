// API Service - Ready-to-use API functions
// This file provides pre-built API functions for all endpoints

import { API_ENDPOINTS, buildUrl, buildUrlWithQuery } from './baseUrl';

// Helper function to get auth token (implement based on your storage solution)
const getAuthToken = () => {
  // Replace with your token retrieval logic
  // Example: return AsyncStorage.getItem('authToken');
  return null;
};

// Generic API call function
const apiCall = async (url, options = {}) => {
  try {
    const token = await getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token && !options.skipAuth) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'API call failed');
    }

    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};

// Authentication API Services
export const AuthService = {
  register: (userData) => 
    apiCall(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
      skipAuth: true,
    }),

  login: (email, password) => 
    apiCall(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      skipAuth: true,
    }),

  changePassword: (oldPassword, newPassword) => 
    apiCall(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, {
      method: 'POST',
      body: JSON.stringify({ oldPassword, newPassword }),
    }),

  forgotPassword: (email) => 
    apiCall(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, {
      method: 'POST',
      body: JSON.stringify({ email }),
      skipAuth: true,
    }),

  verifyResetOtp: (email, otp) => 
    apiCall(API_ENDPOINTS.AUTH.VERIFY_RESET_OTP, {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
      skipAuth: true,
    }),

  resetPassword: (email, otp, newPassword) => 
    apiCall(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
      method: 'POST',
      body: JSON.stringify({ email, otp, newPassword }),
      skipAuth: true,
    }),

  contactUs: (contactData) => 
    apiCall(API_ENDPOINTS.AUTH.CONTACT_US, {
      method: 'POST',
      body: JSON.stringify(contactData),
      skipAuth: true,
    }),

  getProfile: () => 
    apiCall(API_ENDPOINTS.AUTH.ME, { method: 'GET' }),

  updateProfile: (formData) => 
    apiCall(API_ENDPOINTS.AUTH.UPDATE_ME, {
      method: 'PUT',
      body: formData,
      headers: {}, // Remove Content-Type for FormData
    }),

  getAdminDashboard: () => 
    apiCall(API_ENDPOINTS.AUTH.ADMIN_DASHBOARD, { method: 'GET' }),

  getRecentActivity: () => 
    apiCall(API_ENDPOINTS.AUTH.RECENT_ACTIVITY, { method: 'GET' }),
};

// Gallery API Services
export const GalleryService = {
  create: (formData) => 
    apiCall(API_ENDPOINTS.GALLERY.CREATE, {
      method: 'POST',
      body: formData,
      headers: {}, // Remove Content-Type for FormData
    }),

  getAll: (page = 1, limit = 10) => {
    const url = buildUrlWithQuery(API_ENDPOINTS.GALLERY.GET_ALL, { page, limit });
    return apiCall(url, { method: 'GET', skipAuth: true });
  },

  delete: (id) => 
    apiCall(buildUrl(API_ENDPOINTS.GALLERY.DELETE, id), { method: 'DELETE' }),
};

// Donation API Services (Note: These are actually in /api/donation route)
export const DonationService = {
  registerDonor: async (formData) => {
    try {
      console.log('🚀 Sending donation data...');
      
      // Log FormData contents for debugging
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }
      
      const response = await fetch(`${BASE_URL}/api/donation/regesterDonor`, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header for FormData
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || data.error || 'Donation failed');
      }

      return data;
    } catch (error) {
      console.error('Donation API Error:', error);
      throw error;
    }
  },

  getProfile: () => 
    apiCall(`${BASE_URL}/api/donation/profile`, { method: 'GET', skipAuth: true }),

  updateProfile: (profileData) => 
    apiCall(`${BASE_URL}/api/donation/profile`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),

  getDonations: () => 
    apiCall(`${BASE_URL}/api/donation/donations`, { method: 'GET' }),

  getDashboard: () => 
    apiCall(`${BASE_URL}/api/donation/dashboard`, { method: 'GET', skipAuth: true }),
};

// Volunteer API Services
export const VolunteerService = {
  register: (formData) => 
    apiCall(API_ENDPOINTS.VOLUNTEER.REGISTER, {
      method: 'POST',
      body: formData,
      headers: {}, // Remove Content-Type for FormData
      skipAuth: true,
    }),

  getAll: () => 
    apiCall(API_ENDPOINTS.VOLUNTEER.GET_ALL, { method: 'GET', skipAuth: true }),

  updateStatus: (id, status) => 
    apiCall(buildUrl(API_ENDPOINTS.VOLUNTEER.UPDATE_STATUS, id), {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};

// Beneficiary API Services
export const BeneficiaryService = {
  register: (beneficiaryData) => 
    apiCall(API_ENDPOINTS.BENEFICIARY.REGISTER, {
      method: 'POST',
      body: JSON.stringify(beneficiaryData),
      skipAuth: true,
    }),

  getAll: () => 
    apiCall(API_ENDPOINTS.BENEFICIARY.GET_ALL, { method: 'GET', skipAuth: true }),

  updateStatus: (id, status) => 
    apiCall(buildUrl(API_ENDPOINTS.BENEFICIARY.UPDATE_STATUS, id), {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  delete: (id) => 
    apiCall(buildUrl(API_ENDPOINTS.BENEFICIARY.DELETE, id), { method: 'DELETE' }),
};

// Member API Services
export const MemberService = {
  register: (memberData) => 
    apiCall(API_ENDPOINTS.MEMBER.REGISTER, {
      method: 'POST',
      body: JSON.stringify(memberData),
      skipAuth: true,
    }),

  getAll: () => 
    apiCall(API_ENDPOINTS.MEMBER.GET_ALL, { method: 'GET', skipAuth: true }),

  updateStatus: (id, status) => 
    apiCall(buildUrl(API_ENDPOINTS.MEMBER.UPDATE_STATUS, id), {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};

// Certificate API Services
export const CertificateService = {
  generate: (certificateData) => 
    apiCall(API_ENDPOINTS.CERTIFICATE.GENERATE, {
      method: 'POST',
      body: JSON.stringify(certificateData),
      skipAuth: true,
    }),

  getAll: () => 
    apiCall(API_ENDPOINTS.CERTIFICATE.GET_ALL, { method: 'GET', skipAuth: true }),

  verify: (id) => 
    apiCall(buildUrl(API_ENDPOINTS.CERTIFICATE.VERIFY, id), { 
      method: 'GET', 
      skipAuth: true 
    }),

  delete: (id) => 
    apiCall(buildUrl(API_ENDPOINTS.CERTIFICATE.DELETE, id), { method: 'DELETE' }),

  update: (id, updateData) => 
    apiCall(buildUrl(API_ENDPOINTS.CERTIFICATE.UPDATE, id), {
      method: 'PATCH',
      body: JSON.stringify(updateData),
    }),

  downloadPDF: (id) => 
    buildUrl(API_ENDPOINTS.CERTIFICATE.PDF, id), // Return URL for download

  sendEmail: (emailData) => 
    apiCall(API_ENDPOINTS.CERTIFICATE.SEND_EMAIL, {
      method: 'POST',
      body: JSON.stringify(emailData),
      skipAuth: true,
    }),
};

// Donor API Services (Separate from Donation - these are in /api/donor route)
export const DonorService = {
  register: (formData) => 
    apiCall(API_ENDPOINTS.DONOR.REGISTER, {
      method: 'POST',
      body: formData,
      headers: {}, // Remove Content-Type for FormData
    }),

  getProfile: () => 
    apiCall(API_ENDPOINTS.DONOR.PROFILE, { method: 'GET' }),

  getHistory: () => 
    apiCall(`${BASE_URL}/api/donor/history`, { method: 'GET' }),

  getDashboard: () => 
    apiCall(API_ENDPOINTS.DONOR.DASHBOARD, { method: 'GET' }),

  getReceipt: (id) => 
    apiCall(`${BASE_URL}/api/donor/receipt/${id}`, { method: 'GET' }),
};

// Fundraising API Services
export const FundraisingService = {
  getAll: () => 
    apiCall(API_ENDPOINTS.FUNDRAISING.GET_ALL, { method: 'GET', skipAuth: true }),

  create: (formData) => 
    apiCall(API_ENDPOINTS.FUNDRAISING.CREATE, {
      method: 'POST',
      body: formData,
      headers: {}, // Remove Content-Type for FormData
    }),

  update: (id, formData) => 
    apiCall(buildUrl(API_ENDPOINTS.FUNDRAISING.UPDATE, id), {
      method: 'PUT',
      body: formData,
      headers: {}, // Remove Content-Type for FormData
    }),

  delete: (id) => 
    apiCall(buildUrl(API_ENDPOINTS.FUNDRAISING.DELETE, id), { method: 'DELETE' }),
};

// Audit Report API Services
export const AuditReportService = {
  generate: (reportData) => 
    apiCall(API_ENDPOINTS.AUDIT_REPORT.GENERATE, {
      method: 'POST',
      body: JSON.stringify(reportData),
    }),

  generatePDF: (pdfData) => 
    apiCall(API_ENDPOINTS.AUDIT_REPORT.PDF, {
      method: 'POST',
      body: JSON.stringify(pdfData),
    }),
};

// Utility API Services
export const UtilityService = {
  healthCheck: () => 
    apiCall(API_ENDPOINTS.UTILITY.HEALTH, { method: 'GET', skipAuth: true }),

  test: () => 
    apiCall(API_ENDPOINTS.UTILITY.TEST, { method: 'GET', skipAuth: true }),

  checkDonations: () => 
    apiCall(API_ENDPOINTS.UTILITY.CHECK_DONATIONS, { method: 'GET', skipAuth: true }),
};

// Additional API Services that were missing

// Real Donation API Services (Razorpay integration - if implemented)
export const RazorpayDonationService = {
  createOrder: (orderData) => 
    apiCall(`${BASE_URL}/api/donation/createOrder`, {
      method: 'POST',
      body: JSON.stringify(orderData),
      skipAuth: true,
    }),

  verifyPayment: (paymentData) => 
    apiCall(`${BASE_URL}/api/donation/verifyPayment`, {
      method: 'POST',
      body: JSON.stringify(paymentData),
      skipAuth: true,
    }),

  getUserDonations: () => 
    apiCall(`${BASE_URL}/api/donation/user-donations`, { method: 'GET' }),

  getDonorStats: () => 
    apiCall(`${BASE_URL}/api/donation/donor-stats`, { method: 'GET' }),

  getRecentDonations: () => 
    apiCall(`${BASE_URL}/api/donation/recent-donations`, { method: 'GET' }),
};

// Complete API Service Collection
export const APIServices = {
  // Authentication
  auth: AuthService,
  
  // Content Management
  gallery: GalleryService,
  
  // User Management
  volunteer: VolunteerService,
  beneficiary: BeneficiaryService,
  member: MemberService,
  
  // Donations & Fundraising
  donation: DonationService,        // Simple donation registration
  donor: DonorService,             // Donor profile management
  razorpay: RazorpayDonationService, // Razorpay payment integration
  fundraising: FundraisingService,  // Campaign management
  
  // Certificates & Reports
  certificate: CertificateService,
  auditReport: AuditReportService,
  
  // Utilities
  utility: UtilityService,
};

// Export all services
export default {
  AuthService,
  GalleryService,
  DonationService,
  VolunteerService,
  BeneficiaryService,
  MemberService,
  CertificateService,
  DonorService,
  FundraisingService,
  AuditReportService,
  UtilityService,
  RazorpayDonationService,
  APIServices,
};