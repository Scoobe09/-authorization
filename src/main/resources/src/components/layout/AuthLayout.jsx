export default function AuthLayout({ eyebrow, title, description, highlights = [], children }) {
    return (
        <main className="auth-layout">
            <section className="auth-layout__panel">
                <div className="auth-layout__brand">
                    <span className="auth-layout__eyebrow">{eyebrow}</span>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                <div className="auth-layout__visual">
                    <div className="auth-layout__orb auth-layout__orb--large" />
                    <div className="auth-layout__orb auth-layout__orb--small" />
                    <div className="auth-layout__stat">
                        <span>Secure access</span>
                        <strong>JWT + Profile API</strong>
                    </div>
                </div>

                <ul className="auth-layout__highlights">
                    {highlights.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            <section className="auth-layout__card">
                <div className="auth-card">{children}</div>
            </section>
        </main>
    );
}