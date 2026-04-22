import { useState } from "react";
import type { Role, User } from "@/App";

interface Props {
  role: Role;
  onSignIn: (user: User) => void;
  onBack: () => void;
}

const roleConfig: Record<Role, { label: string; icon: string; accent: string; ring: string; button: string }> = {
  elderly: {
    label: "Elderly User",
    icon: "🧓",
    accent: "bg-emerald-100 border-emerald-300 text-emerald-800",
    ring: "focus:ring-emerald-500 focus:border-emerald-500",
    button: "bg-emerald-600 hover:bg-emerald-700",
  },
  caregiver: {
    label: "Caregiver",
    icon: "🩺",
    accent: "bg-blue-100 border-blue-300 text-blue-800",
    ring: "focus:ring-blue-500 focus:border-blue-500",
    button: "bg-blue-600 hover:bg-blue-700",
  },
  doctor: {
    label: "Doctor",
    icon: "👨‍⚕️",
    accent: "bg-violet-100 border-violet-300 text-violet-800",
    ring: "focus:ring-violet-500 focus:border-violet-500",
    button: "bg-violet-600 hover:bg-violet-700",
  },
  family: {
    label: "Family Member",
    icon: "👨‍👩‍👧",
    accent: "bg-amber-100 border-amber-300 text-amber-800",
    ring: "focus:ring-amber-500 focus:border-amber-500",
    button: "bg-amber-600 hover:bg-amber-700",
  },
};

export default function SignInScreen({ role, onSignIn, onBack }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const cfg = roleConfig[role];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username/email and password to continue.");
      return;
    }
    setError(null);
    const displayName = username.includes("@") ? username.split("@")[0] : username;
    const formatted = displayName
      .split(/[._\s]+/)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" ");
    onSignIn({ name: formatted || cfg.label, role });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 border-4 border-emerald-300 mb-3 shadow-md">
            <span className="text-3xl">🌿</span>
          </div>
          <h1 className="text-3xl font-bold text-emerald-800 tracking-tight">Serenity Circle</h1>
        </div>

        {/* Sign In Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          {/* Role Header */}
          <div className={`flex items-center gap-3 p-3 rounded-2xl border-2 mb-6 ${cfg.accent}`}>
            <span className="text-3xl">{cfg.icon}</span>
            <div>
              <div className="text-xs font-semibold opacity-70 uppercase tracking-wide">Signing in as</div>
              <div className="text-lg font-bold">{cfg.label}</div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-1">{cfg.label} Sign In</h2>
          <p className="text-slate-500 mb-6 text-sm">Enter your credentials to access your dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Username or Email
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. margaret.j@email.com"
                className={`w-full px-4 py-3 text-base rounded-xl border-2 border-slate-200 outline-none transition-colors ${cfg.ring}`}
                autoComplete="username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`w-full px-4 py-3 text-base rounded-xl border-2 border-slate-200 outline-none transition-colors ${cfg.ring}`}
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-sm text-red-700 flex items-start gap-2">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <button type="button" className="text-emerald-600 hover:text-emerald-800 font-medium cursor-pointer">
                Forgot password?
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <button
                type="button"
                onClick={onBack}
                className="col-span-1 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="submit"
                className={`col-span-2 py-3.5 rounded-2xl text-white font-semibold text-base shadow-md hover:shadow-lg transition-all cursor-pointer ${cfg.button}`}
              >
                Sign In
              </button>
            </div>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            Demo mode — any non-empty username and password will work
          </p>
        </div>
      </div>
    </div>
  );
}
