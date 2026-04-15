import type { User } from "@/App";
import Card from "@/components/Card";
import StatusBadge from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";

interface Props {
  user: User;
}

type VitalStatus = "normal" | "warning" | "critical";

const patients = [
  {
    name: "Margaret Johnson",
    age: 78,
    room: "101",
    status: "stable" as const,
    hr: { value: 72, status: "normal" as VitalStatus },
    bp: { value: "118/76", status: "normal" as VitalStatus },
    spo2: { value: 97, status: "normal" as VitalStatus },
    temp: { value: 36.6, status: "normal" as VitalStatus },
    movement: "Active",
    risk: "low" as const,
    lastCheck: "2h ago",
    alerts: 0,
  },
  {
    name: "Harold Smith",
    age: 82,
    room: "103",
    status: "attention" as const,
    hr: { value: 91, status: "warning" as VitalStatus },
    bp: { value: "142/88", status: "warning" as VitalStatus },
    spo2: { value: 95, status: "normal" as VitalStatus },
    temp: { value: 37.2, status: "normal" as VitalStatus },
    movement: "Resting",
    risk: "medium" as const,
    lastCheck: "45m ago",
    alerts: 2,
  },
  {
    name: "Dorothy Williams",
    age: 75,
    room: "107",
    status: "critical" as const,
    hr: { value: 104, status: "critical" as VitalStatus },
    bp: { value: "155/95", status: "critical" as VitalStatus },
    spo2: { value: 93, status: "warning" as VitalStatus },
    temp: { value: 38.1, status: "warning" as VitalStatus },
    movement: "Sedentary",
    risk: "high" as const,
    lastCheck: "10m ago",
    alerts: 3,
  },
  {
    name: "Robert Davis",
    age: 80,
    room: "112",
    status: "stable" as const,
    hr: { value: 68, status: "normal" as VitalStatus },
    bp: { value: "121/79", status: "normal" as VitalStatus },
    spo2: { value: 98, status: "normal" as VitalStatus },
    temp: { value: 36.4, status: "normal" as VitalStatus },
    movement: "Active",
    risk: "low" as const,
    lastCheck: "3h ago",
    alerts: 0,
  },
];

const vitalPill: Record<VitalStatus, string> = {
  normal: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  critical: "bg-red-100 text-red-700",
};

const riskStyles: Record<string, { badge: string; label: string; icon: string }> = {
  low: { badge: "bg-emerald-100 text-emerald-700", label: "Low Risk", icon: "🟢" },
  medium: { badge: "bg-amber-100 text-amber-700", label: "Medium Risk", icon: "🟡" },
  high: { badge: "bg-red-100 text-red-700", label: "High Risk", icon: "🔴" },
};

const upcomingTasks = [
  { time: "2:00 PM", task: "Administer medication — H. Smith", priority: "high" },
  { time: "3:00 PM", task: "Vital signs check — all patients", priority: "medium" },
  { time: "4:30 PM", task: "Family call — D. Williams family", priority: "medium" },
  { time: "6:00 PM", task: "Evening medication round", priority: "high" },
];

export default function CaregiverDashboard({ user }: Props) {
  const { triggerFallDetection, alerts, unreadCount } = useApp();
  const recentAlerts = alerts.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Caregiver Dashboard</h1>
          <p className="text-slate-500 text-lg mt-1">Welcome back, {user.name} · 4 patients under care</p>
        </div>
        {unreadCount > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-2 flex items-center gap-2">
            <span className="text-red-500">🔔</span>
            <span className="font-bold text-red-700 text-sm">{unreadCount} unread alerts</span>
          </div>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Patients", value: "4", icon: "👥", color: "text-blue-600 bg-blue-50" },
          { label: "Stable", value: "2", icon: "✅", color: "text-emerald-600 bg-emerald-50" },
          { label: "Needs Attention", value: "1", icon: "⚠️", color: "text-amber-600 bg-amber-50" },
          { label: "Critical", value: "1", icon: "🚨", color: "text-red-600 bg-red-50" },
        ].map((s) => (
          <Card key={s.label} className={`text-center border-0 ${s.color}`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm font-medium mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Fall Detection Simulator */}
      <Card className="border-orange-200 bg-orange-50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-orange-800">Fall Detection System</h2>
            <p className="text-sm text-orange-600 mt-0.5">Wearable sensors active on all patients. Simulate a fall event below.</p>
          </div>
          <div className="flex gap-2">
            {["Margaret Johnson", "Harold Smith", "Dorothy Williams"].map((name) => (
              <button
                key={name}
                onClick={() => triggerFallDetection(name, `Room ${patients.find((p) => p.name === name)?.room ?? "?"}`)}
                className="text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-xl cursor-pointer transition-colors whitespace-nowrap"
              >
                Fall: {name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-5 gap-6">
        {/* Patient Vitals List */}
        <div className="col-span-3">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Patient Monitoring</h2>
            <div className="space-y-3">
              {patients.map((p) => (
                <div key={p.name} className={`p-4 rounded-2xl border-2 ${p.status === "critical" ? "border-red-200 bg-red-50" : p.status === "attention" ? "border-amber-200 bg-amber-50" : "border-slate-100 bg-white"}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🧓</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800">{p.name}</span>
                          <StatusBadge status={p.status} />
                        </div>
                        <div className="text-sm text-slate-400">Age {p.age} · Room {p.room} · Last check: {p.lastCheck}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold rounded-full px-2 py-0.5 ${riskStyles[p.risk].badge}`}>
                        {riskStyles[p.risk].icon} {riskStyles[p.risk].label}
                      </span>
                      {p.alerts > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">{p.alerts} alerts</span>
                      )}
                    </div>
                  </div>
                  {/* Vitals row */}
                  <div className="grid grid-cols-4 gap-2">
                    <div className={`text-center rounded-xl p-2 ${vitalPill[p.hr.status]}`}>
                      <div className="text-xs font-medium">HR</div>
                      <div className="text-sm font-bold">{p.hr.value} bpm</div>
                    </div>
                    <div className={`text-center rounded-xl p-2 ${vitalPill[p.bp.status]}`}>
                      <div className="text-xs font-medium">BP</div>
                      <div className="text-sm font-bold">{p.bp.value}</div>
                    </div>
                    <div className={`text-center rounded-xl p-2 ${vitalPill[p.spo2.status]}`}>
                      <div className="text-xs font-medium">SpO2</div>
                      <div className="text-sm font-bold">{p.spo2.value}%</div>
                    </div>
                    <div className={`text-center rounded-xl p-2 ${vitalPill[p.temp.status]}`}>
                      <div className="text-xs font-medium">Temp</div>
                      <div className="text-sm font-bold">{p.temp.value}°C</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-2 space-y-4">
          {/* Recent Alerts */}
          <Card>
            <h2 className="text-lg font-semibold text-slate-700 mb-3">Recent Alerts</h2>
            {recentAlerts.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-4">No alerts yet</p>
            ) : (
              <div className="space-y-2">
                {recentAlerts.map((a) => (
                  <div key={a.id} className={`p-3 rounded-xl border-l-4 text-sm ${a.level === "critical" ? "border-red-500 bg-red-50" : a.level === "warning" ? "border-amber-400 bg-amber-50" : a.level === "success" ? "border-emerald-400 bg-emerald-50" : "border-blue-400 bg-blue-50"}`}>
                    <div className="font-semibold text-slate-700">{a.patient}</div>
                    <div className="text-slate-600 text-xs mt-0.5">{a.message}</div>
                    <div className="text-slate-400 text-xs mt-1">{a.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Tasks */}
          <Card>
            <h2 className="text-lg font-semibold text-slate-700 mb-3">Upcoming Tasks</h2>
            <div className="space-y-2">
              {upcomingTasks.map((t) => (
                <div key={t.task} className="p-3 rounded-xl border border-slate-100 bg-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-500">{t.time}</span>
                    <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${t.priority === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                      {t.priority}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-slate-700">{t.task}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
