export default function ChatWindow({ chat, currentUserName }) {
    if (!chat) {
        return (
            <section className="chat-window chat-window--empty">
                <div className="empty-state">
                    <h3>Выберите диалог</h3>
                    <p>После выбора канала здесь появится история сообщений и поле для отправки.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="chat-window">
            <header className="chat-window__header">
                <div>
                    <span className="section-eyebrow">Активный канал</span>
                    <h2>{chat.title}</h2>
                    <p>{chat.description}</p>
                </div>

                <div className="chat-window__presence">
                    <span className="status-dot" />
                    <span>Команда на связи</span>
                </div>
            </header>

            <div className="chat-window__messages">
                {chat.messages.map((message) => {
                    const isOwn = message.author === "me";

                    return (
                        <article
                            key={message.id}
                            className={`chat-message ${isOwn ? "chat-message--own" : "chat-message--incoming"}`}
                        >
                            <div className="chat-message__meta">
                                <strong>{isOwn ? currentUserName || "Вы" : message.authorName}</strong>
                                <span>{message.time}</span>
                            </div>
                            <p>{message.text}</p>
                            {isOwn && message.status ? <small>{message.status === "read" ? "Прочитано" : "Отправлено"}</small> : null}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}