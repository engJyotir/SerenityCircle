import type { User } from "@/App";
import Card from "@/components/Card";
import { useApp } from "@/context/AppContext";
import {
  ConnectWithFamilySection,
  VoiceAssistantSection,
  DailyHealthLogSection,
} from "@/components/AdvancedSections";

interface Props {
  user: User;
}

type VitalStatus = "normal" | "warning" | "critical";

interface Vital {
  label: string;
  value: string;
  unit: string;
  icon: string;
  status: VitalStatus;
  subtext: string;
}

const vitals: Vital[] = [
  { label: "Heart Rate", value: "72", unit: "bpm", icon: "❤️", status: "normal", subtext: "Normal: 60–100" },
  { label: "Blood Oxygen", value: "97", unit: "% SpO2", icon: "💧", status: "normal", subtext: "Normal: ≥95%" },
  { label: "Temperature", value: "36.6", unit: "°C", icon: "🌡️", status: "normal", subtext: "Normal: 36–37.5" },
  { label: "Movement", value: "Active", unit: "", icon: "🚶", status: "normal", subtext: "Last move: 5 min ago" },
];

const vitalStyle: Record<VitalStatus, { card: string; badge: string }> = {
  normal: { card: "border-emerald-200 bg-emerald-50", badge: "bg-emerald-100 text-emerald-700" },
  warning: { card: "border-amber-200 bg-amber-50", badge: "bg-amber-100 text-amber-700" },
  critical: { card: "border-red-200 bg-red-50", badge: "bg-red-100 text-red-700" },
};

const vitalLabel: Record<VitalStatus, string> = {
  normal: "Normal",
  warning: "Warning",
  critical: "Critical",
};

export default function ElderlyDashboard({ user }: Props) {
  const { triggerSOS, medications, takeMedication, snoozeMedication, addAlert } = useApp();

  const pendingMeds = medications.filter((m) => m.status === "pending" || m.status === "snoozed");
  const takenCount = medications.filter((m) => m.status === "taken").length;

  function handleMissed(medName: string) {
    addAlert({
      type: "medication",
      level: "warning",
      patient: user.name,
      message: `Medication missed: ${medName} — reminder sent to caregiver`,
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Good afternoon, {user.name.split(" ")[0]}! 👋</h1>
          <p className="text-slate-500 text-lg mt-1">Wednesday, April 15 · You're doing great today</p>
        </div>
        {/* Risk Badge */}
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2">
          <span className="text-emerald-500 text-lg">🤖</span>
          <div>
            <div className="text-xs text-slate-400 font-medium">AI Risk Level</div>
            <div className="text-sm font-bold text-emerald-700">Low Risk</div>
          </div>
        </div>
      </div>

      {/* SOS Button — Large, prominent */}
      <button
        onClick={() => triggerSOS(user.name)}
        className="w-full py-6 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-3xl font-black text-2xl shadow-lg hover:shadow-xl transition-all duration-150 cursor-pointer flex items-center justify-center gap-4"
      >
        <span className="text-4xl">🆘</span>
        SOS — Emergency Help
      </button>

      {/* Vitals */}
      <div>
        <h2 className="text-xl font-semibold text-slate-700 mb-3">My Vitals Right Now</h2>
        <div className="grid grid-cols-2 gap-3">
          {vitals.map((v) => (
            <div
              key={v.label}
              className={`rounded-2xl border-2 p-4 flex items-center gap-4 ${vitalStyle[v.status].card}`}
            >
              <div className="text-4xl">{v.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-500 text-sm">{v.label}</div>
                <div className="font-black text-slate-800 text-2xl leading-tight">
                  {v.value}<span className="text-base font-medium text-slate-500 ml-1">{v.unit}</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{v.subtext}</div>
              </div>
              <span className={`text-xs font-bold rounded-full px-2 py-0.5 self-start ${vitalStyle[v.status].badge}`}>
                {vitalLabel[v.status]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Medication Reminders */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-700">Medication Reminders</h2>
          <span className="text-sm text-slate-400">{takenCount}/{medications.length} taken</span>
        </div>
        <div className="space-y-3">
          {medications.map((med) => (
            <div
              key={med.id}
              className={`rounded-2xl border-2 p-4 transition-all ${
                med.status === "taken"
                  ? "border-emerald-200 bg-emerald-50 opacity-60"
                  : med.status === "snoozed"
                  ? "border-amber-200 bg-amber-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">💊</span>
                <div className="flex-1">
                  <div className="font-bold text-slate-800 text-base">{med.name}</div>
                  <div className="text-sm text-slate-500">{med.purpose} · {med.dose}</div>
                  <div className="text-sm font-medium text-slate-600 mt-1">
                    ⏰ {med.scheduledTime}
                    {med.status === "snoozed" && (
                      <span className="ml-2 text-amber-600 font-semibold">— Snoozed (+30 min)</span>
                    )}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  {med.status === "taken" ? (
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-100 rounded-xl px-3 py-1.5 inline-block">✓ Taken</span>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => takeMedication(med.id)}
                        className="text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl px-4 py-1.5 cursor-pointer transition-colors"
                      >
                        Taken
                      </button>
                      <button
                        onClick={() => snoozeMedication(med.id)}
                        className="text-sm font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-xl px-4 py-1.5 cursor-pointer transition-colors"
                      >
                        Snooze
                      </button>
                      <button
                        onClick={() => handleMissed(med.name)}
                        className="text-xs font-medium text-slate-400 hover:text-red-500 text-center cursor-pointer transition-colors"
                      >
                        Mark missed
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Connect with Family */}
      <ConnectWithFamilySection initiator="self" />

      {/* Voice Assistant */}
      <VoiceAssistantSection />

      {/* Daily Health Log */}
      <DailyHealthLogSection />

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Call Caregiver", icon: "📞", color: "bg-blue-500 hover:bg-blue-600 text-white" },
            { label: "My Schedule", icon: "📅", color: "bg-amber-500 hover:bg-amber-600 text-white" },
            { label: "Family Chat", icon: "💬", color: "bg-violet-500 hover:bg-violet-600 text-white" },
            { label: "Health Check", icon: "❤️", color: "bg-pink-500 hover:bg-pink-600 text-white" },
          ].map((a) => (
            <button
              key={a.label}
              className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-base transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer ${a.color}`}
            >
              <span className="text-2xl">{a.icon}</span>
              {a.label}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
