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
    condition: "Hypertension, Type 2 Diabetes",
    status: "stable" as const,
    nextReview: "Apr 18",
    bp: "118/76",
    glucose: "5.8 mmol/L",
    trend: "improving",
  },
  {
    name: "Harold Smith",
    age: 82,
    condition: "Congestive Heart Failure",
    status: "attention" as const,
    nextReview: "Apr 16",
    bp: "142/88",
    glucose: "N/A",
    trend: "stable",
  },
  {
    name: "Dorothy Williams",
    age: 75,
    condition: "Post-stroke recovery",
    status: "critical" as const,
    nextReview: "Today",
    bp: "155/95",
    glucose: "7.2 mmol/L",
    trend: "declining",
  },
  {
    name: "Robert Davis",
    age: 80,
    condition: "Osteoarthritis, Mild Dementia",
    status: "stable" as const,
    nextReview: "Apr 22",
    bp: "121/79",
    glucose: "N/A",
    trend: "stable",
  },
];

const recentOrders = [
  { patient: "D. Williams", order: "Adjust amlodipine 5mg → 10mg", date: "Today", type: "prescription" },
  { patient: "H. Smith", order: "Echocardiogram", date: "Today", type: "test" },
  { patient: "M. Johnson", order: "HbA1c blood test", date: "Yesterday", type: "test" },
  { patient: "R. Davis", order: "Physiotherapy referral", date: "Apr 13", type: "referral" },
];

const trendColor: Record<string, string> = {
  improving: "text-emerald-600",
  stable: "text-blue-600",
  declining: "text-red-600",
};

const trendIcon: Record<string, string> = {
  improving: "↑",
  stable: "→",
  declining: "↓",
};

export default function DoctorDashboard({ user }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Patient Overview</h1>
        <p className="text-slate-500 text-lg mt-1">Welcome, {user.name} · 4 active patients</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Active Patients", value: "4", icon: "👥", color: "text-violet-600 bg-violet-50" },
          { label: "Reviews Today", value: "2", icon: "📋", color: "text-blue-600 bg-blue-50" },
          { label: "Pending Tests", value: "3", icon: "🔬", color: "text-amber-600 bg-amber-50" },
          { label: "Critical Alerts", value: "1", icon: "🚨", color: "text-red-600 bg-red-50" },
        ].map((s) => (
          <Card key={s.label} className={`text-center ${s.color} border-0`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm font-medium mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Patient Records</h2>
            <div className="space-y-3">
              {patients.map((p) => (
                <div key={p.name} className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-slate-800">{p.name}</span>
                        <StatusBadge status={p.status} />
                        <span className={`text-sm font-semibold ${trendColor[p.trend]}`}>
                          {trendIcon[p.trend]} {p.trend}
                        </span>
                      </div>
                      <div className="text-sm text-slate-400">{p.condition} · Age {p.age}</div>
                    </div>
                    <div className="text-right text-sm">
                      <div className="font-medium text-slate-600">BP: {p.bp}</div>
                      {p.glucose !== "N/A" && <div className="text-slate-400">Glucose: {p.glucose}</div>}
                      <div className="text-violet-600 font-medium mt-1">Review: {p.nextReview}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Orders */}
        <div className="col-span-1">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Recent Orders</h2>
            <div className="space-y-3">
              {recentOrders.map((o) => (
                <div key={o.order} className="p-3 rounded-xl border border-slate-100 bg-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${
                      o.type === "prescription" ? "bg-violet-100 text-violet-700" :
                      o.type === "test" ? "bg-blue-100 text-blue-700" :
                      "bg-amber-100 text-amber-700"
                    }`}>{o.type}</span>
                    <span className="text-xs text-slate-400">{o.date}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-600">{o.patient}</div>
                  <div className="text-sm text-slate-700 mt-0.5">{o.order}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
