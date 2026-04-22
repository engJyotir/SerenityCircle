import type { User } from "@/App";
import Card from "@/components/Card";
import { useApp } from "@/context/AppContext";
import {
  FamilyEmergencyNotification,
  WeeklyHealthSummarySection,
  DailyHealthLogSection,
} from "@/components/AdvancedSections";

interface Props {
  user: User;
}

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

const levelStyles: Record<string, string> = {
  critical: "border-l-4 border-red-500 bg-red-50",
  warning: "border-l-4 border-amber-400 bg-amber-50",
  info: "border-l-4 border-blue-400 bg-blue-50",
  success: "border-l-4 border-emerald-400 bg-emerald-50",
};

const levelIcon: Record<string, string> = {
  critical: "🚨",
  warning: "⚠️",
  info: "ℹ️",
  success: "✅",
};

export default function FamilyDashboard({ user }: Props) {
  const { alerts, medications } = useApp();

  const takenMeds = medications.filter((m) => m.status === "taken").length;
  const medAdherence = Math.round((takenMeds / medications.length) * 100);
  const displayAlerts = alerts.slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Family Portal</h1>
        <p className="text-slate-500 text-lg mt-1">Welcome, {user.name} · Caring for Margaret Johnson</p>
      </div>

      {/* Emergency Notification */}
      <FamilyEmergencyNotification />

      {/* Weekly Health Summary */}
      <WeeklyHealthSummarySection />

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
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                Stable condition
              </span>
              <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">
                🤖 Low Risk
              </span>
            </div>
          </div>
          <div className="ml-auto flex flex-col gap-2">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer">
              📞 Call Caregiver
            </button>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer">
              💬 Send Message
            </button>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="text-center bg-emerald-50 border-0">
          <div className="text-3xl mb-1">💊</div>
          <div className="text-3xl font-bold text-emerald-700">{medAdherence}%</div>
          <div className="text-sm font-medium text-slate-500 mt-1">Medication Adherence</div>
          <div className="text-xs text-slate-400">{takenMeds} of {medications.length} taken today</div>
        </Card>
        <Card className="text-center bg-blue-50 border-0">
          <div className="text-3xl mb-1">🚶</div>
          <div className="text-3xl font-bold text-blue-700">2,341</div>
          <div className="text-sm font-medium text-slate-500 mt-1">Steps Today</div>
          <div className="text-xs text-slate-400">Goal: 3,000</div>
        </Card>
        <Card className="text-center bg-amber-50 border-0">
          <div className="text-3xl mb-1">🔔</div>
          <div className="text-3xl font-bold text-amber-700">{alerts.filter((a) => !a.read).length}</div>
          <div className="text-sm font-medium text-slate-500 mt-1">Unread Alerts</div>
          <div className="text-xs text-slate-400">Tap Alerts to review</div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Live Alerts Feed */}
        <Card>
          <h2 className="text-xl font-semibold text-slate-700 mb-4">Live Updates</h2>
          {displayAlerts.length === 0 ? (
            <p className="text-slate-400 text-center py-6">All clear — no alerts</p>
          ) : (
            <div className="space-y-2">
              {displayAlerts.map((a) => (
                <div key={a.id} className={`p-3 rounded-xl ${levelStyles[a.level]}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-base">{levelIcon[a.level]}</span>
                    <div>
                      <div className="text-sm font-medium text-slate-700">{a.message}</div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {a.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        {!a.read && <span className="ml-2 text-blue-500 font-semibold">New</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Charts */}
        <div className="space-y-4">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Weekly Activity</h2>
            <div className="flex items-end gap-2 h-28">
              {weeklyStats.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col items-center justify-end flex-1">
                    <div
                      className="w-full rounded-t-md bg-blue-400"
                      style={{ height: `${(d.steps / maxSteps) * 80}px` }}
                    />
                  </div>
                  <div className="text-xs text-slate-500">{d.day}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-400 mt-2 text-center">Daily steps this week</div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-3">Medication This Week</h2>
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

      <DailyHealthLogSection />
    </div>
  );
}
