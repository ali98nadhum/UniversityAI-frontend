import axiosInstance from './axios';
import { API_ENDPOINTS } from '../utils/constants';

export const authAPI = {
    // Student registration
    registerStudent: async (data) => {
        const response = await axiosInstance.post(API_ENDPOINTS.STUDENT_REGISTER, data);
        return response.data;
    },

    // Student login
    loginStudent: async (data) => {
        const response = await axiosInstance.post(API_ENDPOINTS.STUDENT_LOGIN, data);
        return response.data;
    },

    // Google OAuth URL
    getGoogleAuthUrl: () => {
        return `${axiosInstance.defaults.baseURL}${API_ENDPOINTS.GOOGLE_AUTH}`;
    },
};
