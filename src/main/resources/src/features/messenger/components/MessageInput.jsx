import { useState } from "react";
import Button from "@/components/ui/Button";

export default function MessageInput({ onSend, disabled = false }) {
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedMessage = message.trim();
        if (!trimmedMessage || disabled) {
            return;
        }

        onSend(trimmedMessage);
        setMessage("");
    }

    function handleKeyDown(event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleSubmit(event);
        }
    }

    return (
        <form className="message-input" onSubmit={handleSubmit}>
            <label className="message-input__field">
                <span className="visually-hidden">Введите сообщение</span>
                <textarea
                    rows={1}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={disabled ? "Выберите чат, чтобы начать диалог" : "Напишите сообщение команде..."}
                    disabled={disabled}
                />
            </label>

            <Button type="submit" disabled={disabled || !message.trim()}>
                Отправить
            </Button>
        </form>
    );
}