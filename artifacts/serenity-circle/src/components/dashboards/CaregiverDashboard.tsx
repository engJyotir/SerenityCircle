import type { User } from "@/App";
import Card from "@/components/Card";
import StatusBadge from "@/components/StatusBadge";

interface Props {
  user: User;
}

const patients = [
  {
    name: "Margaret Johnson",
    age: 78,
    room: "101",
    status: "stable" as const,
    bp: "118/76",
    hr: "72",
    lastCheck: "2h ago",
    medications: 3,
    alerts: 0,
  },
  {
    name: "Harold Smith",
    age: 82,
    room: "103",
    status: "attention" as const,
    bp: "142/88",
    hr: "91",
    lastCheck: "45m ago",
    medications: 5,
    alerts: 2,
  },
  {
    name: "Dorothy Williams",
    age: 75,
    room: "107",
    status: "critical" as const,
    bp: "155/95",
    hr: "104",
    lastCheck: "10m ago",
    medications: 4,
    alerts: 3,
  },
  {
    name: "Robert Davis",
    age: 80,
    room: "112",
    status: "stable" as const,
    bp: "121/79",
    hr: "68",
    lastCheck: "3h ago",
    medications: 2,
    alerts: 0,
  },
];

const upcomingTasks = [
  { time: "2:00 PM", task: "Administer medication — H. Smith", priority: "high" },
  { time: "3:00 PM", task: "Vital signs check — all patients", priority: "medium" },
  { time: "4:30 PM", task: "Family call — D. Williams family", priority: "medium" },
  { time: "6:00 PM", task: "Evening medication round", priority: "high" },
];

export default function CaregiverDashboard({ user }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Caregiver Dashboard</h1>
        <p className="text-slate-500 text-lg mt-1">Welcome back, {user.name} · 4 patients under care</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Patients", value: "4", icon: "👥", color: "text-blue-600 bg-blue-50" },
          { label: "Stable", value: "2", icon: "✅", color: "text-emerald-600 bg-emerald-50" },
          { label: "Needs Attention", value: "1", icon: "⚠️", color: "text-amber-600 bg-amber-50" },
          { label: "Critical", value: "1", icon: "🚨", color: "text-red-600 bg-red-50" },
        ].map((s) => (
          <Card key={s.label} className={`text-center ${s.color} border-0`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm font-medium mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Patient List */}
        <div className="col-span-3">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Patient Overview</h2>
            <div className="space-y-3">
              {patients.map((p) => (
                <div key={p.name} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-xl flex-shrink-0">
                    🧓
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800">{p.name}</span>
                      <StatusBadge status={p.status} />
                    </div>
                    <div className="text-sm text-slate-400 mt-0.5">Age {p.age} · Room {p.room} · {p.medications} meds · Last check: {p.lastCheck}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-medium text-slate-600">BP: {p.bp}</div>
                    <div className="text-sm text-slate-400">HR: {p.hr} bpm</div>
                    {p.alerts > 0 && (
                      <div className="text-xs font-bold text-red-500 mt-1">{p.alerts} alerts</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Tasks */}
        <div className="col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Upcoming Tasks</h2>
            <div className="space-y-3">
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
