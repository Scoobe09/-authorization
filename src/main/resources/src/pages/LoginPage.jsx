import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/features/auth/AuthContext";
import { extractApiErrorMessage } from "@/features/auth/authApi";

const highlights = [
    "Единая точка входа для командных сервисов и внутренних приложений.",
    "Безопасная cookie-based авторизация поверх существующего Spring backend.",
    "Чистый корпоративный интерфейс в бело-синей стилистике Т1.",
];

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const successMessage = location.state?.registrationSuccess;
    const redirectTo = location.state?.from?.pathname || "/messenger";

    const [form, setForm] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isFormValid = useMemo(() => {
        return form.email.trim() !== "" && form.password.trim() !== "";
    }, [form.email, form.password]);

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

        if (!isFormValid) {
            setError("Введите email и пароль, чтобы продолжить.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            await login({
                email: form.email.trim(),
                password: form.password,
            });

            navigate(redirectTo, { replace: true });
        } catch (requestError) {
            setError(extractApiErrorMessage(requestError, "Не удалось выполнить вход."));
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            eyebrow="Портал Т1"
            title="Вход в рабочее пространство"
            description="Авторизуйтесь, чтобы перейти в защищенный корпоративный мессенджер и открыть доступ к вашему профилю."
            highlights={highlights}
        >
            <div className="auth-card__intro">
                <span className="auth-card__label">Авторизация</span>
                <h2>Добро пожаловать</h2>
                <p>Используйте корпоративный email и пароль, зарегистрированные в auth-service.</p>
            </div>

            {successMessage ? <div className="auth-alert auth-alert--success">{successMessage}</div> : null}
            {error ? <div className="auth-alert auth-alert--error">{error}</div> : null}

            <form className="auth-form" onSubmit={handleSubmit}>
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
                    autoComplete="current-password"
                    placeholder="Введите пароль"
                    value={form.password}
                    onChange={handleChange}
                />

                <Button type="submit" block isLoading={isSubmitting}>
                    Войти
                </Button>
            </form>

            <div className="auth-link-row">
                <span>Еще нет аккаунта?</span>
                <Link to="/register">Создать профиль</Link>
            </div>
        </AuthLayout>
    );
}