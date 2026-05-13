<AuthProvider>
    <RouterProvider router={router} />
    <RouterProvider
        router={router}
        future={{
            v7_startTransition: true,
        }}
    />
</AuthProvider>