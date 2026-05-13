
export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeRedirect />,
    },
    {
        path: "/login",
        element: (
            <GuestRoute>
                <LoginPage />
            </GuestRoute>
        ),
    },
    {
        path: "/register",
        element: (
            <GuestRoute>
                <RegisterPage />
            </GuestRoute>
        ),
    },
    {
        path: "/messenger",
        element: (
            <ProtectedRoute>
                <MessengerPage />
            </ProtectedRoute>
        ),
    },
export const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <HomeRedirect />,
        },
        {
            path: "/login",
            element: (
                <GuestRoute>
                    <LoginPage />
                </GuestRoute>
            ),
        },
        {
            path: "/register",
            element: (
                <GuestRoute>
                    <RegisterPage />
                </GuestRoute>
            ),
        },
        {
            path: "/messenger",
            element: (
                <ProtectedRoute>
                    <MessengerPage />
                </ProtectedRoute>
            ),
        },
        {
            path: "*",
            element: <Navigate to="/" replace />,
        },
    ],
    {
        path: "*",
        element: <Navigate to="/" replace />,
        future: {
            v7_startTransition: true,
        },
    },
]);
);