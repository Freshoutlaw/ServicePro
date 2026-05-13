import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import { useAuthStore } from "@/store/authStore";
import ThemeToggle from "@/components/shared/ThemeToggle";
/* ===================================================== */
/* 📦 LAZY LOAD PAGES */
/* ===================================================== */

// Auth
const Login = lazy(() => import("@/pages/auth/Login"));
const Register = lazy(() => import("@/pages/auth/Register"));
const Landing = lazy(() => import("@/pages/Landing"));

// App
const Dashboard = lazy(() => import("@/pages/dashboard/Dashboard"));
const Clients = lazy(() => import("@/pages/clients/Clients"));
const ClientDetails = lazy(() => import("@/pages/clients/ClientDetails"));
const CreateClient = lazy(() => import("@/pages/clients/CreateClient"));

const Quotes = lazy(() => import("@/pages/quotes/Quotes"));
const CreateQuote = lazy(() => import("@/pages/quotes/CreateQuote"));
const QuoteView = lazy(() => import("@/pages/quotes/QuoteView"));

const Settings = lazy(() => import("@/pages/settings/Settings"));

// Public
const PublicQuote = lazy(() => import("@/pages/public/PublicQuote"));

// Admin
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminUsers = lazy(() => import("@/pages/admin/AdminUsers"));
const AdminPayments = lazy(() => import("@/pages/admin/AdminPayments"));
const AdminSubscriptions = lazy(() => import("@/pages/admin/AdminSubscriptions"));

/* ===================================================== */
/* 🧱 LAYOUTS */
/* ===================================================== */
import AppLayout from "@/components/layout/AppLayout";
import AdminLayout from "@/components/layout/AdminLayout";

/* ===================================================== */
/* ⏳ GLOBAL LOADER */
/* ===================================================== */
const Loader = () => (
  <div className="h-screen flex items-center justify-center">
    <div className="animate-pulse text-sm text-gray-500">
      Loading...
    </div>
  </div>
);

/* ===================================================== */
/* 🔐 AUTH GUARDS */
/* ===================================================== */

// Wait for auth hydration before routing
const AuthGate = ({ children }) => {
  const { isHydrated } = useAuthStore();

  if (!isHydrated) return <Loader />;

  return children;
};

// Protected routes
const ProtectedRoute = () => {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

// Admin routes
const AdminRoute = () => {
  const { user } = useAuthStore();

  if (!user || user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

/* ===================================================== */
/* 🚀 ROUTES */
/* ===================================================== */

export default function AppRoutes() {
  return (
    <AuthGate>
      <Suspense fallback={<Loader />}>
        <Routes>

          {/* ========================= */}
          {/* 🌐 PUBLIC */}
          {/* ========================= */}
          <Route path="/" element={<Landing />} />
          <Route path="/q/:quoteId/:token" element={<PublicQuote />} />

          {/* ========================= */}
          {/* 🔓 AUTH */}
          {/* ========================= */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ========================= */}
          {/* 🔐 PROTECTED APP */}
          {/* ========================= */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>

              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />

              {/* Clients */}
              <Route path="/clients" element={<Clients />} />
              <Route path="/clients/create" element={<CreateClient />} />
              <Route path="/clients/:id" element={<ClientDetails />} />

              {/* Quotes */}
              <Route path="/quotes" element={<Quotes />} />
              <Route path="/quotes/create" element={<CreateQuote />} />
              <Route path="/quotes/:id" element={<QuoteView />} />

            </Route>
          </Route>

          {/* ========================= */}
          {/* 👑 ADMIN */}
          {/* ========================= */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>

              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="subscriptions" element={<AdminSubscriptions />} />

            </Route>
          </Route>

          {/* ========================= */}
          {/* ❌ FALLBACK */}
          {/* ========================= */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </Suspense>
    </AuthGate>
  );
}