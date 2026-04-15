import type { User } from "@/App";
import Card from "@/components/Card";

interface Props {
  user: User;
}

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

const medications = [
  { name: "Lisinopril 10mg", purpose: "Blood pressure", frequency: "Once daily (morning)", taken: true },
  { name: "Metformin 500mg", purpose: "Blood sugar", frequency: "Twice daily (meals)", taken: true },
  { name: "Aspirin 81mg", purpose: "Heart health", frequency: "Once daily (morning)", taken: true },
  { name: "Atorvastatin 20mg", purpose: "Cholesterol", frequency: "Once daily (evening)", taken: false },
];

const vitals = [
  { label: "Heart Rate", value: "72 bpm", normal: true, icon: "❤️" },
  { label: "Blood Pressure", value: "118/76 mmHg", normal: true, icon: "🩺" },
  { label: "Blood Oxygen", value: "98%", normal: true, icon: "💧" },
  { label: "Temperature", value: "36.6°C", normal: true, icon: "🌡️" },
  { label: "Blood Glucose", value: "5.8 mmol/L", normal: true, icon: "🩸" },
  { label: "Weight", value: "63 kg", normal: true, icon: "⚖️" },
];

const maxSys = Math.max(...weeklyBP.map((d) => d.sys));

export default function HealthDataPage({ user: _ }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Health Data</h1>
        <p className="text-slate-500 text-lg mt-1">Margaret Johnson · Last updated: Today, 9:30 AM</p>
      </div>

      {/* Vitals Grid */}
      <div className="grid grid-cols-3 gap-4">
        {vitals.map((v) => (
          <Card key={v.label} className="text-center">
            <div className="text-3xl mb-2">{v.icon}</div>
            <div className="text-2xl font-bold text-slate-800">{v.value}</div>
            <div className="text-sm text-slate-400 mt-1">{v.label}</div>
            <div className={`mt-2 text-xs font-semibold rounded-full px-2 py-0.5 inline-block ${v.normal ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
              {v.normal ? "Normal" : "Abnormal"}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* BP Chart */}
        <Card>
          <h2 className="text-xl font-semibold text-slate-700 mb-4">Blood Pressure — 7 Days</h2>
          <div className="flex items-end gap-3 h-36 mb-2">
            {weeklyBP.map((d, i) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-0.5">
                <div className="w-full flex flex-col items-center justify-end gap-0.5" style={{ height: "120px" }}>
                  <div
                    className="w-full rounded-t-sm bg-red-400 transition-all"
                    style={{ height: `${(d.sys / maxSys) * 80}px` }}
                  />
                  <div
                    className="w-full rounded-t-sm bg-blue-400 transition-all"
                    style={{ height: `${(d.dia / maxSys) * 80}px` }}
                  />
                </div>
                <div className="text-xs text-slate-500">{d.day}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-red-400 inline-block" /> Systolic</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-blue-400 inline-block" /> Diastolic</span>
          </div>
        </Card>

        {/* Heart Rate */}
        <Card>
          <h2 className="text-xl font-semibold text-slate-700 mb-4">Heart Rate — 7 Days</h2>
          <div className="flex items-end gap-3 h-36 mb-2">
            {weeklyHR.map((hr, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="w-full flex flex-col items-center justify-end" style={{ height: "120px" }}>
                  <div
                    className="w-full rounded-t-sm bg-emerald-400 transition-all"
                    style={{ height: `${(hr / 100) * 100}px` }}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{["M","T","W","T","F","S","S"][i]}</div>
              </div>
            ))}
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" /> Avg: 72 bpm (Normal range: 60–100)
          </div>
        </Card>
      </div>

      {/* Medications */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-700">Medications Today</h2>
          <span className="text-sm font-medium text-slate-500">3 of 4 taken</span>
        </div>
        <div className="space-y-3">
          {medications.map((m) => (
            <div key={m.name} className={`flex items-center gap-4 p-4 rounded-xl border ${m.taken ? "border-emerald-100 bg-emerald-50" : "border-amber-100 bg-amber-50"}`}>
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
