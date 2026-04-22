import { useMemo, useState } from "react";
import Card from "@/components/Card";
import { useApp, type AppAlert } from "@/context/AppContext";

/* ============================================================
   COGNITIVE TRENDS — Caregiver + Doctor
   ============================================================ */

const cognitiveData = [
  { name: "Margaret Johnson", scores: [28, 27, 28, 27, 26, 27, 26], baseline: 28 },
  { name: "Harold Smith", scores: [25, 24, 25, 23, 22, 21, 20], baseline: 26 },
  { name: "Dorothy Williams", scores: [22, 22, 21, 21, 20, 19, 18], baseline: 24 },
  { name: "Robert Davis", scores: [27, 27, 28, 27, 28, 27, 28], baseline: 28 },
];

function isDeclining(scores: number[]) {
  const first3 = scores.slice(0, 3).reduce((a, b) => a + b, 0) / 3;
  const last3 = scores.slice(-3).reduce((a, b) => a + b, 0) / 3;
  return last3 < first3 - 1.5;
}

export function CognitiveTrendsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const patient = cognitiveData[selectedIdx];
  const declining = isDeclining(patient.scores);
  const max = 30;

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">🧠 Cognitive Trends</h2>
          <p className="text-xs text-slate-400 mt-0.5">Mini-Mental State Exam (MMSE) — weekly · max score 30</p>
        </div>
        <select
          value={selectedIdx}
          onChange={(e) => setSelectedIdx(Number(e.target.value))}
          className="text-sm rounded-xl border border-slate-200 px-3 py-1.5 cursor-pointer bg-white"
        >
          {cognitiveData.map((p, i) => (
            <option key={p.name} value={i}>{p.name}</option>
          ))}
        </select>
      </div>

      {declining && (
        <div className="mb-3 bg-red-50 border-l-4 border-red-500 rounded-lg px-3 py-2 flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <div>
            <div className="text-sm font-bold text-red-700">Cognitive decline detected</div>
            <div className="text-xs text-red-600">Schedule cognitive review for {patient.name}</div>
          </div>
        </div>
      )}

      <div className="flex items-end gap-2 h-32">
        {patient.scores.map((s, i) => {
          const status = s >= patient.baseline - 1 ? "bg-emerald-400" : s >= patient.baseline - 3 ? "bg-amber-400" : "bg-red-400";
          return (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="w-full flex items-end" style={{ height: "100px" }}>
                <div className={`w-full rounded-t-md ${status}`} style={{ height: `${(s / max) * 100}px` }} />
              </div>
              <div className="text-xs text-slate-400 mt-1">W{i + 1}</div>
              <div className="text-xs font-bold text-slate-600">{s}</div>
            </div>
          );
        })}
      </div>
      <div className="text-xs text-slate-400 mt-2 text-center">
        Baseline: {patient.baseline} · Current: {patient.scores[patient.scores.length - 1]} · {declining ? "Trend: declining" : "Trend: stable"}
      </div>
    </Card>
  );
}

/* ============================================================
   DIGITAL TASK MANAGEMENT — Caregiver
   ============================================================ */

type TaskStatus = "todo" | "in_progress" | "done";
interface Task {
  id: string;
  name: string;
  resident: string;
  shift: "Morning" | "Afternoon" | "Evening";
  due: Date;
  status: TaskStatus;
  completedAt?: Date;
}

function makeDueDate(hourOffset: number) {
  return new Date(Date.now() + hourOffset * 3600_000);
}

const initialTasks: Task[] = [
  { id: "t1", name: "Administer 2pm medication", resident: "Harold Smith", shift: "Afternoon", due: makeDueDate(-1), status: "todo" },
  { id: "t2", name: "Vital signs check", resident: "Dorothy Williams", shift: "Afternoon", due: makeDueDate(0.5), status: "in_progress" },
  { id: "t3", name: "Bathing assistance", resident: "Margaret Johnson", shift: "Morning", due: makeDueDate(-3), status: "done", completedAt: new Date(Date.now() - 2 * 3600_000) },
  { id: "t4", name: "Family video call", resident: "Robert Davis", shift: "Afternoon", due: makeDueDate(2), status: "todo" },
  { id: "t5", name: "Evening meal assistance", resident: "Dorothy Williams", shift: "Evening", due: makeDueDate(5), status: "todo" },
  { id: "t6", name: "Wound dressing change", resident: "Harold Smith", shift: "Morning", due: makeDueDate(-2), status: "done", completedAt: new Date(Date.now() - 1.5 * 3600_000) },
];

const statusStyles: Record<TaskStatus, { badge: string; label: string }> = {
  todo: { badge: "bg-slate-100 text-slate-700", label: "To Do" },
  in_progress: { badge: "bg-blue-100 text-blue-700", label: "In Progress" },
  done: { badge: "bg-emerald-100 text-emerald-700", label: "Done" },
};

export function TasksSection() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [shiftFilter, setShiftFilter] = useState<string>("All");

  function updateStatus(id: string, status: TaskStatus) {
    setTasks((prev) => prev.map((t) =>
      t.id === id ? { ...t, status, completedAt: status === "done" ? new Date() : undefined } : t
    ));
  }

  const filtered = tasks.filter((t) => shiftFilter === "All" || t.shift === shiftFilter);
  const counts = {
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">📋 Task Management</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {counts.todo} to do · {counts.in_progress} in progress · {counts.done} done
          </p>
        </div>
        <select
          value={shiftFilter}
          onChange={(e) => setShiftFilter(e.target.value)}
          className="text-sm rounded-xl border border-slate-200 px-3 py-1.5 cursor-pointer bg-white"
        >
          {["All", "Morning", "Afternoon", "Evening"].map((s) => (
            <option key={s} value={s}>{s} shift</option>
          ))}
        </select>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
        {filtered.map((t) => {
          const overdue = t.status !== "done" && t.due < new Date();
          return (
            <div
              key={t.id}
              className={`p-3 rounded-xl border-2 ${overdue ? "border-red-300 bg-red-50" : t.status === "done" ? "border-emerald-200 bg-emerald-50" : "border-slate-100 bg-white"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`font-semibold text-slate-800 ${t.status === "done" ? "line-through opacity-60" : ""}`}>{t.name}</span>
                    {overdue && <span className="text-xs font-bold rounded-full px-2 py-0.5 bg-red-500 text-white">OVERDUE</span>}
                    <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${statusStyles[t.status].badge}`}>{statusStyles[t.status].label}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    👤 {t.resident} · {t.shift} shift · Due {t.due.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    {t.completedAt && (
                      <span className="text-emerald-600 font-medium ml-2">
                        ✓ Completed {t.completedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  {t.status === "todo" && (
                    <button onClick={() => updateStatus(t.id, "in_progress")} className="text-xs font-semibold px-2 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 cursor-pointer">
                      Start
                    </button>
                  )}
                  {t.status !== "done" && (
                    <button onClick={() => updateStatus(t.id, "done")} className="text-xs font-semibold px-2 py-1 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 cursor-pointer">
                      Complete
                    </button>
                  )}
                  {t.status === "done" && (
                    <button onClick={() => updateStatus(t.id, "todo")} className="text-xs font-semibold px-2 py-1 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer">
                      Reopen
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <p className="text-slate-400 text-sm text-center py-4">No tasks for this shift</p>}
      </div>
    </Card>
  );
}

/* ============================================================
   MEDICATION COMPLIANCE TRACKER — Caregiver
   ============================================================ */

type DoseStatus = "taken" | "missed" | "refused" | "pending";
interface Dose {
  id: string;
  resident: string;
  drug: string;
  scheduledTime: string;
  status: DoseStatus;
}

const initialDoses: Dose[] = [
  { id: "d1", resident: "Margaret Johnson", drug: "Lisinopril 10mg", scheduledTime: "9:00 AM", status: "taken" },
  { id: "d2", resident: "Margaret Johnson", drug: "Metformin 500mg", scheduledTime: "12:00 PM", status: "taken" },
  { id: "d3", resident: "Margaret Johnson", drug: "Aspirin 81mg", scheduledTime: "3:00 PM", status: "pending" },
  { id: "d4", resident: "Harold Smith", drug: "Furosemide 40mg", scheduledTime: "8:00 AM", status: "taken" },
  { id: "d5", resident: "Harold Smith", drug: "Carvedilol 12.5mg", scheduledTime: "12:00 PM", status: "missed" },
  { id: "d6", resident: "Dorothy Williams", drug: "Amlodipine 5mg", scheduledTime: "9:00 AM", status: "taken" },
  { id: "d7", resident: "Dorothy Williams", drug: "Warfarin 5mg", scheduledTime: "6:00 PM", status: "refused" },
  { id: "d8", resident: "Robert Davis", drug: "Donepezil 10mg", scheduledTime: "9:00 AM", status: "taken" },
];

const doseStyles: Record<DoseStatus, { badge: string; label: string; icon: string }> = {
  taken: { badge: "bg-emerald-100 text-emerald-700", label: "Taken", icon: "✓" },
  missed: { badge: "bg-red-100 text-red-700", label: "Missed", icon: "✗" },
  refused: { badge: "bg-orange-100 text-orange-700", label: "Refused", icon: "⊘" },
  pending: { badge: "bg-slate-100 text-slate-600", label: "Pending", icon: "⏳" },
};

export function MedicationTrackerSection() {
  const [doses, setDoses] = useState<Dose[]>(initialDoses);
  const { addAlert } = useApp();

  function markTaken(id: string) {
    const dose = doses.find((d) => d.id === id);
    setDoses((prev) => prev.map((d) => (d.id === id ? { ...d, status: "taken" } : d)));
    if (dose) {
      addAlert({
        type: "medication",
        level: "success",
        patient: dose.resident,
        message: `${dose.drug} marked as taken by caregiver`,
      });
    }
  }

  const grouped = useMemo(() => {
    const map = new Map<string, Dose[]>();
    for (const d of doses) {
      if (!map.has(d.resident)) map.set(d.resident, []);
      map.get(d.resident)!.push(d);
    }
    return Array.from(map.entries());
  }, [doses]);

  const summary = {
    taken: doses.filter((d) => d.status === "taken").length,
    missed: doses.filter((d) => d.status === "missed").length,
    refused: doses.filter((d) => d.status === "refused").length,
    pending: doses.filter((d) => d.status === "pending").length,
  };

  function exportReport() {
    addAlert({
      type: "info",
      level: "info",
      patient: "System",
      message: "Daily medication compliance report exported successfully",
    });
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">💊 Medication Tracker</h2>
          <p className="text-xs text-slate-400 mt-0.5">Per-resident schedule with compliance status</p>
        </div>
        <button onClick={exportReport} className="text-sm font-semibold px-3 py-1.5 rounded-xl bg-violet-100 text-violet-700 hover:bg-violet-200 cursor-pointer">
          📤 Export Report
        </button>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="text-center rounded-xl p-2 bg-emerald-50 border border-emerald-200">
          <div className="text-lg font-bold text-emerald-700">{summary.taken}</div>
          <div className="text-xs text-emerald-600 font-medium">Taken</div>
        </div>
        <div className="text-center rounded-xl p-2 bg-red-50 border border-red-200">
          <div className="text-lg font-bold text-red-700">{summary.missed}</div>
          <div className="text-xs text-red-600 font-medium">Missed</div>
        </div>
        <div className="text-center rounded-xl p-2 bg-orange-50 border border-orange-200">
          <div className="text-lg font-bold text-orange-700">{summary.refused}</div>
          <div className="text-xs text-orange-600 font-medium">Refused</div>
        </div>
        <div className="text-center rounded-xl p-2 bg-slate-50 border border-slate-200">
          <div className="text-lg font-bold text-slate-700">{summary.pending}</div>
          <div className="text-xs text-slate-600 font-medium">Pending</div>
        </div>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {grouped.map(([resident, list]) => (
          <div key={resident}>
            <div className="text-sm font-semibold text-slate-600 mb-1">🧓 {resident}</div>
            <div className="space-y-1.5">
              {list.map((d) => (
                <div key={d.id} className="flex items-center gap-3 px-3 py-2 rounded-lg border border-slate-100 bg-white">
                  <span className="text-sm font-medium text-slate-500 w-16">{d.scheduledTime}</span>
                  <span className="flex-1 text-sm text-slate-700">{d.drug}</span>
                  <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${doseStyles[d.status].badge}`}>
                    {doseStyles[d.status].icon} {doseStyles[d.status].label}
                  </span>
                  {d.status !== "taken" && (
                    <button onClick={() => markTaken(d.id)} className="text-xs font-semibold px-2 py-1 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 cursor-pointer">
                      Mark Taken
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ============================================================
   INCIDENT LOGGING — Caregiver
   ============================================================ */

type IncidentSeverity = "Low" | "Medium" | "High";
interface Incident {
  id: string;
  type: string;
  severity: IncidentSeverity;
  resident: string;
  description: string;
  timestamp: Date;
}

const initialIncidents: Incident[] = [
  { id: "i1", type: "Fall", severity: "High", resident: "Dorothy Williams", description: "Patient fell in bathroom at 06:45. No fractures observed; bruise on left hip.", timestamp: new Date(Date.now() - 6 * 3600_000) },
  { id: "i2", type: "Medication Refusal", severity: "Medium", resident: "Harold Smith", description: "Patient refused evening Carvedilol citing nausea.", timestamp: new Date(Date.now() - 12 * 3600_000) },
  { id: "i3", type: "Behavioral", severity: "Low", resident: "Robert Davis", description: "Mild agitation during dinner; resolved with calming conversation.", timestamp: new Date(Date.now() - 24 * 3600_000) },
];

const incidentTypes = ["Fall", "Medication Refusal", "Behavioral", "Injury", "Equipment Issue", "Wandering", "Other"];
const residents = ["Margaret Johnson", "Harold Smith", "Dorothy Williams", "Robert Davis"];

const severityStyles: Record<IncidentSeverity, string> = {
  Low: "bg-emerald-100 text-emerald-700 border-emerald-300",
  Medium: "bg-amber-100 text-amber-700 border-amber-300",
  High: "bg-red-100 text-red-700 border-red-300",
};

export function IncidentLogSection() {
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [type, setType] = useState(incidentTypes[0]);
  const [severity, setSeverity] = useState<IncidentSeverity>("Low");
  const [resident, setResident] = useState(residents[0]);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { addAlert } = useApp();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!type || !severity || !resident || !description.trim()) {
      setError("All fields are required to log an incident.");
      return;
    }
    const incident: Incident = {
      id: `i-${Date.now()}`,
      type, severity, resident, description: description.trim(), timestamp: new Date(),
    };
    setIncidents((prev) => [incident, ...prev]);
    addAlert({
      type: severity === "High" ? "vitals" : "info",
      level: severity === "High" ? "critical" : severity === "Medium" ? "warning" : "info",
      patient: resident,
      message: `Incident logged: ${type} (${severity})`,
    });
    setDescription("");
    setError(null);
    setShowForm(false);
  }

  const filtered = incidents.filter((i) =>
    !search.trim() || i.resident.toLowerCase().includes(search.toLowerCase()) ||
    i.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">📝 Incident Log</h2>
          <p className="text-xs text-slate-400 mt-0.5">{incidents.length} incidents recorded</p>
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="text-sm font-semibold px-3 py-1.5 rounded-xl bg-red-500 text-white hover:bg-red-600 cursor-pointer"
        >
          {showForm ? "Cancel" : "+ Log Incident"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="mb-4 bg-slate-50 rounded-xl p-3 space-y-2 border border-slate-200">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Incident Type *</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full text-sm rounded-lg border border-slate-200 px-2 py-1.5 bg-white">
                {incidentTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Severity *</label>
              <select value={severity} onChange={(e) => setSeverity(e.target.value as IncidentSeverity)} className="w-full text-sm rounded-lg border border-slate-200 px-2 py-1.5 bg-white">
                {(["Low", "Medium", "High"] as IncidentSeverity[]).map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Resident *</label>
            <select value={resident} onChange={(e) => setResident(e.target.value)} className="w-full text-sm rounded-lg border border-slate-200 px-2 py-1.5 bg-white">
              {residents.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="What happened?"
              className="w-full text-sm rounded-lg border border-slate-200 px-2 py-1.5 bg-white resize-none"
            />
          </div>
          <div className="text-xs text-slate-400">Timestamp: {new Date().toLocaleString()} (auto-filled)</div>
          {error && <div className="text-xs text-red-600 font-medium bg-red-50 px-2 py-1 rounded">⚠️ {error}</div>}
          <button type="submit" className="w-full py-2 rounded-lg bg-red-500 text-white font-semibold text-sm hover:bg-red-600 cursor-pointer">
            Submit Incident
          </button>
        </form>
      )}

      <div className="mb-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search by resident or type..."
          className="w-full text-sm rounded-xl border border-slate-200 px-3 py-1.5"
        />
      </div>

      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {filtered.map((i) => (
          <div key={i.id} className={`p-3 rounded-xl border-l-4 ${severityStyles[i.severity]}`}>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-bold text-slate-800 text-sm">{i.type}</span>
              <span className={`text-xs font-bold rounded-full px-2 py-0.5 ${severityStyles[i.severity]}`}>{i.severity}</span>
              <span className="text-xs text-slate-500">· {i.resident}</span>
            </div>
            <p className="text-sm text-slate-600">{i.description}</p>
            <div className="text-xs text-slate-400 mt-1">{i.timestamp.toLocaleString()}</div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-slate-400 text-sm text-center py-4">No matching incidents</p>}
      </div>
    </Card>
  );
}

/* ============================================================
   FAMILY EMERGENCY NOTIFICATION — Family Dashboard
   ============================================================ */

export function FamilyEmergencyNotification() {
  const { alerts } = useApp();
  const emergencies = alerts.filter((a) => (a.type === "fall" || a.type === "sos") && !a.read);

  if (emergencies.length === 0) {
    return (
      <Card className="border-emerald-200 bg-emerald-50">
        <div className="flex items-center gap-3">
          <span className="text-2xl">✅</span>
          <div>
            <div className="font-bold text-emerald-800">No active emergencies</div>
            <div className="text-sm text-emerald-600">Your loved one is safe. You'll receive instant notifications here if an emergency occurs.</div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {emergencies.map((a) => <EmergencyCard key={a.id} alert={a} />)}
    </div>
  );
}

function EmergencyCard({ alert }: { alert: AppAlert }) {
  const isSOS = alert.type === "sos";
  const eventLabel = isSOS ? "SOS EMERGENCY" : "FALL DETECTED";
  const icon = isSOS ? "🆘" : "🤸";
  const facilityPhone = "+1 (555) 247-8800";

  return (
    <Card className="border-red-300 bg-red-50 animate-pulse-slow">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded-full">
              ⚡ Instant Alert
            </span>
            <span className="text-lg font-black text-red-700">{eventLabel}</span>
          </div>
          <div className="text-base font-semibold text-slate-800">{alert.patient}</div>
          <div className="text-sm text-slate-700 mt-1">{alert.message}</div>
          <div className="text-xs text-slate-500 mt-2">
            🕐 {alert.time.toLocaleString()}
          </div>
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <a href={`tel:${facilityPhone}`} className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-4 py-2 rounded-xl cursor-pointer no-underline">
              📞 Call Facility: {facilityPhone}
            </a>
            <span className="text-xs text-slate-500">Sunrise Care Home · Front Desk</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ============================================================
   REMOTE PATIENT MONITORING — Doctor
   ============================================================ */

const monitoringPatients = ["Margaret Johnson", "Harold Smith", "Dorothy Williams", "Robert Davis"];

const trendData: Record<string, { hr: number[]; spo2: number[]; temp: number[] }> = {
  "Margaret Johnson": {
    hr: [72, 73, 71, 72, 74, 72, 71, 72, 73, 74, 72, 71, 73, 72, 71, 72, 73, 72, 74, 71, 72, 73, 72, 71, 72, 73, 72, 71, 73, 72],
    spo2: [97, 97, 98, 97, 96, 97, 97, 98, 97, 97, 96, 97, 98, 97, 97, 96, 97, 98, 97, 97, 96, 97, 97, 98, 97, 97, 96, 97, 97, 97],
    temp: [36.6, 36.5, 36.7, 36.6, 36.5, 36.6, 36.7, 36.6, 36.5, 36.6, 36.7, 36.6, 36.5, 36.6, 36.7, 36.6, 36.5, 36.6, 36.7, 36.6, 36.5, 36.6, 36.7, 36.6, 36.5, 36.6, 36.7, 36.6, 36.5, 36.6],
  },
  "Harold Smith": {
    hr: [88, 90, 89, 91, 92, 90, 91, 89, 90, 92, 91, 89, 90, 91, 92, 90, 91, 89, 90, 92, 91, 90, 91, 92, 91, 90, 91, 92, 90, 91],
    spo2: [95, 95, 94, 95, 96, 95, 95, 94, 95, 95, 96, 95, 94, 95, 95, 94, 95, 96, 95, 95, 94, 95, 95, 96, 95, 95, 94, 95, 95, 95],
    temp: [37.0, 37.1, 37.2, 37.0, 37.1, 37.2, 37.1, 37.0, 37.2, 37.1, 37.0, 37.1, 37.2, 37.1, 37.0, 37.2, 37.1, 37.0, 37.1, 37.2, 37.1, 37.0, 37.2, 37.1, 37.0, 37.1, 37.2, 37.1, 37.0, 37.2],
  },
  "Dorothy Williams": {
    hr: [98, 100, 102, 99, 101, 103, 104, 102, 100, 101, 103, 104, 102, 100, 101, 103, 104, 102, 100, 101, 103, 104, 102, 100, 101, 103, 104, 102, 100, 104],
    spo2: [94, 93, 92, 93, 94, 93, 92, 93, 94, 93, 92, 93, 94, 93, 92, 93, 94, 93, 92, 93, 94, 93, 92, 93, 94, 93, 92, 93, 94, 93],
    temp: [37.8, 37.9, 38.0, 37.9, 38.0, 38.1, 38.0, 37.9, 38.0, 38.1, 38.0, 37.9, 38.0, 38.1, 38.0, 37.9, 38.0, 38.1, 38.0, 37.9, 38.0, 38.1, 38.0, 37.9, 38.0, 38.1, 38.0, 37.9, 38.0, 38.1],
  },
  "Robert Davis": {
    hr: [68, 70, 69, 68, 70, 69, 67, 68, 70, 69, 68, 70, 69, 68, 67, 68, 70, 69, 68, 70, 69, 67, 68, 70, 69, 68, 70, 69, 67, 68],
    spo2: [98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98, 98, 97, 98],
    temp: [36.4, 36.5, 36.4, 36.4, 36.5, 36.4, 36.3, 36.4, 36.5, 36.4, 36.4, 36.5, 36.4, 36.3, 36.4, 36.5, 36.4, 36.4, 36.5, 36.4, 36.3, 36.4, 36.5, 36.4, 36.4, 36.5, 36.4, 36.3, 36.4, 36.5],
  },
};

function MiniChart({ data, color, unit }: { data: number[]; color: string; unit: string }) {
  const max = Math.max(...data) * 1.05;
  const min = Math.min(...data) * 0.95;
  const range = max - min || 1;
  return (
    <div className="flex items-end gap-0.5 h-20">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex items-end" style={{ height: "70px" }}>
          <div className={`w-full rounded-sm ${color}`} style={{ height: `${((v - min) / range) * 65 + 5}px` }} title={`${v}${unit}`} />
        </div>
      ))}
    </div>
  );
}

export function RemotePatientMonitoringSection() {
  const [resident, setResident] = useState(monitoringPatients[0]);
  const [range, setRange] = useState<7 | 30>(7);

  const fullData = trendData[resident];
  const hr = fullData.hr.slice(-range);
  const spo2 = fullData.spo2.slice(-range);
  const temp = fullData.temp.slice(-range);

  const avgHr = (hr.reduce((a, b) => a + b, 0) / hr.length).toFixed(0);
  const avgSpo2 = (spo2.reduce((a, b) => a + b, 0) / spo2.length).toFixed(0);
  const avgTemp = (temp.reduce((a, b) => a + b, 0) / temp.length).toFixed(1);

  return (
    <Card>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">📡 Remote Patient Monitoring</h2>
          <p className="text-xs text-slate-400 mt-0.5">Continuous vital sign trends</p>
        </div>
        <div className="flex gap-2">
          <select
            value={resident}
            onChange={(e) => setResident(e.target.value)}
            className="text-sm rounded-xl border border-slate-200 px-3 py-1.5 cursor-pointer bg-white"
          >
            {monitoringPatients.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <div className="flex rounded-xl border border-slate-200 overflow-hidden">
            <button
              onClick={() => setRange(7)}
              className={`text-sm font-semibold px-3 py-1.5 cursor-pointer ${range === 7 ? "bg-violet-500 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              7 days
            </button>
            <button
              onClick={() => setRange(30)}
              className={`text-sm font-semibold px-3 py-1.5 cursor-pointer ${range === 30 ? "bg-violet-500 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              30 days
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-red-800">❤️ Heart Rate</span>
            <span className="text-xs text-red-600">avg {avgHr} bpm</span>
          </div>
          <MiniChart data={hr} color="bg-red-400" unit=" bpm" />
        </div>
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-blue-800">💧 SpO2</span>
            <span className="text-xs text-blue-600">avg {avgSpo2}%</span>
          </div>
          <MiniChart data={spo2} color="bg-blue-400" unit="%" />
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-amber-800">🌡️ Temperature</span>
            <span className="text-xs text-amber-600">avg {avgTemp}°C</span>
          </div>
          <MiniChart data={temp} color="bg-amber-400" unit="°C" />
        </div>
      </div>
    </Card>
  );
}

/* ============================================================
   AI INSIGHTS — Doctor
   ============================================================ */

interface AIInsight {
  id: string;
  resident: string;
  severity: "warning" | "critical" | "info";
  summary: string;
}

const aiInsights: AIInsight[] = [
  {
    id: "ai1",
    resident: "Dorothy Williams",
    severity: "critical",
    summary: "Heart rate variability is increasing and activity levels are decreasing. Possible early deterioration detected. Recommend immediate clinical assessment.",
  },
  {
    id: "ai2",
    resident: "Harold Smith",
    severity: "warning",
    summary: "Blood pressure trending upward over the past 5 days (avg 142/88). Sleep quality also reduced by 18%. Consider medication adjustment.",
  },
  {
    id: "ai3",
    resident: "Margaret Johnson",
    severity: "info",
    summary: "All vitals stable within normal range. Activity levels consistent with weekly average. No action required.",
  },
  {
    id: "ai4",
    resident: "Robert Davis",
    severity: "warning",
    summary: "Mild cognitive fluctuations observed in evening hours. Pattern consistent with sundowning syndrome. Recommend evening structured activity.",
  },
];

interface ActionLogEntry {
  id: string;
  insight: string;
  resident: string;
  action: "Acknowledged" | "Action Taken";
  timestamp: Date;
}

const insightStyles: Record<AIInsight["severity"], { card: string; badge: string; icon: string }> = {
  critical: { card: "border-red-300 bg-red-50", badge: "bg-red-100 text-red-700", icon: "🚨" },
  warning: { card: "border-amber-300 bg-amber-50", badge: "bg-amber-100 text-amber-700", icon: "⚠️" },
  info: { card: "border-blue-200 bg-blue-50", badge: "bg-blue-100 text-blue-700", icon: "💡" },
};

export function AIInsightsSection() {
  const [log, setLog] = useState<ActionLogEntry[]>([]);
  const [handled, setHandled] = useState<Record<string, "Acknowledged" | "Action Taken">>({});

  function handle(insight: AIInsight, action: "Acknowledged" | "Action Taken") {
    setHandled((prev) => ({ ...prev, [insight.id]: action }));
    setLog((prev) => [{
      id: `log-${Date.now()}`,
      insight: insight.summary.slice(0, 60) + "...",
      resident: insight.resident,
      action,
      timestamp: new Date(),
    }, ...prev]);
  }

  return (
    <Card>
      <h2 className="text-xl font-semibold text-slate-700 mb-1">🤖 AI Health Insights</h2>
      <p className="text-xs text-slate-400 mb-4">Plain-language analysis of resident health trends</p>

      <div className="space-y-3 mb-4">
        {aiInsights.map((i) => {
          const s = insightStyles[i.severity];
          const status = handled[i.id];
          return (
            <div key={i.id} className={`p-4 rounded-2xl border-2 ${s.card}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl">{s.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-bold text-slate-800">{i.resident}</span>
                    <span className={`text-xs font-bold rounded-full px-2 py-0.5 uppercase ${s.badge}`}>{i.severity}</span>
                    {status && (
                      <span className="text-xs font-bold rounded-full px-2 py-0.5 bg-emerald-100 text-emerald-700">
                        ✓ {status}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-700">{i.summary}</p>
                  {!status && (
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => handle(i, "Acknowledged")}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                      >
                        Acknowledge
                      </button>
                      <button
                        onClick={() => handle(i, "Action Taken")}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-violet-500 text-white hover:bg-violet-600 cursor-pointer"
                      >
                        Take Action
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-100 pt-3">
        <h3 className="text-sm font-semibold text-slate-600 mb-2">📜 Action Log</h3>
        {log.length === 0 ? (
          <p className="text-xs text-slate-400 italic">No actions logged yet</p>
        ) : (
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {log.map((l) => (
              <div key={l.id} className="text-xs text-slate-600 bg-slate-50 rounded-lg px-2 py-1.5">
                <span className="font-bold text-slate-700">{l.action}</span>
                <span className="text-slate-500"> · {l.resident} · </span>
                <span className="text-slate-400">{l.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

/* ============================================================
   VOICE / VIDEO COMMUNICATION — Resident & Caregiver
   ============================================================ */

interface FamilyContact {
  name: string;
  relation: string;
  emoji: string;
  phone: string;
}

const familyContacts: FamilyContact[] = [
  { name: "Emily Johnson", relation: "Daughter", emoji: "👩", phone: "+1 (555) 312-9001" },
  { name: "Michael Johnson", relation: "Son", emoji: "👨", phone: "+1 (555) 312-9002" },
  { name: "Sophie Johnson", relation: "Granddaughter", emoji: "👧", phone: "+1 (555) 312-9003" },
];

export function ConnectWithFamilySection({ initiator = "self" }: { initiator?: "self" | "caregiver" }) {
  const [callType, setCallType] = useState<"voice" | "video" | null>(null);
  const [contact, setContact] = useState<FamilyContact | null>(null);
  const [duration, setDuration] = useState(0);

  function startCall(c: FamilyContact, type: "voice" | "video") {
    setContact(c);
    setCallType(type);
    setDuration(0);
    const interval = setInterval(() => setDuration((d) => d + 1), 1000);
    (window as { _callInterval?: ReturnType<typeof setInterval> })._callInterval = interval;
  }

  function endCall() {
    const win = window as { _callInterval?: ReturnType<typeof setInterval> };
    if (win._callInterval) clearInterval(win._callInterval);
    setCallType(null);
    setContact(null);
  }

  return (
    <>
      <Card>
        <h2 className="text-xl font-semibold text-slate-700 mb-1">📞 Connect with Family</h2>
        <p className="text-xs text-slate-400 mb-4">
          {initiator === "caregiver" ? "Initiate a call on behalf of the resident" : "Tap to call your family"}
        </p>
        <div className="space-y-3">
          {familyContacts.map((c) => (
            <div key={c.name} className="flex items-center gap-4 p-4 rounded-2xl border-2 border-slate-100 bg-white">
              <div className="w-14 h-14 rounded-full bg-violet-100 flex items-center justify-center text-3xl flex-shrink-0">
                {c.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-slate-800 text-base">{c.name}</div>
                <div className="text-sm text-slate-500">{c.relation}</div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => startCall(c, "voice")}
                  className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-3 rounded-2xl cursor-pointer transition-colors text-base"
                >
                  <span className="text-xl">📞</span>
                  Voice
                </button>
                <button
                  onClick={() => startCall(c, "video")}
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-3 rounded-2xl cursor-pointer transition-colors text-base"
                >
                  <span className="text-xl">📹</span>
                  Video
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {callType && contact && (
        <div className="fixed inset-0 z-50 bg-slate-900/95 flex flex-col items-center justify-center p-6">
          <div className="text-center mb-8">
            <div className="text-sm text-slate-400 mb-2">{callType === "video" ? "📹 Video Call" : "📞 Voice Call"}</div>
            <div className="w-32 h-32 rounded-full bg-violet-500 flex items-center justify-center text-7xl mx-auto mb-4 animate-pulse">
              {contact.emoji}
            </div>
            <div className="text-3xl font-bold text-white">{contact.name}</div>
            <div className="text-lg text-slate-300 mt-1">{contact.relation}</div>
            <div className="text-base text-emerald-400 mt-3 font-mono">
              {duration === 0 ? "Calling..." : `${String(Math.floor(duration / 60)).padStart(2, "0")}:${String(duration % 60).padStart(2, "0")}`}
            </div>
            {initiator === "caregiver" && (
              <div className="text-xs text-amber-300 mt-2">Initiated by caregiver on behalf of resident</div>
            )}
          </div>

          {callType === "video" && (
            <div className="w-72 h-44 rounded-2xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center mb-8">
              <span className="text-slate-500 text-sm">📷 Video preview</span>
            </div>
          )}

          <button
            onClick={endCall}
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full cursor-pointer text-lg shadow-lg flex items-center gap-2"
          >
            <span className="text-2xl">📵</span>
            End Call
          </button>
        </div>
      )}
    </>
  );
}

/* ============================================================
   VOICE ASSISTANT — Resident
   ============================================================ */

const assistantResponses: { match: RegExp; response: string }[] = [
  { match: /schedule|today|plan/i, response: "Here's your schedule today: 9:00 AM Lisinopril taken ✓ · 12:00 PM Metformin with lunch ✓ · 2:00 PM Physical therapy session · 3:00 PM Aspirin reminder · 4:30 PM Family video call with Emily · 6:00 PM Dinner · 8:00 PM Atorvastatin." },
  { match: /medication|medicine|pill|next/i, response: "Your next medication is Aspirin 81mg at 3:00 PM, just 45 minutes away. After that, Atorvastatin 20mg at 8:00 PM." },
  { match: /weather/i, response: "It's a sunny 72°F today, perfect for a short walk in the garden." },
  { match: /family|call|emily|son|daughter/i, response: "Your daughter Emily called this morning. Would you like me to connect you with her now?" },
  { match: /water|drink|hydrate/i, response: "You've had 4 glasses of water today. Try to drink at least 2 more before evening." },
];

export function VoiceAssistantSection() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState<"idle" | "listening" | "responding" | "answered">("idle");
  const [response, setResponse] = useState<string>("");

  function ask(q: string) {
    if (!q.trim()) return;
    setQuery(q);
    setState("listening");
    setResponse("");
    setTimeout(() => {
      setState("responding");
      setTimeout(() => {
        const found = assistantResponses.find((r) => r.match.test(q));
        setResponse(found?.response ?? "I'm not sure about that, but your caregiver will be happy to help.");
        setState("answered");
      }, 700);
    }, 900);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    ask(query);
  }

  return (
    <Card>
      <h2 className="text-xl font-semibold text-slate-700 mb-1">🎙️ Voice Assistant</h2>
      <p className="text-xs text-slate-400 mb-4">Ask anything about your day, medications, or family</p>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try: What is my schedule today?"
          className="flex-1 px-4 py-3 text-base rounded-2xl border-2 border-slate-200 outline-none focus:border-violet-400"
          disabled={state === "listening" || state === "responding"}
        />
        <button
          type="button"
          onClick={() => ask(query || "What is my schedule today?")}
          className="bg-violet-500 hover:bg-violet-600 text-white font-bold px-5 rounded-2xl cursor-pointer text-2xl"
          aria-label="Speak"
        >
          🎤
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mb-4">
        {[
          "What is my schedule today?",
          "When is my next medication?",
          "How's the weather?",
        ].map((q) => (
          <button
            key={q}
            onClick={() => ask(q)}
            className="text-xs font-medium px-3 py-1.5 rounded-full bg-violet-50 text-violet-700 hover:bg-violet-100 cursor-pointer border border-violet-200"
          >
            {q}
          </button>
        ))}
      </div>

      {state !== "idle" && (
        <div className="rounded-2xl border-2 border-violet-200 bg-violet-50 p-4 min-h-[80px]">
          {state === "listening" && (
            <div className="flex items-center gap-3 text-violet-700">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="font-semibold">Listening...</span>
            </div>
          )}
          {state === "responding" && (
            <div className="flex items-center gap-2 text-violet-700">
              <span className="animate-spin">⏳</span>
              <span className="font-semibold">Responding...</span>
            </div>
          )}
          {state === "answered" && (
            <div>
              <div className="text-xs font-bold text-violet-600 uppercase tracking-wide mb-1">You asked</div>
              <div className="text-sm text-slate-700 mb-3 italic">"{query}"</div>
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-1">Assistant</div>
              <div className="text-base text-slate-800 leading-relaxed">{response}</div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

/* ============================================================
   WEEKLY HEALTH SUMMARY — Family
   ============================================================ */

export function WeeklyHealthSummarySection() {
  const { addAlert } = useApp();
  const [sent, setSent] = useState(false);

  function sendEmail() {
    setSent(true);
    addAlert({
      type: "info",
      level: "info",
      patient: "Margaret Johnson",
      message: "Weekly health report emailed to family members",
    });
    setTimeout(() => setSent(false), 3000);
  }

  const data = {
    avgHr: 72,
    avgBp: "118/76",
    avgSpo2: 97,
    steps: 16241,
    activeDays: 6,
    medCompliance: 96,
    medsTaken: 27,
    medsTotal: 28,
    incidents: 1,
    sleepAvg: "7h 12m",
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">📊 Weekly Health Summary</h2>
          <p className="text-xs text-slate-400 mt-0.5">Margaret Johnson · Apr 15 – Apr 21</p>
        </div>
        <button
          onClick={sendEmail}
          className="text-sm font-semibold px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
        >
          {sent ? "✓ Sent!" : "📧 Send via Email"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          { label: "Avg Heart Rate", value: `${data.avgHr}`, unit: "bpm", color: "bg-red-50 text-red-700" },
          { label: "Avg BP", value: data.avgBp, unit: "mmHg", color: "bg-blue-50 text-blue-700" },
          { label: "Avg SpO2", value: `${data.avgSpo2}`, unit: "%", color: "bg-cyan-50 text-cyan-700" },
          { label: "Avg Sleep", value: data.sleepAvg, unit: "", color: "bg-violet-50 text-violet-700" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-3 text-center ${s.color}`}>
            <div className="text-2xl font-black">{s.value}<span className="text-xs font-medium ml-1">{s.unit}</span></div>
            <div className="text-xs font-medium mt-1 opacity-80">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-slate-700 flex items-center gap-2">🚶 Activity</span>
            <span className="text-xs font-bold text-emerald-700">EXCELLENT</span>
          </div>
          <div className="text-sm text-slate-600">
            {data.steps.toLocaleString()} steps total · {data.activeDays} active days · Avg {Math.round(data.steps / 7).toLocaleString()} steps/day
          </div>
        </div>

        <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-slate-700 flex items-center gap-2">💊 Medication Compliance</span>
            <span className="text-xs font-bold text-emerald-700">{data.medCompliance}%</span>
          </div>
          <div className="text-sm text-slate-600">
            {data.medsTaken} of {data.medsTotal} doses taken on time · 1 dose missed (Wed evening)
          </div>
        </div>

        <div className="p-3 rounded-xl border border-amber-200 bg-amber-50">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-slate-700 flex items-center gap-2">📝 Incidents</span>
            <span className="text-xs font-bold text-amber-700">{data.incidents} LOGGED</span>
          </div>
          <div className="text-sm text-slate-600">
            1 minor balance event on Tuesday — no injury, monitored by caregiver
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ============================================================
   PATIENT NOTES — Caregiver & Doctor
   ============================================================ */

const noteResidents = ["Margaret Johnson", "Harold Smith", "Dorothy Williams", "Robert Davis"];

export function PatientNotesSection({ author, readOnly = false }: { author: string; readOnly?: boolean }) {
  const { notes, addNote } = useApp();
  const [text, setText] = useState("");
  const [resident, setResident] = useState(noteResidents[0]);
  const [filter, setFilter] = useState("All");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    addNote({ resident, author, text: text.trim() });
    setText("");
  }

  const filtered = filter === "All" ? notes : notes.filter((n) => n.resident === filter);

  return (
    <Card>
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">🗒️ Patient Notes</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {readOnly ? "Notes shared by caregiving team" : "Quick clinical observations"}
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="text-sm rounded-xl border border-slate-200 px-3 py-1.5 bg-white cursor-pointer"
        >
          <option value="All">All residents</option>
          {noteResidents.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      {!readOnly && (
        <form onSubmit={submit} className="bg-slate-50 rounded-xl p-3 mb-3 space-y-2 border border-slate-200">
          <select
            value={resident}
            onChange={(e) => setResident(e.target.value)}
            className="w-full text-sm rounded-lg border border-slate-200 px-2 py-1.5 bg-white"
          >
            {noteResidents.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            placeholder="Write a quick note about this resident..."
            className="w-full text-sm rounded-lg border border-slate-200 px-2 py-1.5 bg-white resize-none"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="w-full py-2 rounded-lg bg-blue-500 disabled:bg-slate-300 text-white font-semibold text-sm hover:bg-blue-600 cursor-pointer disabled:cursor-not-allowed"
          >
            Save Note
          </button>
        </form>
      )}

      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-4">No notes yet</p>
        ) : (
          filtered.map((n) => (
            <div key={n.id} className="p-3 rounded-xl border border-slate-100 bg-white">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs font-bold rounded-full px-2 py-0.5 bg-blue-100 text-blue-700">{n.resident}</span>
                <span className="text-xs text-slate-500">by <span className="font-semibold">{n.author}</span></span>
                <span className="text-xs text-slate-400 ml-auto">{n.timestamp.toLocaleString([], { dateStyle: "short", timeStyle: "short" })}</span>
              </div>
              <p className="text-sm text-slate-700">{n.text}</p>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}

/* ============================================================
   DAILY HEALTH LOG — All Roles
   ============================================================ */

interface LogEntry {
  time: string;
  icon: string;
  title: string;
  detail: string;
  color: string;
}

const dailyLog: LogEntry[] = [
  { time: "06:30", icon: "🌅", title: "Wake up", detail: "Heart rate: 64 bpm · Slept 7h 12m (good quality)", color: "border-blue-200 bg-blue-50" },
  { time: "07:15", icon: "🚶", title: "Morning walk", detail: "428 steps · 12 min · garden loop", color: "border-emerald-200 bg-emerald-50" },
  { time: "08:00", icon: "🍳", title: "Breakfast", detail: "Full portion eaten · 250ml water", color: "border-amber-200 bg-amber-50" },
  { time: "09:00", icon: "💊", title: "Morning medication", detail: "Lisinopril 10mg ✓ taken on time", color: "border-emerald-200 bg-emerald-50" },
  { time: "10:30", icon: "❤️", title: "Vitals check", detail: "HR 72 · BP 118/76 · SpO2 97% — all normal", color: "border-emerald-200 bg-emerald-50" },
  { time: "12:00", icon: "🍽️", title: "Lunch + Metformin", detail: "Full portion · Metformin ✓ taken", color: "border-emerald-200 bg-emerald-50" },
  { time: "13:30", icon: "😴", title: "Afternoon nap", detail: "45 min · resting HR 62 bpm", color: "border-violet-200 bg-violet-50" },
  { time: "14:30", icon: "🚶", title: "Activity", detail: "1,913 steps · physiotherapy exercises", color: "border-emerald-200 bg-emerald-50" },
];

export function DailyHealthLogSection() {
  const { addAlert } = useApp();
  const total = {
    steps: 2341,
    avgHr: 72,
    sleep: "7h 12m",
    medsTaken: 2,
  };

  function exportPDF() {
    addAlert({
      type: "info",
      level: "info",
      patient: "Margaret Johnson",
      message: "Daily health log exported as PDF",
    });
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">📅 Daily Health Log</h2>
          <p className="text-xs text-slate-400 mt-0.5">Today · {new Date().toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}</p>
        </div>
        <button
          onClick={exportPDF}
          className="text-sm font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          📄 Export as PDF
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="rounded-xl p-2 text-center bg-emerald-50 border border-emerald-200">
          <div className="text-lg font-bold text-emerald-700">{total.steps.toLocaleString()}</div>
          <div className="text-xs text-emerald-600">Steps</div>
        </div>
        <div className="rounded-xl p-2 text-center bg-red-50 border border-red-200">
          <div className="text-lg font-bold text-red-700">{total.avgHr} bpm</div>
          <div className="text-xs text-red-600">Avg HR</div>
        </div>
        <div className="rounded-xl p-2 text-center bg-violet-50 border border-violet-200">
          <div className="text-lg font-bold text-violet-700">{total.sleep}</div>
          <div className="text-xs text-violet-600">Sleep</div>
        </div>
        <div className="rounded-xl p-2 text-center bg-blue-50 border border-blue-200">
          <div className="text-lg font-bold text-blue-700">{total.medsTaken}/4</div>
          <div className="text-xs text-blue-600">Meds</div>
        </div>
      </div>

      <div className="relative pl-6">
        <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-slate-200" />
        <div className="space-y-2">
          {dailyLog.map((e, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[18px] top-3 w-3 h-3 rounded-full bg-white border-2 border-slate-300" />
              <div className={`p-3 rounded-xl border-l-4 ${e.color}`}>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-base">{e.icon}</span>
                  <span className="text-xs font-bold text-slate-500">{e.time}</span>
                  <span className="font-semibold text-slate-800 text-sm">{e.title}</span>
                </div>
                <div className="text-xs text-slate-600 ml-7">{e.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
