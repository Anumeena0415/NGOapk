# API Configuration Guide

This folder contains all the API configuration files for the NGO Frontend application.

## Files Overview

### 1. `baseUrl.js` / `baseUrl.ts`
Contains the base URL configuration and all API endpoints organized by modules.

**Features:**
- Environment-based URL switching (development/production)
- Organized endpoint structure
- Helper functions for dynamic URLs
- TypeScript version available for type safety

### 2. `apiService.js`
Pre-built API service functions ready to use in your components.

**Features:**
- Ready-to-use API functions for all endpoints
- Automatic authentication token handling
- Error handling
- FormData support for file uploads

### 3. `apiUsageExample.js`
Examples showing how to use the API configurations in React Native components.

**Features:**
- Basic API calls
- File upload examples
- React Native component integration
- Axios integration example

## Quick Start

### 1. Basic Setup

```javascript
// Import the API endpoints
import { API_ENDPOINTS, BASE_URL } from './config/baseUrl';

// Or import ready-to-use services
import { AuthService, GalleryService } from './config/apiService';
```

### 2. Environment Configuration

Update the base URL in `baseUrl.js`:

```javascript
const getBaseUrl = () => {
  if (__DEV__) {
    return 'http://localhost:3000'; // Your local backend
    // return 'http://192.168.1.100:3000'; // For physical device testing
  } else {
    return 'https://your-production-backend.com'; // Your production backend
  }
};
```

### 3. Using API Services

```javascript
import { AuthService, GalleryService } from './config/apiService';

// Login user
const handleLogin = async () => {
  try {
    const response = await AuthService.login(email, password);
    console.log('Login successful:', response);
  } catch (error) {
    console.error('Login failed:', error);
  }
};

// Get galleries
const fetchGalleries = async () => {
  try {
    const galleries = await GalleryService.getAll(1, 10);
    console.log('Galleries:', galleries);
  } catch (error) {
    console.error('Failed to fetch galleries:', error);
  }
};
```

### 4. File Upload Example

```javascript
import { DonorService } from './config/apiService';

const registerDonor = async (donorData, paymentProofFile) => {
  try {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(donorData).forEach(key => {
      formData.append(key, donorData[key]);
    });
    
    // Add file
    if (paymentProofFile) {
      formData.append('uploadPaymentProof', {
        uri: paymentProofFile.uri,
        type: paymentProofFile.type,
        name: paymentProofFile.name,
      });
    }
    
    const response = await DonorService.register(formData);
    console.log('Donor registered:', response);
  } catch (error) {
    console.error('Registration failed:', error);
  }
};
```

## Available API Services

### AuthService
- `register(userData)`
- `login(email, password)`
- `changePassword(oldPassword, newPassword)`
- `forgotPassword(email)`
- `verifyResetOtp(email, otp)`
- `resetPassword(email, otp, newPassword)`
- `contactUs(contactData)`
- `getProfile()`
- `updateProfile(formData)`
- `getAdminDashboard()`
- `getRecentActivity()`

### GalleryService
- `create(formData)`
- `getAll(page, limit)`
- `delete(id)`

### DonationService
- `createOrder(orderData)`
- `verifyPayment(paymentData)`
- `getUserDonations()`
- `getDonorStats()`
- `getRecentDonations()`

### VolunteerService
- `register(formData)`
- `getAll()`
- `updateStatus(id, status)`

### BeneficiaryService
- `register(beneficiaryData)`
- `getAll()`
- `updateStatus(id, status)`
- `delete(id)`

### MemberService
- `register(memberData)`
- `getAll()`
- `updateStatus(id, status)`

### CertificateService
- `generate(certificateData)`
- `getAll()`
- `verify(id)`
- `delete(id)`
- `update(id, updateData)`
- `downloadPDF(id)`
- `sendEmail(emailData)`

### DonorService
- `register(formData)`
- `getProfile()`
- `updateProfile(profileData)`
- `getDonations()`
- `getDashboard()`

### FundraisingService
- `getAll()`
- `create(formData)`
- `update(id, formData)`
- `delete(id)`

### AuditReportService
- `generate(reportData)`
- `generatePDF(pdfData)`

### UtilityService
- `healthCheck()`
- `test()`
- `checkDonations()`

## Authentication Token Management

The API service automatically handles authentication tokens. You need to implement the `getAuthToken()` function in `apiService.js`:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const getAuthToken = async () => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    return token;
  } catch (error) {
    console.error('Failed to get auth token:', error);
    return null;
  }
};
```

## Error Handling

All API services include built-in error handling. Errors are thrown and should be caught in your components:

```javascript
try {
  const result = await AuthService.login(email, password);
  // Handle success
} catch (error) {
  // Handle error
  console.error('API Error:', error.message);
}
```

## Network Configuration for Physical Devices

When testing on physical devices, update the base URL to use your computer's IP address:

```javascript
// Find your computer's IP address and replace 192.168.1.100
return 'http://192.168.1.100:3000';
```

## Production Deployment

Before deploying to production:

1. Update the production URL in `baseUrl.js`
2. Ensure all API endpoints are correctly configured
3. Test all API calls in production environment

## TypeScript Support

Use `baseUrl.ts` for TypeScript projects to get full type safety and IntelliSense support.

```typescript
import { API_ENDPOINTS, buildUrl } from './config/baseUrl';

const url: string = buildUrl(API_ENDPOINTS.GALLERY.DELETE, galleryId);
```

## Best Practices

1. Always use the provided API services instead of direct fetch calls
2. Handle errors appropriately in your components
3. Use environment-specific URLs
4. Keep sensitive data (like API keys) in environment variables
5. Test API calls on both simulator and physical devices
6. Use TypeScript version for better development experience

## Troubleshooting

### Common Issues:

1. **Network Error**: Check if backend server is running
2. **CORS Error**: Ensure frontend URL is added to backend CORS configuration
3. **Authentication Error**: Verify token is being sent correctly
4. **File Upload Error**: Ensure FormData is properly constructed

### Debug Tips:

1. Use network inspector to check API calls
2. Log API responses for debugging
3. Verify backend server logs
4. Check if endpoints match backend routes exactly