import type { User } from "@/App";
import Card from "@/components/Card";

interface Props {
  user: User;
}

const alerts = [
  { time: "Today 10:23 AM", msg: "Margaret's blood pressure was slightly elevated this morning", level: "warning" },
  { time: "Today 9:00 AM", msg: "Morning medication taken successfully", level: "info" },
  { time: "Yesterday 6:15 PM", msg: "Evening check-in completed with caregiver Sarah", level: "info" },
  { time: "Yesterday 2:00 PM", msg: "Afternoon walk completed — 1,800 steps", level: "success" },
  { time: "Apr 13 8:30 AM", msg: "Dr. Chen reviewed health records and updated medication", level: "info" },
];

const levelStyles: Record<string, string> = {
  warning: "border-l-4 border-amber-400 bg-amber-50",
  info: "border-l-4 border-blue-400 bg-blue-50",
  success: "border-l-4 border-emerald-400 bg-emerald-50",
  critical: "border-l-4 border-red-400 bg-red-50",
};

const levelIcon: Record<string, string> = {
  warning: "⚠️",
  info: "ℹ️",
  success: "✅",
  critical: "🚨",
};

const weeklyStats = [
  { day: "Mon", steps: 2100, meds: true },
  { day: "Tue", steps: 1800, meds: true },
  { day: "Wed", steps: 2341, meds: true },
  { day: "Thu", steps: 1600, meds: false },
  { day: "Fri", steps: 900, meds: true },
  { day: "Sat", steps: 2800, meds: true },
  { day: "Sun", steps: 2200, meds: true },
];

const maxSteps = Math.max(...weeklyStats.map((d) => d.steps));

export default function FamilyDashboard({ user }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Family Portal</h1>
        <p className="text-slate-500 text-lg mt-1">Welcome, {user.name} · Caring for Margaret Johnson</p>
      </div>

      {/* Status Card */}
      <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 border-0">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-3xl shadow-sm">
            🧓
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">Margaret Johnson</div>
            <div className="text-slate-500">Age 78 · Room 101 · Sunrise Care Home</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                Stable condition
              </span>
              <span className="text-slate-400 text-sm">Last update: 2 hours ago</span>
            </div>
          </div>
          <div className="ml-auto">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer">
              📞 Call Caregiver
            </button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <Card>
          <h2 className="text-xl font-semibold text-slate-700 mb-4">Recent Updates</h2>
          <div className="space-y-2">
            {alerts.map((a) => (
              <div key={a.msg} className={`p-3 rounded-xl ${levelStyles[a.level]}`}>
                <div className="flex items-start gap-2">
                  <span className="text-base">{levelIcon[a.level]}</span>
                  <div>
                    <div className="text-sm font-medium text-slate-700">{a.msg}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{a.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Weekly Activity */}
        <div className="space-y-4">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Weekly Activity</h2>
            <div className="flex items-end gap-2 h-28">
              {weeklyStats.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col items-center justify-end flex-1">
                    <div
                      className="w-full rounded-t-md bg-blue-400 transition-all"
                      style={{ height: `${(d.steps / maxSteps) * 80}px` }}
                    />
                  </div>
                  <div className="text-xs text-slate-500">{d.day}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-400 mt-2 text-center">Daily step count this week</div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-3">Medication Adherence</h2>
            <div className="flex gap-2 flex-wrap">
              {weeklyStats.map((d) => (
                <div key={d.day} className="flex flex-col items-center gap-1">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base font-bold ${d.meds ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                    {d.meds ? "✓" : "✗"}
                  </div>
                  <span className="text-xs text-slate-400">{d.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-sm text-slate-500">
              <span className="font-semibold text-emerald-600">6 of 7 days</span> — 86% adherence this week
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
