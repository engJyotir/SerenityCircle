import type { User } from "@/App";
import Card from "@/components/Card";

interface Props {
  user: User;
}

type VitalStatus = "normal" | "warning" | "critical";

interface VitalCard {
  label: string;
  value: string;
  unit: string;
  icon: string;
  status: VitalStatus;
  range: string;
  history: string;
}

const vitals: VitalCard[] = [
  { label: "Heart Rate", value: "72", unit: "bpm", icon: "❤️", status: "normal", range: "60–100 bpm", history: "Avg 71 bpm this week" },
  { label: "Blood Pressure", value: "118/76", unit: "mmHg", icon: "🩺", status: "normal", range: "<130/80 mmHg", history: "Stable this week" },
  { label: "Blood Oxygen (SpO2)", value: "97", unit: "%", icon: "💧", status: "normal", range: "≥95%", history: "Normal all week" },
  { label: "Temperature", value: "36.6", unit: "°C", icon: "🌡️", status: "normal", range: "36.0–37.5°C", history: "Normal" },
  { label: "Blood Glucose", value: "5.8", unit: "mmol/L", icon: "🩸", status: "normal", range: "4.0–7.8 fasting", history: "Avg 6.1 this week" },
  { label: "Respiratory Rate", value: "16", unit: "br/min", icon: "🫁", status: "normal", range: "12–20 br/min", history: "Normal" },
];

const vitalCardStyle: Record<VitalStatus, { border: string; badge: string; label: string; dot: string }> = {
  normal: { border: "border-emerald-200 bg-emerald-50", badge: "bg-emerald-100 text-emerald-700", label: "Normal", dot: "bg-emerald-500" },
  warning: { border: "border-amber-200 bg-amber-50", badge: "bg-amber-100 text-amber-700", label: "Warning", dot: "bg-amber-400" },
  critical: { border: "border-red-200 bg-red-50", badge: "bg-red-100 text-red-700", label: "Critical", dot: "bg-red-500" },
};

const weeklyBP = [
  { day: "Mon", sys: 120, dia: 78 },
  { day: "Tue", sys: 118, dia: 76 },
  { day: "Wed", sys: 122, dia: 80 },
  { day: "Thu", sys: 115, dia: 74 },
  { day: "Fri", sys: 119, dia: 77 },
  { day: "Sat", sys: 121, dia: 79 },
  { day: "Sun", sys: 118, dia: 76 },
];

const weeklyHR = [72, 75, 71, 68, 73, 74, 72];
const weeklySpO2 = [97, 96, 98, 97, 95, 97, 97];
const maxSys = Math.max(...weeklyBP.map((d) => d.sys));

const medications = [
  { name: "Lisinopril 10mg", purpose: "Blood pressure", frequency: "Once daily (morning)", taken: true },
  { name: "Metformin 500mg", purpose: "Blood sugar", frequency: "Twice daily (meals)", taken: true },
  { name: "Aspirin 81mg", purpose: "Heart health", frequency: "Once daily (morning)", taken: false },
  { name: "Atorvastatin 20mg", purpose: "Cholesterol", frequency: "Once daily (evening)", taken: false },
];

export default function HealthDataPage({ user: _ }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Health Data</h1>
        <p className="text-slate-500 text-lg mt-1">Margaret Johnson · Last updated: Today, 9:30 AM</p>
      </div>

      {/* Color-coded Vitals */}
      <div>
        <h2 className="text-lg font-semibold text-slate-700 mb-3">Real-Time Vitals</h2>
        <div className="grid grid-cols-3 gap-4">
          {vitals.map((v) => {
            const s = vitalCardStyle[v.status];
            return (
              <div key={v.label} className={`rounded-2xl border-2 p-4 ${s.border}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{v.icon}</span>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${s.dot} ${v.status === "critical" ? "animate-pulse" : ""}`} />
                    <span className={`text-xs font-bold rounded-full px-2 py-0.5 ${s.badge}`}>{s.label}</span>
                  </div>
                </div>
                <div className="text-2xl font-black text-slate-800">
                  {v.value}<span className="text-sm font-medium text-slate-500 ml-1">{v.unit}</span>
                </div>
                <div className="text-sm font-medium text-slate-500 mt-0.5">{v.label}</div>
                <div className="text-xs text-slate-400 mt-1">Normal: {v.range}</div>
                <div className="text-xs text-slate-400">{v.history}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-6">
        {/* BP Chart */}
        <Card>
          <h2 className="text-base font-semibold text-slate-700 mb-3">Blood Pressure — 7 Days</h2>
          <div className="flex items-end gap-2 h-28">
            {weeklyBP.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center">
                <div className="w-full flex flex-col gap-0.5 items-center justify-end" style={{ height: "100px" }}>
                  <div className="w-full rounded-t-sm bg-red-400" style={{ height: `${(d.sys / maxSys) * 60}px` }} />
                  <div className="w-full rounded-t-sm bg-blue-400" style={{ height: `${(d.dia / maxSys) * 60}px` }} />
                </div>
                <div className="text-xs text-slate-400 mt-1">{d.day}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3 text-xs text-slate-500 mt-2">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-red-400 inline-block" /> Sys</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-blue-400 inline-block" /> Dia</span>
          </div>
        </Card>

        {/* HR Chart */}
        <Card>
          <h2 className="text-base font-semibold text-slate-700 mb-3">Heart Rate — 7 Days</h2>
          <div className="flex items-end gap-2 h-28">
            {weeklyHR.map((hr, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="w-full flex items-end" style={{ height: "100px" }}>
                  <div className="w-full rounded-t-sm bg-emerald-400" style={{ height: `${(hr / 100) * 90}px` }} />
                </div>
                <div className="text-xs text-slate-400 mt-1">{["M","T","W","T","F","S","S"][i]}</div>
              </div>
            ))}
          </div>
          <div className="text-xs text-slate-400 mt-2">Avg: 72 bpm · Range: 60–100</div>
        </Card>

        {/* SpO2 Chart */}
        <Card>
          <h2 className="text-base font-semibold text-slate-700 mb-3">SpO2 — 7 Days</h2>
          <div className="flex items-end gap-2 h-28">
            {weeklySpO2.map((val, i) => {
              const status = val >= 95 ? "bg-blue-400" : val >= 90 ? "bg-amber-400" : "bg-red-500";
              return (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-end" style={{ height: "100px" }}>
                    <div className={`w-full rounded-t-sm ${status}`} style={{ height: `${(val / 100) * 90}px` }} />
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{["M","T","W","T","F","S","S"][i]}</div>
                </div>
              );
            })}
          </div>
          <div className="text-xs text-slate-400 mt-2">Avg: 97% · Target: ≥95%</div>
        </Card>
      </div>

      {/* Medications */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-700">Medications Today</h2>
          <span className="text-sm font-medium text-slate-500">
            {medications.filter((m) => m.taken).length} of {medications.length} taken
          </span>
        </div>
        <div className="space-y-3">
          {medications.map((m) => (
            <div key={m.name} className={`flex items-center gap-4 p-4 rounded-xl border-2 ${m.taken ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${m.taken ? "bg-emerald-100" : "bg-amber-100"}`}>
                💊
              </div>
              <div className="flex-1">
                <div className="font-semibold text-slate-800">{m.name}</div>
                <div className="text-sm text-slate-500">{m.purpose} · {m.frequency}</div>
              </div>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${m.taken ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                {m.taken ? "✓ Taken" : "⏳ Pending"}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
