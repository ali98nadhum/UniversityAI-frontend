import axiosInstance from './axios';
import { API_ENDPOINTS } from '../utils/constants';

export const chatAPI = {
    // Send message
    sendMessage: async (data) => {
        const response = await axiosInstance.post(API_ENDPOINTS.SEND_MESSAGE, data);
        return response.data;
    },

    // Create conversation
    createConversation: async (data) => {
        const response = await axiosInstance.post(API_ENDPOINTS.CREATE_CONVERSATION, data);
        return response.data;
    },

    // Get all conversations
    getConversations: async () => {
        const response = await axiosInstance.get(API_ENDPOINTS.GET_CONVERSATIONS);
        return response.data;
    },

    // Get conversation messages
    getConversationMessages: async (conversationId) => {
        const response = await axiosInstance.get(
            API_ENDPOINTS.GET_CONVERSATION_MESSAGES(conversationId)
        );
        return response.data;
    },

    // Delete conversation
    deleteConversation: async (conversationId) => {
        const response = await axiosInstance.delete(
            API_ENDPOINTS.DELETE_CONVERSATION(conversationId)
        );
        return response.data;
    },

    // Update conversation
    updateConversation: async (conversationId, data) => {
        const response = await axiosInstance.put(
            API_ENDPOINTS.UPDATE_CONVERSATION?.(conversationId) || `/conversations/${conversationId}`,
            data
        );
        return response.data;
    },
};
