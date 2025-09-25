const UNDATEABLE_BASE_URL = 'https://undateable.me/api';
const BURN_API_BASE_URL = 'https://undateable.me/burn-api';

export const UNDATEABLE_ENDPOINTS = {
  // Core Profile Management
  profiles: `${UNDATEABLE_BASE_URL}/profiles.php`,
  
  // Analytics for game scoring
  analytics: `${UNDATEABLE_BASE_URL}/analytics.php`,
  
  // Authentication
  auth: `${UNDATEABLE_BASE_URL}/auth.php`,
  csrfToken: `${UNDATEABLE_BASE_URL}/csrf-token.php`,
  
  // Burn API for story submissions
  burn: `${BURN_API_BASE_URL}/burn.php`,
  editBurn: `${BURN_API_BASE_URL}/edit.php`,
  userLookup: `${BURN_API_BASE_URL}/user.php`,
  
  // Subscriptions
  subscriptions: `${UNDATEABLE_BASE_URL}/subscriptions.php`,
  
  // Criminal checks (for premium game modes)
  criminalCheck: `${UNDATEABLE_BASE_URL}/criminal_check.php`,
  
  // External profiles
  externalProfiles: `${UNDATEABLE_BASE_URL}/external-dating-profiles.php`,
  
  // Messaging
  conversations: `${UNDATEABLE_BASE_URL}/conversations.php`,
  messages: `${UNDATEABLE_BASE_URL}/messages.php`,
  sendMessage: `${UNDATEABLE_BASE_URL}/send_message.php`,
  startConversation: `${UNDATEABLE_BASE_URL}/start_conversation.php`,
  
  // Utility
  uploadFile: `${UNDATEABLE_BASE_URL}/upload-file.php`,
  onlineUsers: `${UNDATEABLE_BASE_URL}/online_users.php`,
  updateStatus: `${UNDATEABLE_BASE_URL}/update_status.php`
};

export const API_CONFIG = {
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

// Rate limits based on undateable.me tiers
export const RATE_LIMITS = {
  basic: 100, // requests per hour
  premium: 200,
  professional: 300
};

// Game scoring based on undateable.me categories  
export const BURN_CATEGORIES = {
  ghosting: { points: 10, multiplier: 1.2 },
  catfishing: { points: 25, multiplier: 2.0 },
  inappropriate_behavior: { points: 15, multiplier: 1.5 },
  cheating: { points: 30, multiplier: 2.5 },
  abusive: { points: 50, multiplier: 3.0 },
  lying: { points: 20, multiplier: 1.8 },
  manipulation: { points: 35, multiplier: 2.3 },
  financial_abuse: { points: 40, multiplier: 2.8 }
};

// Metro area scoring bonuses
export const METRO_BONUSES = {
  population_bonus: {
    small: 1.0,    // < 1M
    medium: 1.2,   // 1M-3M  
    large: 1.5,    // 3M-6M
    mega: 2.0      // > 6M
  },
  special_metro_bonus: 1.3 // For St. Augustine-Daytona
};