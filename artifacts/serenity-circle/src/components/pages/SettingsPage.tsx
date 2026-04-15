import type { User } from "@/App";
import Card from "@/components/Card";

interface Props {
  user: User;
}

const roleLabels: Record<string, string> = {
  elderly: "Elderly User",
  caregiver: "Caregiver",
  doctor: "Doctor",
  family: "Family Member",
};

export default function SettingsPage({ user }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 text-lg mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Profile</h2>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-200 flex items-center justify-center text-3xl">
            🧑
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">{user.name}</div>
            <div className="text-slate-500 text-sm">{roleLabels[user.role]}</div>
          </div>
          <button className="ml-auto px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium cursor-pointer transition-colors">
            Edit Profile
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Full Name", value: user.name },
            { label: "Role", value: roleLabels[user.role] },
            { label: "Email", value: "user@serenitycircle.care" },
            { label: "Phone", value: "+1 (555) 012-3456" },
          ].map((f) => (
            <div key={f.label} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wide">{f.label}</div>
              <div className="text-base font-medium text-slate-700 mt-0.5">{f.value}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Notifications</h2>
        <div className="space-y-3">
          {[
            { label: "Critical Alerts", desc: "Receive alerts for critical health events", on: true },
            { label: "Medication Reminders", desc: "Daily reminders for scheduled medications", on: true },
            { label: "Daily Summary", desc: "End-of-day health and activity report", on: true },
            { label: "Family Updates", desc: "Updates when family members log in or visit", on: false },
            { label: "SMS Notifications", desc: "Receive alerts via text message", on: false },
          ].map((n) => (
            <div key={n.label} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
              <div>
                <div className="font-medium text-slate-700">{n.label}</div>
                <div className="text-sm text-slate-400">{n.desc}</div>
              </div>
              <button
                className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${n.on ? "bg-emerald-500" : "bg-slate-300"}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${n.on ? "translate-x-6" : "translate-x-0.5"}`} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Accessibility */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Accessibility</h2>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600 block mb-2">Text Size</label>
            <div className="flex gap-3">
              {["Normal", "Large", "Extra Large"].map((s) => (
                <button key={s} className={`px-4 py-2 rounded-xl border font-medium text-sm cursor-pointer transition-colors ${s === "Large" ? "bg-emerald-50 border-emerald-300 text-emerald-700" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600 block mb-2">Color Theme</label>
            <div className="flex gap-3">
              {[
                { name: "Green (Default)", color: "bg-emerald-500" },
                { name: "Blue", color: "bg-blue-500" },
                { name: "Purple", color: "bg-violet-500" },
              ].map((t) => (
                <button key={t.name} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 cursor-pointer transition-colors">
                  <span className={`w-4 h-4 rounded-full ${t.color}`} />
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Security</h2>
        <div className="space-y-3">
          {[
            { label: "Change Password", icon: "🔐" },
            { label: "Two-Factor Authentication", icon: "📱" },
            { label: "Active Sessions", icon: "💻" },
            { label: "Download My Data", icon: "📥" },
          ].map((item) => (
            <button key={item.label} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-left transition-colors cursor-pointer">
              <span className="text-xl w-8 text-center">{item.icon}</span>
              <span className="text-base font-medium text-slate-700">{item.label}</span>
              <svg className="w-4 h-4 text-slate-400 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
