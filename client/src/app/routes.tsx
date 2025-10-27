import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Navbar } from "../widgets";
import type { AppDispatch } from "./store";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, lazy, Suspense } from "react";
import { checkAuth } from "../features/auth/model/authActions";

// Lazy load pages
const AuthPage = lazy(() => import("../pages/auth/AuthPage"));
const UsersPage = lazy(() => import("../pages/users/UsersPage"));

// ProtectedRoute wrapper
const ProtectedRoute = () => {
    const { user, loading } = useSelector((state: any) => state.auth);
    if (loading) return <div>Loading skeleton...</div>;

    return (
        user ? (
            <>
                <Navbar /> {/* Only show navbar if authenticated */}
                <Outlet />
            </>
        ) : (
            <Navigate to="/auth" />
        )
    );
};

export const AppRoutes = () => {
    const dispatch: AppDispatch = useDispatch();

    useEffect(() => {
        dispatch(checkAuth());
    }, []);

    return (
        <>
            <Suspense fallback={<div>Loading page...</div>}>
                <Routes>
                    {/* Public routes */}
                    {/* <Route path="/" element={<AuthPage />} /> */}
                    <Route path="/auth" element={<AuthPage />} />

                    {/* Protected routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/" element={<UsersPage />} />
                    </Route>

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </Suspense>
        </>
    );
};
