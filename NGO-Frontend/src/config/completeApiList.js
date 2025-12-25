// Complete API List for NGO Backend Integration
// Base URL: http://localhost:3000

export const COMPLETE_API_LIST = {
  
  // ==================== AUTHENTICATION APIs (/api/auth) ====================
  AUTH: {
    // Public endpoints
    INFO: 'GET /api/auth/',                                    // API info
    REGISTER: 'POST /api/auth/register',                       // User registration
    LOGIN: 'POST /api/auth/login',                            // User login
    CHANGE_PASSWORD: 'POST /api/auth/changePassword',          // Change password
    FORGOT_PASSWORD: 'POST /api/auth/forgotPassword',          // Forgot password
    VERIFY_RESET_OTP: 'POST /api/auth/verifyResetOtp',        // Verify OTP
    RESET_PASSWORD: 'POST /api/auth/resetPassword',           // Reset password
    CONTACT_US: 'POST /api/auth/contactUs',                   // Contact form
    GET_CERTIFICATE_BY_MEMBER: 'GET /api/auth/getCertificateByMemberDetails', // Get certificate by member details
    
    // Protected endpoints (require auth)
    GET_PROFILE: 'GET /api/auth/me',                          // Get current user
    GET_PROFILE_ALT: 'GET /api/auth/profile',                 // Alternative profile endpoint
    UPDATE_PROFILE: 'PUT /api/auth/updateMe',                 // Update profile with image
    UPDATE_PROFILE_ALT: 'PUT /api/auth/updateProfile',        // Update profile without image
    GET_ALL_VOLUNTEERS: 'GET /api/auth/getAllVolunteers',     // Get all volunteers
    ADMIN_DASHBOARD: 'GET /api/auth/getAdminDashboard',       // Admin dashboard
    RECENT_ACTIVITY: 'GET /api/auth/getRecentActivity',       // Recent activity
    
    // Admin/Volunteer only
    CREATE_VOLUNTEER_BY_ADMIN: 'POST /api/auth/createVolunteerByAdmin', // Create volunteer (Admin)
    CREATE_MEMBER: 'POST /api/auth/createMember',             // Create member (Admin/Volunteer)
    GET_ALL_MEMBERS: 'GET /api/auth/getAllMembers',           // Get all members (Admin/Volunteer)
    GIVE_CERTIFICATION: 'POST /api/auth/givenCerification/:userId', // Give certificate (Admin/Volunteer)
    GET_ALL_CERTIFICATION: 'GET /api/auth/getAllCertification', // Get all certificates (Admin/Volunteer)
  },

  // ==================== GALLERY APIs (/api/gallery) ====================
  GALLERY: {
    CREATE: 'POST /api/gallery/createGallery',                // Create gallery (Admin/Volunteer, max 10 images)
    GET_ALL: 'GET /api/gallery/getAllGallery',               // Get all galleries (Public)
    DELETE: 'DELETE /api/gallery/deleteGallery/:id',         // Delete gallery (Admin/Volunteer)
  },

  // ==================== DONATION APIs (/api/donation) ====================
  DONATION: {
    REGISTER_DONOR: 'POST /api/donation/regesterDonor',      // Register donor with payment proof
    PROFILE: 'GET /api/donation/profile',                    // Get donor profile
    UPDATE_PROFILE: 'PUT /api/donation/profile',             // Update donor profile (Auth required)
    GET_DONATIONS: 'GET /api/donation/donations',            // Get donor donations (Auth required)
    DASHBOARD: 'GET /api/donation/dashboard',                // Donor dashboard
  },

  // ==================== VOLUNTEER APIs (/api/volunteer) ====================
  VOLUNTEER: {
    REGISTER: 'POST /api/volunteer/register',                // Register volunteer with ID proof
    GET_ALL: 'GET /api/volunteer/all',                       // Get all volunteers
    GET_BY_ID: 'GET /api/volunteer/:id',                     // Get volunteer by ID
    UPDATE_STATUS: 'PUT /api/volunteer/status/:id',          // Update volunteer status
  },

  // ==================== BENEFICIARY APIs (/api/beneficiary) ====================
  BENEFICIARY: {
    REGISTER: 'POST /api/beneficiary/register',              // Register beneficiary
    GET_ALL: 'GET /api/beneficiary/all',                     // Get all beneficiaries
    UPDATE_STATUS: 'PUT /api/beneficiary/status/:id',        // Update beneficiary status
    DELETE: 'DELETE /api/beneficiary/delete/:id',            // Delete beneficiary
  },

  // ==================== MEMBER APIs (/api/member) ====================
  MEMBER: {
    REGISTER: 'POST /api/member/register',                   // Register member
    APPROVE: 'POST /api/member/approve',                     // Approve member
    GET_ALL: 'GET /api/member/all',                          // Get all members (Auth required)
    UPDATE_STATUS: 'PUT /api/member/status/:id',             // Update member status (Admin/Volunteer)
  },

  // ==================== CERTIFICATE APIs (/api/certificate) ====================
  CERTIFICATE: {
    GENERATE: 'POST /api/certificate/generate',              // Generate certificate
    GET_ALL: 'GET /api/certificate/all',                     // Get all certificates
    VERIFY: 'GET /api/certificate/verify/:id',               // Verify certificate
    DELETE: 'DELETE /api/certificate/delete/:id',            // Delete certificate
    UPDATE: 'PATCH /api/certificate/update/:id',             // Update certificate
    DOWNLOAD_PDF: 'GET /api/certificate/pdf/:id',            // Download certificate PDF
    SEND_EMAIL: 'POST /api/certificate/send-email',          // Send certificate via email
  },

  // ==================== DONOR APIs (/api/donor) ====================
  DONOR: {
    REGISTER: 'POST /api/donor/regesterDonor',               // Register donor (Auth required)
    GET_PROFILE: 'GET /api/donor/profile',                   // Get donor profile (Auth required)
    GET_HISTORY: 'GET /api/donor/history',                   // Get donation history (Auth required)
    GET_DASHBOARD: 'GET /api/donor/dashboard',               // Get donor dashboard (Auth required)
    GET_RECEIPT: 'GET /api/donor/receipt/:id',               // Get donation receipt (Auth required)
  },

  // ==================== FUNDRAISING APIs (/api/fundraising) ====================
  FUNDRAISING: {
    GET_ALL: 'GET /api/fundraising/',                        // Get all fundraising campaigns
    CREATE: 'POST /api/fundraising/',                        // Create fundraising campaign (with image)
    UPDATE: 'PUT /api/fundraising/:id',                      // Update fundraising campaign (with image)
    DELETE: 'DELETE /api/fundraising/:id',                   // Delete fundraising campaign
  },

  // ==================== AUDIT REPORT APIs (/api/report) ====================
  AUDIT_REPORT: {
    GENERATE: 'POST /api/report/generate',                   // Generate audit report
    GENERATE_PDF: 'POST /api/report/pdf',                    // Generate audit PDF
  },

  // ==================== UTILITY ENDPOINTS ====================
  UTILITY: {
    ROOT: 'GET /',                                           // API status and endpoints
    HEALTH: 'GET /health',                                   // Health check
    TEST: 'GET /test',                                       // Test endpoint
    TEST_REGISTER: 'POST /test-register',                    // Test registration
    TEST_DONATION: 'POST /test-donation',                    // Test donation
    DATA: 'GET /data',                                       // Test data
    CHECK_DONATIONS: 'GET /check-donations',                 // Check recent donations
  },

  // ==================== STATIC FILE SERVING ====================
  STATIC: {
    UPLOADS: '/uploads/*',                                   // Uploaded files
    PDF: '/pdf/*',                                          // Generated PDFs
  }
};

// ==================== REQUEST BODY EXAMPLES ====================
export const REQUEST_EXAMPLES = {
  
  // User Registration
  REGISTER: {
    fullName: "John Doe",
    email: "john@example.com",
    password: "password123"
  },

  // User Login
  LOGIN: {
    email: "john@example.com",
    password: "password123"
  },

  // Volunteer Registration
  VOLUNTEER_REGISTER: {
    fullName: "Jane Smith",
    email: "jane@example.com",
    phoneNumber: "1234567890",
    address: "123 Main St",
    skills: "Teaching, Counseling",
    availability: "Weekends",
    // uploadIdProof: File (multipart/form-data)
  },

  // Beneficiary Registration
  BENEFICIARY_REGISTER: {
    fullName: "Alice Johnson",
    email: "alice@example.com",
    phoneNumber: "0987654321",
    address: "456 Oak Ave",
    needType: "Education",
    description: "Need help with school fees"
  },

  // Member Registration
  MEMBER_REGISTER: {
    fullName: "Bob Wilson",
    email: "bob@example.com",
    phoneNumber: "1122334455",
    address: "789 Pine St",
    membershipType: "Regular"
  },

  // Donor Registration
  DONOR_REGISTER: {
    fullName: "Carol Brown",
    organisationName: "ABC Corp",
    contactNumber: "5566778899",
    address: "321 Elm St",
    email: "carol@example.com",
    panNumber: "ABCDE1234F",
    gstNumber: "12ABCDE3456F7G8",
    donationAmount: "5000",
    fundraisingId: "optional_campaign_id",
    consentForUpdate: true,
    // uploadPaymentProof: File (multipart/form-data)
  },

  // Gallery Creation
  GALLERY_CREATE: {
    title: "Community Event Photos",
    description: "Photos from our recent community outreach program",
    // galleryImages: Array of Files (multipart/form-data, max 10)
  },

  // Fundraising Campaign
  FUNDRAISING_CREATE: {
    title: "Education for All",
    description: "Help us provide quality education to underprivileged children",
    targetAmount: "100000",
    // image: File (multipart/form-data)
  },

  // Certificate Generation
  CERTIFICATE_GENERATE: {
    recipientName: "John Doe",
    certificateType: "Volunteer",
    issueDate: "2024-01-15",
    description: "For outstanding volunteer service"
  },

  // Contact Us
  CONTACT_US: {
    name: "John Doe",
    email: "john@example.com",
    subject: "Inquiry about volunteering",
    message: "I would like to know more about volunteer opportunities"
  }
};

// ==================== AUTHENTICATION REQUIREMENTS ====================
export const AUTH_REQUIREMENTS = {
  PUBLIC: [
    'GET /',
    'GET /health',
    'GET /test',
    'POST /test-register',
    'POST /test-donation',
    'GET /data',
    'GET /check-donations',
    'GET /api/auth/',
    'POST /api/auth/register',
    'POST /api/auth/login',
    'POST /api/auth/changePassword',
    'POST /api/auth/forgotPassword',
    'POST /api/auth/verifyResetOtp',
    'POST /api/auth/resetPassword',
    'POST /api/auth/contactUs',
    'GET /api/auth/getCertificateByMemberDetails',
    'GET /api/gallery/getAllGallery',
    'POST /api/volunteer/register',
    'GET /api/volunteer/all',
    'GET /api/volunteer/:id',
    'PUT /api/volunteer/status/:id',
    'POST /api/beneficiary/register',
    'GET /api/beneficiary/all',
    'PUT /api/beneficiary/status/:id',
    'DELETE /api/beneficiary/delete/:id',
    'POST /api/member/register',
    'POST /api/member/approve',
    'POST /api/certificate/generate',
    'GET /api/certificate/all',
    'GET /api/certificate/verify/:id',
    'DELETE /api/certificate/delete/:id',
    'PATCH /api/certificate/update/:id',
    'GET /api/certificate/pdf/:id',
    'POST /api/certificate/send-email',
    'POST /api/donation/regesterDonor',
    'GET /api/donation/profile',
    'GET /api/donation/dashboard',
    'GET /api/fundraising/',
    'POST /api/fundraising/',
    'PUT /api/fundraising/:id',
    'DELETE /api/fundraising/:id',
    'POST /api/report/generate',
    'POST /api/report/pdf'
  ],

  AUTHENTICATED: [
    'GET /api/auth/me',
    'GET /api/auth/profile',
    'PUT /api/auth/updateMe',
    'PUT /api/auth/updateProfile',
    'GET /api/auth/getAllVolunteers',
    'GET /api/auth/getAdminDashboard',
    'GET /api/auth/getRecentActivity',
    'PUT /api/donation/profile',
    'GET /api/donation/donations',
    'POST /api/donor/regesterDonor',
    'GET /api/donor/profile',
    'GET /api/donor/history',
    'GET /api/donor/dashboard',
    'GET /api/donor/receipt/:id',
    'GET /api/member/all'
  ],

  ADMIN_OR_VOLUNTEER: [
    'POST /api/auth/createMember',
    'GET /api/auth/getAllMembers',
    'POST /api/auth/givenCerification/:userId',
    'GET /api/auth/getAllCertification',
    'POST /api/gallery/createGallery',
    'DELETE /api/gallery/deleteGallery/:id',
    'PUT /api/member/status/:id'
  ],

  ADMIN_ONLY: [
    'POST /api/auth/createVolunteerByAdmin'
  ]
};

// ==================== FILE UPLOAD ENDPOINTS ====================
export const FILE_UPLOAD_ENDPOINTS = {
  SINGLE_FILE: {
    'POST /api/auth/updateMe': 'profilePic',
    'POST /api/auth/createVolunteerByAdmin': 'uploadIdProof',
    'POST /api/auth/givenCerification/:userId': 'certificationDestribute',
    'POST /api/volunteer/register': 'uploadIdProof',
    'POST /api/donation/regesterDonor': 'uploadPaymentProof',
    'POST /api/donor/regesterDonor': 'uploadPaymentProof',
    'POST /api/fundraising/': 'image',
    'PUT /api/fundraising/:id': 'image'
  },

  MULTIPLE_FILES: {
    'POST /api/gallery/createGallery': 'galleryImages (max 10)'
  }
};

export default {
  COMPLETE_API_LIST,
  REQUEST_EXAMPLES,
  AUTH_REQUIREMENTS,
  FILE_UPLOAD_ENDPOINTS
};