import { Outlet, NavLink } from "react-router-dom";

/* ===================================================== */
/* 🧭 ADMIN NAV */
/* ===================================================== */
const adminNav = [
  { name: "Overview", path: "/admin" },
  { name: "Users", path: "/admin/users" },
  { name: "Payments", path: "/admin/payments" },
  { name: "Subscriptions", path: "/admin/subscriptions" },
];

/* ===================================================== */
/* 👑 ADMIN LAYOUT */
/* ===================================================== */
export default function AdminLayout() {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-[260px] border-r bg-black text-white">
        <div className="h-16 flex items-center px-4 border-b border-gray-800 font-semibold">
          Admin Panel
        </div>

        <nav className="p-3 space-y-2">
          {adminNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm ${
                  isActive
                    ? "bg-white text-black"
                    : "text-gray-400 hover:bg-gray-800"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b flex items-center px-6">
          <h1 className="font-semibold">Admin Dashboard</h1>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}