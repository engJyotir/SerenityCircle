import type { User } from "@/App";
import Card from "@/components/Card";
import StatusBadge from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import {
  CognitiveTrendsSection,
  RemotePatientMonitoringSection,
  AIInsightsSection,
  PatientNotesSection,
  DailyHealthLogSection,
} from "@/components/AdvancedSections";

interface Props {
  user: User;
}

type RiskLevel = "low" | "medium" | "high";
type VitalStatus = "normal" | "warning" | "critical";

const patients = [
  {
    name: "Margaret Johnson",
    age: 78,
    condition: "Hypertension, Type 2 Diabetes",
    status: "stable" as const,
    nextReview: "Apr 18",
    bp: { value: "118/76", status: "normal" as VitalStatus },
    hr: { value: "72 bpm", status: "normal" as VitalStatus },
    spo2: { value: "97%", status: "normal" as VitalStatus },
    temp: { value: "36.6°C", status: "normal" as VitalStatus },
    risk: "low" as RiskLevel,
    trend: "improving" as const,
  },
  {
    name: "Harold Smith",
    age: 82,
    condition: "Congestive Heart Failure",
    status: "attention" as const,
    nextReview: "Apr 16",
    bp: { value: "142/88", status: "warning" as VitalStatus },
    hr: { value: "91 bpm", status: "warning" as VitalStatus },
    spo2: { value: "95%", status: "normal" as VitalStatus },
    temp: { value: "37.2°C", status: "normal" as VitalStatus },
    risk: "medium" as RiskLevel,
    trend: "stable" as const,
  },
  {
    name: "Dorothy Williams",
    age: 75,
    condition: "Post-stroke recovery",
    status: "critical" as const,
    nextReview: "Today",
    bp: { value: "155/95", status: "critical" as VitalStatus },
    hr: { value: "104 bpm", status: "critical" as VitalStatus },
    spo2: { value: "93%", status: "warning" as VitalStatus },
    temp: { value: "38.1°C", status: "warning" as VitalStatus },
    risk: "high" as RiskLevel,
    trend: "declining" as const,
  },
  {
    name: "Robert Davis",
    age: 80,
    condition: "Osteoarthritis, Mild Dementia",
    status: "stable" as const,
    nextReview: "Apr 22",
    bp: { value: "121/79", status: "normal" as VitalStatus },
    hr: { value: "68 bpm", status: "normal" as VitalStatus },
    spo2: { value: "98%", status: "normal" as VitalStatus },
    temp: { value: "36.4°C", status: "normal" as VitalStatus },
    risk: "low" as RiskLevel,
    trend: "stable" as const,
  },
];

const riskConfig: Record<RiskLevel, { bg: string; badge: string; bar: string; label: string; icon: string; width: string; alert?: string }> = {
  low: { bg: "bg-emerald-50 border-emerald-200", badge: "bg-emerald-100 text-emerald-700", bar: "bg-emerald-400", label: "Low Risk", icon: "🟢", width: "w-1/4" },
  medium: { bg: "bg-amber-50 border-amber-200", badge: "bg-amber-100 text-amber-700", bar: "bg-amber-400", label: "Medium Risk", icon: "🟡", width: "w-1/2", alert: "Monitor closely — multiple elevated vitals detected." },
  high: { bg: "bg-red-50 border-red-200", badge: "bg-red-100 text-red-700", bar: "bg-red-500", label: "High Risk", icon: "🔴", width: "w-3/4", alert: "High fall risk detected — immediate review recommended." },
};

const vitalStyle: Record<VitalStatus, string> = {
  normal: "bg-emerald-100 text-emerald-800",
  warning: "bg-amber-100 text-amber-800",
  critical: "bg-red-100 text-red-800 font-bold",
};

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

const recentOrders = [
  { patient: "D. Williams", order: "Adjust amlodipine 5mg → 10mg", date: "Today", type: "prescription" },
  { patient: "H. Smith", order: "Echocardiogram", date: "Today", type: "test" },
  { patient: "M. Johnson", order: "HbA1c blood test", date: "Yesterday", type: "test" },
  { patient: "R. Davis", order: "Physiotherapy referral", date: "Apr 13", type: "referral" },
];

export default function DoctorDashboard({ user }: Props) {
  const { alerts } = useApp();
  const recentAlerts = alerts.filter((a) => a.level === "critical" || a.level === "warning").slice(0, 3);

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
          { label: "High Risk", value: "1", icon: "🔴", color: "text-red-600 bg-red-50" },
        ].map((s) => (
          <Card key={s.label} className={`text-center border-0 ${s.color}`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm font-medium mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Critical Alerts */}
      {recentAlerts.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <h2 className="text-base font-bold text-red-800 mb-3">🚨 Active Clinical Alerts</h2>
          <div className="space-y-2">
            {recentAlerts.map((a) => (
              <div key={a.id} className="bg-white rounded-xl px-4 py-3 border border-red-200">
                <div className="flex items-start gap-3">
                  <span className="text-lg">{a.level === "critical" ? "🚨" : "⚠️"}</span>
                  <div>
                    <span className="font-bold text-slate-800 text-sm">{a.patient}: </span>
                    <span className="text-slate-600 text-sm">{a.message}</span>
                    <div className="text-xs text-slate-400 mt-0.5">{a.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-slate-700 mb-4">Patient Records with AI Risk</h2>
            <div className="space-y-4">
              {patients.map((p) => {
                const risk = riskConfig[p.risk];
                return (
                  <div key={p.name} className={`p-4 rounded-2xl border-2 ${risk.bg}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-slate-800">{p.name}</span>
                          <StatusBadge status={p.status} />
                          <span className={`text-sm font-semibold ${trendColor[p.trend]}`}>
                            {trendIcon[p.trend]} {p.trend}
                          </span>
                        </div>
                        <div className="text-sm text-slate-400">{p.condition} · Age {p.age}</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-xs font-bold rounded-full px-2 py-1 ${risk.badge}`}>
                          🤖 {risk.icon} {risk.label}
                        </div>
                        <div className="text-xs text-violet-600 font-medium mt-1">Review: {p.nextReview}</div>
                      </div>
                    </div>

                    {/* AI Risk Bar */}
                    <div className="mb-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-slate-500">AI Risk Score</span>
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all ${risk.bar} ${risk.width}`} />
                        </div>
                      </div>
                      {risk.alert && (
                        <div className={`text-xs font-semibold rounded-lg px-2 py-1 mt-1 ${risk.badge}`}>
                          ⚠️ {risk.alert}
                        </div>
                      )}
                    </div>

                    {/* Vitals grid */}
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: "BP", value: p.bp.value, status: p.bp.status },
                        { label: "HR", value: p.hr.value, status: p.hr.status },
                        { label: "SpO2", value: p.spo2.value, status: p.spo2.status },
                        { label: "Temp", value: p.temp.value, status: p.temp.status },
                      ].map((v) => (
                        <div key={v.label} className={`text-center rounded-xl p-2 ${vitalStyle[v.status]}`}>
                          <div className="text-xs font-medium">{v.label}</div>
                          <div className="text-xs font-bold mt-0.5">{v.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Recent Orders + Cognitive */}
        <div className="col-span-1 space-y-6">
          <CognitiveTrendsSection />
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

      <RemotePatientMonitoringSection />

      <AIInsightsSection />

      <div className="grid grid-cols-2 gap-6">
        <PatientNotesSection author={user.name} readOnly />
        <DailyHealthLogSection />
      </div>
    </div>
  );
}
