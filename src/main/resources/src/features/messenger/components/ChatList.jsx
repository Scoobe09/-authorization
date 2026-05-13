export default function ChatList({ chats, selectedChatId, onSelectChat }) {
    return (
        <section className="chat-list">
            <div className="chat-list__header">
                <div>
                    <span className="section-eyebrow">Диалоги</span>
                    <h3>Командные каналы</h3>
                </div>
                <span className="section-counter">{chats.length}</span>
            </div>

            <div className="chat-list__items">
                {chats.map((chat) => {
                    const isActive = chat.id === selectedChatId;

                    return (
                        <button
                            key={chat.id}
                            type="button"
                            className={`chat-list__item ${isActive ? "chat-list__item--active" : ""}`}
                            onClick={() => onSelectChat(chat.id)}
                        >
                            <div className="chat-list__avatar">{chat.avatar}</div>

                            <div className="chat-list__content">
                                <div className="chat-list__row">
                                    <strong>{chat.title}</strong>
                                    <span>{chat.lastMessageTime}</span>
                                </div>

                                <span className="chat-list__description">{chat.description}</span>
                                <p>{chat.lastMessagePreview}</p>
                            </div>

                            {chat.unreadCount > 0 ? <span className="chat-list__badge">{chat.unreadCount}</span> : null}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}