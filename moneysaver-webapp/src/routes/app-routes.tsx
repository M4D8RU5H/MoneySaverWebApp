import { createBrowserRouter, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import LoginPage from "@/pages/auth/login-page"; 
import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

// Lazy loaded pages
const DashboardOverview = lazy(() => import("@/pages/dashboard/dashboard-overview-page"));
const RegisterPage = lazy(() => import("@/pages/auth/register-page"));

const PageLoader = () => (
  <div className="h-full w-full flex items-center justify-center min-h-100">
    <Loader2 className="size-8 animate-spin text-primary" />
  </div>
);

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: (
      <Suspense fallback={<PageLoader />}>
        <RegisterPage />
      </Suspense>
    ),
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<PageLoader />}>
            <DashboardOverview />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);