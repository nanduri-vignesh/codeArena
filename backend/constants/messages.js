export const MESSAGES = {
  SUCCESS: {
    HEALTH_OK: 'Server is healthy and operational',
    REGISTER_SUCCESS: 'User registered successfully',
    LOGIN_SUCCESS: 'User logged in successfully',
    LOGOUT_SUCCESS: 'User logged out successfully',
    PROFILE_FETCH_SUCCESS: 'User profile fetched successfully',
    PROFILE_UPDATE_SUCCESS: 'User profile updated successfully',
    TOKEN_REFRESH_SUCCESS: 'Access token refreshed successfully',
  },
  ERROR: {
    INTERNAL_SERVER_ERROR: 'Internal server error occurred',
    NOT_FOUND: 'Requested resource not found',
    UNAUTHORIZED: 'Unauthorized access. Token required',
    FORBIDDEN: 'Forbidden access. Insufficient permissions',
    INVALID_CREDENTIALS: 'Invalid email or password',
    DUPLICATE_EMAIL: 'An account with this email already exists',
    DUPLICATE_USERNAME: 'Username is already taken',
    INVALID_TOKEN: 'Invalid or expired token',
    REFRESH_TOKEN_EXPIRED: 'Refresh token has expired or is invalid',
    VALIDATION_FAILED: 'Request validation failed',
    TOO_MANY_REQUESTS: 'Too many requests. Please try again later',
  },
};

export default MESSAGES;
