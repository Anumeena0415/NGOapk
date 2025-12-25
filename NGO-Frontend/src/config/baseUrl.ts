// Base URL Configuration for NGO Backend API (TypeScript Version)
// This file centralizes all API endpoint configurations with type safety

// Types for API configuration
interface ApiEndpoints {
  AUTH: {
    BASE: string;
    REGISTER: string;
    LOGIN: string;
    CHANGE_PASSWORD: string;
    FORGOT_PASSWORD: string;
    VERIFY_RESET_OTP: string;
    RESET_PASSWORD: string;
    CONTACT_US: string;
    ME: string;
    PROFILE: string;
    UPDATE_ME: string;
    UPDATE_PROFILE: string;
    CREATE_VOLUNTEER_BY_ADMIN: string;
    CREATE_MEMBER: string;
    GET_ALL_VOLUNTEERS: string;
    GET_ALL_MEMBERS: string;
    GIVE_CERTIFICATION: string;
    GET_CERTIFICATE_BY_MEMBER: string;
    GET_ALL_CERTIFICATION: string;
    ADMIN_DASHBOARD: string;
    RECENT_ACTIVITY: string;
  };
  GALLERY: {
    BASE: string;
    CREATE: string;
    GET_ALL: string;
    DELETE: string;
  };
  DONATION: {
    BASE: string;
    CREATE_ORDER: string;
    VERIFY_PAYMENT: string;
    USER_DONATIONS: string;
    DONOR_STATS: string;
    RECENT_DONATIONS: string;
    TEST_UPDATE: string;
  };
  VOLUNTEER: {
    BASE: string;
    REGISTER: string;
    GET_ALL: string;
    UPDATE_STATUS: string;
  };
  BENEFICIARY: {
    BASE: string;
    REGISTER: string;
    GET_ALL: string;
    UPDATE_STATUS: string;
    DELETE: string;
  };
  MEMBER: {
    BASE: string;
    REGISTER: string;
    GET_ALL: string;
    UPDATE_STATUS: string;
  };
  CERTIFICATE: {
    BASE: string;
    GENERATE: string;
    GET_ALL: string;
    VERIFY: string;
    DELETE: string;
    UPDATE: string;
    PDF: string;
    SEND_EMAIL: string;
  };
  DONOR: {
    BASE: string;
    REGISTER: string;
    PROFILE: string;
    DONATIONS: string;
    DASHBOARD: string;
  };
  FUNDRAISING: {
    BASE: string;
    GET_ALL: string;
    CREATE: string;
    UPDATE: string;
    DELETE: string;
  };
  AUDIT_REPORT: {
    BASE: string;
    GENERATE: string;
    PDF: string;
  };
  UTILITY: {
    ROOT: string;
    HEALTH: string;
    TEST: string;
    TEST_REGISTER: string;
    TEST_DONATION: string;
    DATA: string;
    CHECK_DONATIONS: string;
  };
  STATIC: {
    UPLOADS: string;
    PDF: string;
  };
}

// Environment-based base URL configuration
const getBaseUrl = (): string => {
  // Check if running in development or production
  if (__DEV__) {
    // Development URLs - you can switch between these as needed
    return 'http://192.168.1.11:3000'; // Local backend server (working IP)
    // return 'http://localhost:3000'; // Local backend server
    // return 'http://10.0.2.2:3000'; // Android emulator special IP
  } else {
    // Production URL - replace with your deployed backend URL
    return 'https://your-production-backend-url.com';
    // return 'https://orbosis-ngo-backend.herokuapp.com'; // Example production URL
  }
};

// Base URL
export const BASE_URL: string = getBaseUrl();

// API Endpoints Configuration
export const API_ENDPOINTS: ApiEndpoints = {
  // Authentication APIs
  AUTH: {
    BASE: `${BASE_URL}/api/auth`,
    REGISTER: `${BASE_URL}/api/auth/signup/create-password`,
    LOGIN: `${BASE_URL}/api/auth/login`,
    CHANGE_PASSWORD: `${BASE_URL}/api/auth/changePassword`,
    FORGOT_PASSWORD: `${BASE_URL}/api/auth/forgotPassword`,
    VERIFY_RESET_OTP: `${BASE_URL}/api/auth/verifyResetOtp`,
    RESET_PASSWORD: `${BASE_URL}/api/auth/resetPassword`,
    CONTACT_US: `${BASE_URL}/api/auth/contactUs`,
    ME: `${BASE_URL}/api/auth/me`,
    PROFILE: `${BASE_URL}/api/auth/profile`,
    UPDATE_ME: `${BASE_URL}/api/auth/updateMe`,
    UPDATE_PROFILE: `${BASE_URL}/api/auth/updateProfile`,
    CREATE_VOLUNTEER_BY_ADMIN: `${BASE_URL}/api/auth/createVolunteerByAdmin`,
    CREATE_MEMBER: `${BASE_URL}/api/auth/createMember`,
    GET_ALL_VOLUNTEERS: `${BASE_URL}/api/auth/getAllVolunteers`,
    GET_ALL_MEMBERS: `${BASE_URL}/api/auth/getAllMembers`,
    GIVE_CERTIFICATION: `${BASE_URL}/api/auth/givenCerification`, // + /:userId
    GET_CERTIFICATE_BY_MEMBER: `${BASE_URL}/api/auth/getCertificateByMemberDetails`,
    GET_ALL_CERTIFICATION: `${BASE_URL}/api/auth/getAllCertification`,
    ADMIN_DASHBOARD: `${BASE_URL}/api/auth/getAdminDashboard`,
    RECENT_ACTIVITY: `${BASE_URL}/api/auth/getRecentActivity`,
  },

  // Gallery APIs
  GALLERY: {
    BASE: `${BASE_URL}/api/gallery`,
    CREATE: `${BASE_URL}/api/gallery/createGallery`,
    GET_ALL: `${BASE_URL}/api/gallery/getAllGallery`,
    DELETE: `${BASE_URL}/api/gallery/deleteGallery`, // + /:id
  },

  // Donation APIs
  DONATION: {
    BASE: `${BASE_URL}/api/donation`,
    CREATE_ORDER: `${BASE_URL}/api/donation/createOrder`,
    VERIFY_PAYMENT: `${BASE_URL}/api/donation/verifyPayment`,
    USER_DONATIONS: `${BASE_URL}/api/donation/user-donations`,
    DONOR_STATS: `${BASE_URL}/api/donation/donor-stats`,
    RECENT_DONATIONS: `${BASE_URL}/api/donation/recent-donations`,
    TEST_UPDATE: `${BASE_URL}/api/donation/test-update`,
  },

  // Volunteer APIs
  VOLUNTEER: {
    BASE: `${BASE_URL}/api/volunteer`,
    REGISTER: `${BASE_URL}/api/volunteer/register`,
    GET_ALL: `${BASE_URL}/api/volunteer/all`,
    UPDATE_STATUS: `${BASE_URL}/api/volunteer/status`, // + /:id
  },

  // Beneficiary APIs
  BENEFICIARY: {
    BASE: `${BASE_URL}/api/beneficiary`,
    REGISTER: `${BASE_URL}/api/beneficiary/register`,
    GET_ALL: `${BASE_URL}/api/beneficiary/all`,
    UPDATE_STATUS: `${BASE_URL}/api/beneficiary/status`, // + /:id
    DELETE: `${BASE_URL}/api/beneficiary/delete`, // + /:id
  },

  // Member APIs
  MEMBER: {
    BASE: `${BASE_URL}/api/member`,
    REGISTER: `${BASE_URL}/api/member/register`,
    GET_ALL: `${BASE_URL}/api/member/all`,
    UPDATE_STATUS: `${BASE_URL}/api/member/status`, // + /:id
  },

  // Certificate APIs
  CERTIFICATE: {
    BASE: `${BASE_URL}/api/certificate`,
    GENERATE: `${BASE_URL}/api/certificate/generate`,
    GET_ALL: `${BASE_URL}/api/certificate/all`,
    VERIFY: `${BASE_URL}/api/certificate/verify`, // + /:id
    DELETE: `${BASE_URL}/api/certificate/delete`, // + /:id
    UPDATE: `${BASE_URL}/api/certificate/update`, // + /:id
    PDF: `${BASE_URL}/api/certificate/pdf`, // + /:id
    SEND_EMAIL: `${BASE_URL}/api/certificate/send-email`,
  },

  // Donor APIs
  DONOR: {
    BASE: `${BASE_URL}/api/donor`,
    REGISTER: `${BASE_URL}/api/donor/regesterDonor`,
    PROFILE: `${BASE_URL}/api/donor/profile`,
    DONATIONS: `${BASE_URL}/api/donor/donations`,
    DASHBOARD: `${BASE_URL}/api/donor/dashboard`,
  },

  // Fundraising APIs
  FUNDRAISING: {
    BASE: `${BASE_URL}/api/fundraising`,
    GET_ALL: `${BASE_URL}/api/fundraising`,
    CREATE: `${BASE_URL}/api/fundraising`,
    UPDATE: `${BASE_URL}/api/fundraising`, // + /:id
    DELETE: `${BASE_URL}/api/fundraising`, // + /:id
  },

  // Audit Report APIs
  AUDIT_REPORT: {
    BASE: `${BASE_URL}/api/report`,
    GENERATE: `${BASE_URL}/api/report/generate`,
    PDF: `${BASE_URL}/api/report/pdf`,
  },

  // Utility Endpoints
  UTILITY: {
    ROOT: `${BASE_URL}/`,
    HEALTH: `${BASE_URL}/health`,
    TEST: `${BASE_URL}/test`,
    TEST_REGISTER: `${BASE_URL}/test-register`,
    TEST_DONATION: `${BASE_URL}/test-donation`,
    DATA: `${BASE_URL}/data`,
    CHECK_DONATIONS: `${BASE_URL}/check-donations`,
  },

  // Static File URLs
  STATIC: {
    UPLOADS: `${BASE_URL}/uploads`,
    PDF: `${BASE_URL}/pdf`,
  },
};

// Helper function to build dynamic URLs
export const buildUrl = (baseUrl: string, id: string | number): string => `${baseUrl}/${id}`;

// Helper function to build query parameters
export const buildUrlWithQuery = (baseUrl: string, params: Record<string, any>): string => {
  const queryString = Object.keys(params)
    .filter(key => params[key] !== undefined && params[key] !== null)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
};

// Export default configuration
export default {
  BASE_URL,
  API_ENDPOINTS,
  buildUrl,
  buildUrlWithQuery,
};