export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Auth endpoints
  STUDENT_REGISTER: '/auth/student/register',
  STUDENT_LOGIN: '/auth/student/login',
  GOOGLE_AUTH: '/auth/google',
  GOOGLE_CALLBACK: '/auth/google/callback',
  
  // Chat endpoints
  SEND_MESSAGE: '/api/v1/client/chat',
  CREATE_CONVERSATION: '/api/v1/client/chat/conversations',
  GET_CONVERSATIONS: '/api/v1/client/chat/conversations',
  GET_CONVERSATION_MESSAGES: (conversationId) => `/api/v1/client/chat/conversations/${conversationId}/messages`,
  DELETE_CONVERSATION: (conversationId) => `/api/v1/client/chat/conversations/${conversationId}`,
  UPDATE_CONVERSATION: (conversationId) => `/api/v1/client/chat/conversations/${conversationId}`,
  
  // Profile endpoints
  GET_PROFILE: '/api/v1/client/profile',
  UPDATE_PROFILE: '/api/v1/client/profile',
  UPLOAD_AVATAR: '/api/v1/client/profile/avatar',
  DELETE_ACCOUNT: '/api/v1/client/profile',
};

export const USER_ROLES = {
  STUDENT: 'STUDENT',
  GUEST: 'GUEST',
  ADMIN: 'ADMIN',
};

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME: 'theme_preference',
};

export const MESSAGE_ROLES = {
  USER: 'user',
  ASSISTANT: 'assistant',
};
