
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  LogOut,
  Layers,
  X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function Sidebar({ mobileOpen, onNavigate, onClose }) {
  const { user, logout } = useAuth();

  if (!user) return null;

  const isAdmin = user.role === "admin";

  const navigation = [
    {
      label: "Dashboard",
      path: isAdmin ? "/admin" : "/student",
      icon: LayoutDashboard,
      end: true,
    },
    {
      label: "Assignments",
      path: isAdmin
        ? "/admin/assignments"
        : "/student/assignments",
      icon: ClipboardList,
      end: false,
    },
    
  ];

  return (
    <aside
      id="main-navigation"
      className={`shrink-0 flex-col border-r border-[#EAEAEA] bg-white ${
        mobileOpen
          ? "fixed inset-y-0 left-0 z-50 flex h-[100dvh] min-h-0 w-[280px] max-w-[85vw]"
          : "hidden"
      } md:static md:z-auto md:flex md:min-h-screen md:w-[220px] lg:w-[240px]`}
    >

      {/* Logo */}
      <div className="h-[70px] flex items-center justify-between px-6 border-b border-[#EAEAEA]">
        <div className="flex items-center gap-2">
          <Layers
            size={23}
            strokeWidth={1.8}
            className="text-[#7655A6]"
          />

          <span className="text-xl font-semibold tracking-tight">
            JoinEazy
          </span>
        </div>
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 md:hidden"
        >
          <X size={19} />
        </button>
      </div>

      {/* Navigation */}
      <div className="px-4 py-6 flex-1">

        <p className="text-[11px] font-semibold text-gray-400 tracking-wider px-3 mb-3">
          MENU
        </p>

        <nav className="space-y-1" aria-label="Main navigation">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                    isActive
                      ? "bg-[#F2EFF7] text-[#7655A6] font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                }
              >
                <Icon size={18} strokeWidth={1.8} />
                {item.label}
              </NavLink>
            );
          })}

        </nav>

      </div>

      {/* User Profile */}
      <div className="border-t border-[#EAEAEA] p-4">

        <div className="flex items-center gap-3 mb-4">

          <div className="w-9 h-9 rounded-full bg-[#F2EFF7] text-[#7655A6] flex items-center justify-center text-sm font-semibold shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium truncate">
              {user.name}
            </p>

            <p className="text-xs text-gray-500 capitalize">
              {user.role}
            </p>
          </div>

        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition-colors"
        >
          <LogOut size={17} strokeWidth={1.8} />
          Sign out
        </button>

      </div>

    </aside>
  );
}
