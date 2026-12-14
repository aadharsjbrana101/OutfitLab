import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const userNav = [
  { to: "/dashboard", label: "Home" },
  { to: "/wardrobe", label: "My Wardrobe" },
  { to: "/wardrobe/add", label: "Add Clothing" },
  { to: "/outfit-builder", label: "Outfit Lab" },
  { to: "/analysis", label: "Analysis" },
  { to: "/profile", label: "Profile" },
];

const adminNav = [
  { to: "/admin", label: "Overview", end: true },
  { to: "/admin/users", label: "Users" },
  { to: "/admin/categories", label: "Categories" },
];

export default function AppShell() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  const initial = (user?.name?.[0] || "U").toUpperCase();

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium ${
      isActive
        ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
        : "text-gray-400 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <div className="flex min-h-screen bg-[#09090f] text-white">
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-white/10 bg-[#0c0e17] p-5 lg:flex">
        <div>
          <Link to="/dashboard" className="mb-8 flex items-center gap-2.5 px-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6a2 2 0 1 1 2 2c0 .7-.4 1.2-1 1.6L12 10.5m0 0L4.5 16a1.5 1.5 0 0 0 .9 2.7h13.2a1.5 1.5 0 0 0 .9-2.7L12 10.5Z" />
              </svg>
            </span>
            <span className="text-xl font-bold">
              Outfit<span className="text-purple-400">Lab</span>
            </span>
          </Link>

          <nav className="space-y-1.5">
            {userNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {isAdmin && (
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-purple-400">
                Admin
              </p>
              <nav className="space-y-1.5">
                {adminNav.map((item) => (
                  <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#11131d] p-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-600 text-sm font-bold">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
              <p className="text-xs capitalize text-purple-300">{user?.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 w-full rounded-lg border border-white/10 py-1.5 text-xs font-medium text-gray-300 hover:border-purple-500/50 hover:text-white"
          >
            Log out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 bg-[#0c0e17] px-5 py-3.5 lg:hidden">
          <Link to="/dashboard" className="text-lg font-bold">
            Outfit<span className="text-purple-400">Lab</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-gray-200"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </header>

        {mobileOpen && (
          <div className="border-b border-white/10 bg-[#0c0e17] px-5 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {userNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
              {isAdmin &&
                adminNav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={linkClass}
                  >
                    <span>Admin: {item.label}</span>
                  </NavLink>
                ))}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full rounded-lg border border-purple-500/40 py-2 text-xs font-semibold text-purple-300"
            >
              Log out
            </button>
          </div>
        )}

        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
