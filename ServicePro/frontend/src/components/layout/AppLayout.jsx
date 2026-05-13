import { Outlet, NavLink } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useState } from "react";

/* ===================================================== */
/* 🧭 NAV ITEMS */
/* ===================================================== */
const navItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Clients", path: "/clients" },
  { name: "Quotes", path: "/quotes" },
];

/* ===================================================== */
/* 🚀 LAYOUT */
/* ===================================================== */
export default function AppLayout() {
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background">
      {/* ========================= */}
      {/* 📌 SIDEBAR */}
      {/* ========================= */}
      <aside
        className={`border-r bg-card transition-all duration-300 
        ${sidebarOpen ? "w-[260px]" : "w-[80px]"}`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          <span className="font-semibold text-lg">
            {sidebarOpen ? "ServicePro" : "SP"}
          </span>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-xs text-muted-foreground"
          >
            ☰
          </button>
        </div>

        {/* Nav */}
        <nav className="p-3 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-primary text-white"
                    : "hover:bg-muted text-muted-foreground"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* ========================= */}
      {/* 📄 MAIN */}
      {/* ========================= */}
      <div className="flex-1 flex flex-col">
        {/* ========================= */}
        {/* 🔝 TOPBAR */}
        {/* ========================= */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-background">
          <div className="text-sm text-muted-foreground">
            Welcome back, {user?.name || "User"}
          </div>

          <div className="flex items-center gap-4">
            {/* Future: notifications */}

            {/* User */}
            <div className="text-sm font-medium">
              {user?.email}
            </div>

            <button
              onClick={logout}
              className="text-sm text-red-500"
            >
              Logout
            </button>
          </div>
        </header>

        {/* ========================= */}
        {/* 📦 PAGE CONTENT */}
        {/* ========================= */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}