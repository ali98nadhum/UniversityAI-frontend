import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '../utils/constants';
import { authAPI } from '../api/auth';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,


            // Login student
            loginStudent: async (credentials) => {
                set({ isLoading: true, error: null });
                try {
                    const data = await authAPI.loginStudent(credentials);
                    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
                    set({
                        user: data.user,
                        token: data.token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                    return { success: true };
                } catch (error) {
                    const errorMessage = error.response?.data?.error || 'فشل تسجيل الدخول';
                    set({ isLoading: false, error: errorMessage });
                    return { success: false, error: errorMessage };
                }
            },

            // Register student
            registerStudent: async (data) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await authAPI.registerStudent(data);
                    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.token);
                    set({
                        user: response.user,
                        token: response.token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                    return { success: true };
                } catch (error) {
                    const errorMessage = error.response?.data?.error || 'فشل إنشاء الحساب';
                    set({ isLoading: false, error: errorMessage });
                    return { success: false, error: errorMessage };
                }
            },

            // Login with Google (for guests)
            loginWithGoogle: (userData, token) => {
                localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
                set({
                    user: userData,
                    token: token,
                    isAuthenticated: true,
                    isLoading: false,
                    error: null,
                });
            },

            // Update user data
            updateUser: (userData) => {
                set((state) => {
                    // Check if new data has avatar, if not (or if null), keep the old one
                    // This prevents avatar disappearing when updating other profile info
                    const newAvatar = userData.avatar || state.user?.avatar;

                    return {
                        user: {
                            ...state.user,
                            ...userData,
                            avatar: newAvatar
                        }
                    };
                });
            },

            // Logout
            logout: () => {
                localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
                localStorage.removeItem(STORAGE_KEYS.USER_DATA);
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    error: null,
                });
            },

            // Clear error
            clearError: () => set({ error: null }),
        }),
        {
            name: STORAGE_KEYS.USER_DATA,
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);
