import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import ChatList from "@/features/messenger/components/ChatList";
import ChatWindow from "@/features/messenger/components/ChatWindow";
import MessageInput from "@/features/messenger/components/MessageInput";
import { mockChats } from "@/features/messenger/mockChats";
import { useAuth } from "@/features/auth/AuthContext";

export default function MessengerPage() {
    const { user } = useAuth();
    const [chats, setChats] = useState(mockChats);
    const [selectedChatId, setSelectedChatId] = useState(mockChats[0]?.id ?? null);

    const selectedChat = useMemo(() => {
        return chats.find((chat) => chat.id === selectedChatId) ?? null;
    }, [chats, selectedChatId]);

    function handleSelectChat(chatId) {
        setSelectedChatId(chatId);
        setChats((currentChats) =>
            currentChats.map((chat) =>
                chat.id === chatId
                    ? {
                        ...chat,
                        unreadCount: 0,
                    }
                    : chat,
            ),
        );
    }

    function handleSendMessage(text) {
        if (!selectedChat) {
            return;
        }

        const nextMessage = {
            id: `message-${Date.now()}`,
            author: "me",
            text,
            time: new Intl.DateTimeFormat("ru-RU", {
                hour: "2-digit",
                minute: "2-digit",
            }).format(new Date()),
            status: "sent",
        };

        setChats((currentChats) => {
            const updatedChats = currentChats.map((chat) => {
                if (chat.id !== selectedChat.id) {
                    return chat;
                }

                return {
                    ...chat,
                    lastMessagePreview: text,
                    lastMessageTime: nextMessage.time,
                    messages: [...chat.messages, nextMessage],
                };
            });

            const selectedIndex = updatedChats.findIndex((chat) => chat.id === selectedChat.id);
            if (selectedIndex <= 0) {
                return updatedChats;
            }

            const [updatedChat] = updatedChats.splice(selectedIndex, 1);
            return [updatedChat, ...updatedChats];
        });
    }

    const profileMeta = [
        {
            label: "Профиль",
            value: user?.name || "Без имени",
        },
        {
            label: "Email",
            value: user?.email || "Не указан",
        },
        {
            label: "Статус",
            value: user?.isAccountVerified ? "Подтвержден" : "Ожидает верификации",
        },
    ];

    return (
        <AppLayout
            title="Командный мессенджер"
            subtitle="Защищенная зона для внутренних диалогов. Данные чатов пока работают в mock-режиме."
            user={user}
        >
            <div className="messenger-page">
                <aside className="messenger-page__sidebar">
                    <section className="profile-card">
                        <div className="profile-card__heading">
                            <span className="profile-card__eyebrow">Мой профиль</span>
                            <h2>{user?.name || "Пользователь"}</h2>
                        </div>

                        <div className="profile-card__grid">
                            {profileMeta.map((item) => (
                                <div key={item.label} className="profile-card__item">
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            ))}
                        </div>
                    </section>

                    <ChatList chats={chats} selectedChatId={selectedChatId} onSelectChat={handleSelectChat} />
                </aside>

                <section className="messenger-page__content">
                    <ChatWindow chat={selectedChat} currentUserName={user?.name} />
                    <MessageInput onSend={handleSendMessage} disabled={!selectedChat} />
                </section>
            </div>
        </AppLayout>
    );
}