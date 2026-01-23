import { useEffect } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { useAuthStore } from '../../store/authStore';
import { useChatStore } from '../../store/chatStore';
import { USER_ROLES } from '../../utils/constants';
import { Button } from '../common/Button';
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
        const result = await createConversation('محادثة جديدة');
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
        return null;
    }

    return (
        <div className="conversation-list">
            <div className="conversation-header">
                <h3>المحادثات</h3>
                <Button onClick={handleNewConversation} variant="primary" className="new-conversation-btn">
                    <FaPlus /> جديد
                </Button>
            </div>

            <div className="conversations">
                {isLoading ? (
                    <div className="conversations-loading">جاري التحميل...</div>
                ) : conversations.length === 0 ? (
                    <div className="conversations-empty">لا توجد محادثات</div>
                ) : (
                    conversations.map((conversation) => (
                        <div
                            key={conversation.id}
                            className={`conversation-item ${currentConversation?.id === conversation.id ? 'active' : ''
                                }`}
                            onClick={() => setCurrentConversation(conversation)}
                        >
                            <div className="conversation-info">
                                <h4 className="conversation-title">{conversation.title}</h4>
                                <p className="conversation-meta">
                                    {conversation._count?.messages || 0} رسالة
                                    {conversation.updatedAt && ` • ${new Date(conversation.updatedAt).toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' })}`}
                                </p>
                            </div>
                            <button
                                className="delete-conversation-btn"
                                onClick={(e) => handleDeleteConversation(e, conversation.id)}
                                title="حذف المحادثة"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
