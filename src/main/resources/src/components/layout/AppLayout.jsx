export default function AppLayout({ title, subtitle, user, children }) {
    return (
        <main className="app-shell">
            <header className="app-shell__topbar">
                <div className="app-shell__brand">
                    <div className="app-shell__logo">T1</div>
                    <div>
                        <span className="section-eyebrow">Enterprise Workspace</span>
                        <h1>{title}</h1>
                    </div>
                </div>

                <div className="app-shell__meta">
                    <p>{subtitle}</p>
                    <div className="app-shell__user">
                        <span className="app-shell__user-name">{user?.name || "Пользователь"}</span>
                        <span className="app-shell__user-email">{user?.email || "email не указан"}</span>
                    </div>
                </div>
            </header>

            <section className="app-shell__body">{children}</section>
        </main>
    );
}