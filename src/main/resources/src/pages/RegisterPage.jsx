import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/features/auth/AuthContext";
import { extractApiErrorMessage } from "@/features/auth/authApi";

const highlights = [
    "Регистрация сразу привязывается к backend-контракту `/register`.",
    "Минимальная валидация на клиенте синхронизирована с ограничениями сервиса.",
    "После успешного создания профиля пользователь направляется на страницу входа.",
];

const initialForm = {
    name: "",
    email: "",
    password: "",
};

export default function RegisterPage() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validationError = useMemo(() => {
        if (!form.name.trim()) {
            return "Укажите имя пользователя.";
        }

        if (!form.email.trim()) {
            return "Укажите email для регистрации.";
        }

        if (!/\S+@\S+\.\S+/.test(form.email)) {
            return "Введите корректный адрес электронной почты.";
        }

        if (form.password.trim().length < 6) {
            return "Пароль должен содержать минимум 6 символов.";
        }

        return "";
    }, [form.email, form.name, form.password]);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
        setError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (validationError) {
            setError(validationError);
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            await register({
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
            });

            navigate("/login", {
                replace: true,
                state: {
                    registrationSuccess: "Профиль создан. Теперь можно войти в систему.",
                },
            });
        } catch (requestError) {
            setError(extractApiErrorMessage(requestError, "Не удалось создать профиль."));
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            eyebrow="Регистрация"
            title="Создание нового профиля"
            description="Подключите нового пользователя к корпоративному пространству и подготовьте его к входу в защищенный раздел."
            highlights={highlights}
        >
            <div className="auth-card__intro">
                <span className="auth-card__label">Новый аккаунт</span>
                <h2>Откройте доступ команде</h2>
                <p>Заполните базовые данные. Верификация email и OTP уже подготовлены в API для следующего этапа.</p>
            </div>

            {error ? <div className="auth-alert auth-alert--error">{error}</div> : null}

            <form className="auth-form" onSubmit={handleSubmit}>
                <Input
                    label="Имя"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Иван Петров"
                    value={form.name}
                    onChange={handleChange}
                />

                <Input
                    label="Email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="name@company.ru"
                    value={form.email}
                    onChange={handleChange}
                />

                <Input
                    label="Пароль"
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    placeholder="Минимум 6 символов"
                    hint="Пароль хранится на backend в зашифрованном виде."
                    value={form.password}
                    onChange={handleChange}
                />

                <Button type="submit" block isLoading={isSubmitting}>
                    Создать профиль
                </Button>
            </form>

            <div className="auth-link-row">
                <span>Уже есть доступ?</span>
                <Link to="/login">Вернуться ко входу</Link>
            </div>
        </AuthLayout>
    );
}