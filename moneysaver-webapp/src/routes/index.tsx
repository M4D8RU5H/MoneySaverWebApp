"use client";

import { createBrowserRouter, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import LoginPage from "@/pages/auth/loginPage";
import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

// Lazy loaded pages
const RegisterPage = lazy(() => import("@/pages/auth/registerPage"));
const DashboardOverviewPage = lazy(() => import("@/pages/dashboard/dashboardOverviewPage"));
const TransactionsPage = lazy(() => import("@/pages/transactions/transactionsOverviewPage"));
const WalletOverviewPage = lazy(() => import("@/pages/wallets/walletsOverviewPage"));
const WalletDetailsPage = lazy(() => import("@/pages/wallets/walletDetailsPage"));
const BudgetsPage = lazy(() => import("@/pages/budgets/budgetsOverviewPage"));
const BudgetDetailsPage = lazy(() => import("@/pages/budgets/budgetDetailsPage"));
const CategoriesPage = lazy(() => import("@/pages/categories/categoriesOverviewPage"));
const ReportsPage = lazy(() => import("@/pages/reports/reportsOverviewPage"));

const ProfilePage = lazy(() => import("@/pages/settings/profilePage"));
const SecurityPage = lazy(() => import("@/pages/settings/securityPage"));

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
            <DashboardOverviewPage />
          </Suspense>
        ),
      },
      {
        path: "transactions",
        element: (
          <Suspense fallback={<PageLoader />}>
            <TransactionsPage />
          </Suspense>
        ),
      },
      {
        path: "wallets",
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<PageLoader />}>
                <WalletOverviewPage />
              </Suspense>
            ),
          },
          {
            path: ":walletId",
            element: (
              <Suspense fallback={<PageLoader />}>
                <WalletDetailsPage />
              </Suspense>
            ),
          },
        ]
      },
      {
        path: "budgets",
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<PageLoader />}>
                <BudgetsPage />
              </Suspense>
            ),
          },
          {
            path: ":budgetId", 
            element: (
              <Suspense fallback={<PageLoader />}>
                <BudgetDetailsPage />
              </Suspense>
            ),
          },
        ]
      },
      {
        path: "categories",
        element: (
          <Suspense fallback={<PageLoader />}>
            <CategoriesPage />
          </Suspense>
        ),
      },
      {
        path: "reports",
        element: (
          <Suspense fallback={<PageLoader />}>
            <ReportsPage />
          </Suspense>
        ),
      },
      {
        path: "profile",
        element: (
          <Suspense fallback={<PageLoader />}>
            <ProfilePage />
          </Suspense>
        ),
      },
      {
        path: "security",
        element: (
          <Suspense fallback={<PageLoader />}>
            <SecurityPage />
          </Suspense>
        ),
      }
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);