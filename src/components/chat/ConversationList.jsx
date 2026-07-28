import { useEffect } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';
import { useAuthStore } from '../../store/authStore';
import { useChatStore } from '../../store/chatStore';
import { USER_ROLES } from '../../utils/constants';
import { showToast } from '../common/Toast';
import './ConversationList.css';

export const ConversationList = () => {
    const { user } = useAuthStore();
    const {
        conversations,
        currentConversation,
        fetchConversations,
        createConversation,
        setCurrentConversation,
        deleteConversation,
        isLoading
    } = useChatStore();

    useEffect(() => {
        if (user?.role === USER_ROLES.STUDENT) {
            fetchConversations();
        }
    }, [user]);

    const handleNewConversation = async () => {
        const result = await createConversation();
        if (!result.success) {
            showToast(result.error, 'error');
        }
    };

    const handleDeleteConversation = async (e, conversationId) => {
        e.stopPropagation();
        if (window.confirm('هل أنت متأكد من حذف هذه المحادثة؟')) {
            const result = await deleteConversation(conversationId);
            if (result.success) {
                showToast('تم حذف المحادثة بنجاح', 'success');
            } else {
                showToast(result.error, 'error');
            }
        }
    };

    if (user?.role !== USER_ROLES.STUDENT) {
        return (
            <div className="conversation-sidebar">
                <div className="conversations-list">
                    <div className="conversations-empty">ليس لديك محادثات محفوظة</div>
                </div>
                <div className="conversation-footer">
                    <button className="new-chat-btn" onClick={handleNewConversation}>
                        <FaPlus /> محادثة جديدة
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="conversation-sidebar">
            <div className="conversations-list">
                {isLoading ? (
                    <div className="conversations-loading">جاري التحميل...</div>
                ) : conversations.length === 0 ? (
                    <div className="conversations-empty">لا توجد محادثات</div>
                ) : (
                    conversations.map((conversation) => (
                        <div
                            key={conversation.id}
                            className={`conversation-item ${currentConversation?.id === conversation.id ? 'active' : ''}`}
                            onClick={() => setCurrentConversation(conversation)}
                        >
                            <span className="conversation-title">{conversation.title}</span>
                            <button
                                className="delete-btn"
                                onClick={(e) => handleDeleteConversation(e, conversation.id)}
                                title="حذف المحادثة"
                            >
                                <FaTimes />
                            </button>
                        </div>
                    ))
                )}
            </div>

            <div className="conversation-footer">
                <button className="new-chat-btn" onClick={handleNewConversation}>
                    <FaPlus /> محادثة جديدة
                </button>
            </div>
        </div>
    );
};
