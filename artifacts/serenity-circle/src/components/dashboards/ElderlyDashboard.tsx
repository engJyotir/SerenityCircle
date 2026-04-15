import type { User } from "@/App";
import Card from "@/components/Card";

interface Props {
  user: User;
}

const quickActions = [
  { label: "Call for Help", icon: "🆘", color: "bg-red-500 hover:bg-red-600 text-white", large: true },
  { label: "Call Caregiver", icon: "📞", color: "bg-blue-500 hover:bg-blue-600 text-white", large: false },
  { label: "Today's Meds", icon: "💊", color: "bg-emerald-500 hover:bg-emerald-600 text-white", large: false },
  { label: "My Schedule", icon: "📅", color: "bg-amber-500 hover:bg-amber-600 text-white", large: false },
  { label: "Health Check", icon: "❤️", color: "bg-pink-500 hover:bg-pink-600 text-white", large: false },
  { label: "Family Chat", icon: "💬", color: "bg-violet-500 hover:bg-violet-600 text-white", large: false },
];

const reminders = [
  { time: "9:00 AM", label: "Blood pressure medication", done: true },
  { time: "12:00 PM", label: "Lunch & water reminder", done: true },
  { time: "3:00 PM", label: "Afternoon walk", done: false },
  { time: "6:00 PM", label: "Evening medication", done: false },
  { time: "8:00 PM", label: "Caregiver check-in call", done: false },
];

export default function ElderlyDashboard({ user }: Props) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Good afternoon, {user.name.split(" ")[0]}! 👋</h1>
        <p className="text-slate-500 text-lg mt-1">Wednesday, April 15 · You're doing great today</p>
      </div>

      {/* Vitals Strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Heart Rate", value: "72", unit: "bpm", icon: "❤️", ok: true },
          { label: "Blood Pressure", value: "118/76", unit: "mmHg", icon: "🩺", ok: true },
          { label: "Steps Today", value: "2,341", unit: "steps", icon: "🚶", ok: true },
        ].map((v) => (
          <Card key={v.label} className="text-center">
            <div className="text-3xl mb-2">{v.icon}</div>
            <div className="text-2xl font-bold text-slate-800">{v.value}</div>
            <div className="text-sm text-slate-400">{v.unit}</div>
            <div className="text-sm font-medium text-slate-500 mt-1">{v.label}</div>
            <div className="mt-2 text-xs font-semibold text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5 inline-block">Normal</div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((a) => (
            <button
              key={a.label}
              className={`
                flex items-center gap-3 rounded-2xl font-semibold transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer
                ${a.large ? "col-span-2 py-6 text-xl justify-center" : "py-4 px-5 text-base"}
                ${a.color}
              `}
            >
              <span className={a.large ? "text-3xl" : "text-2xl"}>{a.icon}</span>
              {a.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Today's Reminders */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Today's Reminders</h2>
        <div className="space-y-2">
          {reminders.map((r) => (
            <div
              key={r.label}
              className={`flex items-center gap-4 p-3 rounded-xl border ${r.done ? "bg-slate-50 border-slate-100 opacity-60" : "bg-white border-slate-200"}`}
            >
              <div className={`w-5 h-5 rounded-full flex-shrink-0 border-2 flex items-center justify-center ${r.done ? "bg-emerald-400 border-emerald-400" : "border-slate-300"}`}>
                {r.done && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium text-slate-500 w-16 flex-shrink-0">{r.time}</span>
              <span className={`text-base font-medium ${r.done ? "line-through text-slate-400" : "text-slate-700"}`}>{r.label}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
