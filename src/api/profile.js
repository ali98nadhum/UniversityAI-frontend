import axiosInstance from './axios';
import { API_ENDPOINTS } from '../utils/constants';

export const profileAPI = {
    // Get user profile
    getProfile: async () => {
        const response = await axiosInstance.get(API_ENDPOINTS.GET_PROFILE);
        return response.data;
    },

    // Update profile
    updateProfile: async (data) => {
        const response = await axiosInstance.put(API_ENDPOINTS.UPDATE_PROFILE, data);
        return response.data;
    },

    // Upload avatar
    uploadAvatar: async (file) => {
        const formData = new FormData();
        formData.append('avatar', file);

        const response = await axiosInstance.put(API_ENDPOINTS.UPLOAD_AVATAR, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Delete account
    deleteAccount: async () => {
        const response = await axiosInstance.delete(API_ENDPOINTS.DELETE_ACCOUNT);
        return response.data;
    },
};
