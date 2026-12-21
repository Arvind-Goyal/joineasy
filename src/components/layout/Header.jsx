
import { Bell, Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Header({ mobileMenuOpen, onMenuClick }) {
  const { user } = useAuth();

  return (
    <header className="h-[70px] bg-white border-b border-[#EAEAEA] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">

      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-controls="main-navigation"
          aria-expanded={mobileMenuOpen}
          onClick={onMenuClick}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 md:hidden"
        >
          <Menu size={20} strokeWidth={1.8} />
        </button>

        <p className="truncate text-sm text-gray-500">
          Assignment Management Portal
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <button
          aria-label="Notifications"
          className="text-gray-500 hover:text-gray-800"
        >
          <Bell size={19} strokeWidth={1.8} />
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#F2EFF7] text-[#7655A6] flex items-center justify-center text-sm font-semibold">
            {user.name.charAt(0)}
          </div>

          <span className="hidden max-w-36 truncate text-sm font-medium sm:block">
            {user.name}
          </span>
        </div>
      </div>

    </header>
  );
}
