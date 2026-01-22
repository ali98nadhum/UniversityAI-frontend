import { create } from 'zustand';
import { chatAPI } from '../api/chat';

export const useChatStore = create((set, get) => ({
    conversations: [],
    currentConversation: null,
    messages: [],
    isLoading: false,
    isSending: false,
    error: null,
    rateLimit: null,

    // Fetch all conversations (for students)
    fetchConversations: async () => {
        set({ isLoading: true, error: null });
        try {
            const data = await chatAPI.getConversations();
            set({ conversations: data.conversations || [], isLoading: false });
        } catch (error) {
            set({
                error: error.response?.data?.error || 'فشل تحميل المحادثات',
                isLoading: false
            });
        }
    },

    // Create new conversation
    createConversation: async (title) => {
        try {
            const data = await chatAPI.createConversation({ title });
            set((state) => ({
                conversations: [data.conversation, ...state.conversations],
                currentConversation: data.conversation,
                messages: [],
            }));
            return { success: true, conversation: data.conversation };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.error || 'فشل إنشاء محادثة جديدة'
            };
        }
    },

    // Set current conversation and load messages
    setCurrentConversation: async (conversation) => {
        set({ currentConversation: conversation, isLoading: true });
        try {
            const data = await chatAPI.getConversationMessages(conversation.id);
            set({ messages: data.messages || [], isLoading: false });
        } catch (error) {
            set({
                error: error.response?.data?.error || 'فشل تحميل الرسائل',
                isLoading: false
            });
        }
    },

    // Send message
    sendMessage: async (message, conversationId = null) => {
        set({ isSending: true, error: null });

        // Add user message to UI immediately
        const tempUserMessage = {
            id: Date.now(),
            role: 'user',
            content: message,
            createdAt: new Date().toISOString(),
        };

        set((state) => ({
            messages: [...state.messages, tempUserMessage],
        }));

        try {
            const data = await chatAPI.sendMessage({
                message,
                conversationId: conversationId || get().currentConversation?.id
            });

            // Update messages with actual response
            set((state) => {
                const filteredMessages = state.messages.filter(msg => msg.id !== tempUserMessage.id);
                return {
                    messages: [
                        ...filteredMessages,
                        data.userMessage,
                        data.aiMessage,
                    ],
                    isSending: false,
                    rateLimit: data.rateLimit || null,
                    currentConversation: data.conversation || state.currentConversation,
                };
            });

            // Update conversation in list if new
            if (data.conversation && !conversationId) {
                set((state) => ({
                    conversations: [data.conversation, ...state.conversations],
                }));
            }

            return { success: true, data };
        } catch (error) {
            // Remove temp message on error
            set((state) => ({
                messages: state.messages.filter(msg => msg.id !== tempUserMessage.id),
                isSending: false,
                error: error.response?.data?.error || 'فشل إرسال الرسالة',
            }));
            return {
                success: false,
                error: error.response?.data?.error || 'فشل إرسال الرسالة'
            };
        }
    },

    // Delete conversation
    deleteConversation: async (conversationId) => {
        try {
            await chatAPI.deleteConversation(conversationId);
            set((state) => ({
                conversations: state.conversations.filter(c => c.id !== conversationId),
                currentConversation: state.currentConversation?.id === conversationId
                    ? null
                    : state.currentConversation,
                messages: state.currentConversation?.id === conversationId ? [] : state.messages,
            }));
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.error || 'فشل حذف المحادثة'
            };
        }
    },

    // Clear messages (for guests starting new chat)
    clearMessages: () => set({ messages: [], currentConversation: null }),

    // Clear error
    clearError: () => set({ error: null }),
}));
