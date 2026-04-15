import type { User } from "@/App";
import type { NavSection } from "@/pages/Dashboard";
import { useApp } from "@/context/AppContext";

interface NavItem {
  id: NavSection;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "alerts", label: "Alerts", icon: "🔔" },
  { id: "health", label: "Health Data", icon: "❤️" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

const roleColors: Record<string, string> = {
  elderly: "bg-emerald-100 text-emerald-800 border-emerald-200",
  caregiver: "bg-blue-100 text-blue-800 border-blue-200",
  doctor: "bg-violet-100 text-violet-800 border-violet-200",
  family: "bg-amber-100 text-amber-800 border-amber-200",
};

const roleIcons: Record<string, string> = {
  elderly: "🧓",
  caregiver: "🩺",
  doctor: "👨‍⚕️",
  family: "👨‍👩‍👧",
};

const roleLabels: Record<string, string> = {
  elderly: "Elderly User",
  caregiver: "Caregiver",
  doctor: "Doctor",
  family: "Family Member",
};

interface Props {
  user: User;
  section: NavSection;
  onNavigate: (s: NavSection) => void;
  onLogout: () => void;
}

export default function Sidebar({ user, section, onNavigate, onLogout }: Props) {
  const { unreadCount } = useApp();

  return (
    <aside className="w-64 flex-shrink-0 h-screen flex flex-col bg-white border-r border-slate-200 shadow-sm">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🌿</span>
          <div>
            <div className="font-bold text-emerald-800 text-lg leading-tight">Serenity</div>
            <div className="font-bold text-emerald-800 text-lg leading-tight">Circle</div>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-5 py-4 border-b border-slate-100">
        <div className={`flex items-center gap-3 p-3 rounded-xl border ${roleColors[user.role]}`}>
          <span className="text-2xl">{roleIcons[user.role]}</span>
          <div className="min-w-0">
            <div className="font-semibold text-sm truncate">{user.name}</div>
            <div className="text-xs opacity-70">{roleLabels[user.role]}</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-all duration-150 cursor-pointer
              ${section === item.id
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"}
            `}
          >
            <span className="text-xl w-7 text-center">{item.icon}</span>
            <span className="text-base">{item.label}</span>
            {item.id === "alerts" && unreadCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-4 py-4 border-t border-slate-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 font-medium transition-all duration-150 cursor-pointer"
        >
          <span className="text-xl w-7 text-center">🚪</span>
          <span className="text-base">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
