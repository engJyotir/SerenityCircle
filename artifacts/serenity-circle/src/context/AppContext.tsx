import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type AlertType = "fall" | "sos" | "medication" | "ai_risk" | "vitals" | "info" | "success";
export type AlertLevel = "critical" | "warning" | "info" | "success";

export interface AppAlert {
  id: string;
  type: AlertType;
  level: AlertLevel;
  patient: string;
  message: string;
  time: Date;
  read: boolean;
}

export interface Medication {
  id: string;
  name: string;
  dose: string;
  purpose: string;
  scheduledTime: string;
  status: "pending" | "taken" | "snoozed" | "missed";
  snoozeUntil?: Date;
}

export interface FallAlert {
  patient: string;
  location: string;
  timestamp: Date;
}

export interface PatientNote {
  id: string;
  resident: string;
  author: string;
  text: string;
  timestamp: Date;
}

const defaultMedications: Medication[] = [
  { id: "med1", name: "Lisinopril 10mg", dose: "1 tablet", purpose: "Blood pressure", scheduledTime: "9:00 AM", status: "taken" },
  { id: "med2", name: "Metformin 500mg", dose: "1 tablet", purpose: "Blood sugar", scheduledTime: "12:00 PM", status: "taken" },
  { id: "med3", name: "Aspirin 81mg", dose: "1 tablet", purpose: "Heart health", scheduledTime: "3:00 PM", status: "pending" },
  { id: "med4", name: "Atorvastatin 20mg", dose: "1 tablet", purpose: "Cholesterol", scheduledTime: "8:00 PM", status: "pending" },
];

const defaultAlerts: AppAlert[] = [
  {
    id: "a0",
    type: "vitals",
    level: "warning",
    patient: "Harold Smith",
    message: "Blood pressure elevated: 142/88 mmHg — monitoring closely",
    time: new Date(Date.now() - 45 * 60_000),
    read: false,
  },
  {
    id: "a00",
    type: "info",
    level: "info",
    patient: "Margaret Johnson",
    message: "Morning medication taken successfully",
    time: new Date(Date.now() - 3 * 3600_000),
    read: true,
  },
  {
    id: "a000",
    type: "info",
    level: "success",
    patient: "Robert Davis",
    message: "Morning check-in completed successfully",
    time: new Date(Date.now() - 5 * 3600_000),
    read: true,
  },
];

interface AppContextType {
  alerts: AppAlert[];
  unreadCount: number;
  addAlert: (a: Omit<AppAlert, "id" | "time" | "read">) => void;
  markAlertRead: (id: string) => void;
  markAllRead: () => void;
  medications: Medication[];
  takeMedication: (id: string) => void;
  snoozeMedication: (id: string) => void;
  currentFallAlert: FallAlert | null;
  triggerFallDetection: (patient: string, location: string) => void;
  dismissFallAlert: () => void;
  emergencyActive: boolean;
  triggerSOS: (patient: string) => void;
  dismissSOS: () => void;
  notes: PatientNote[];
  addNote: (n: Omit<PatientNote, "id" | "timestamp">) => void;
}

const AppContext = createContext<AppContextType | null>(null);

let idCounter = 1;
function genId() {
  return `alert-${Date.now()}-${idCounter++}`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<AppAlert[]>(defaultAlerts);
  const [medications, setMedications] = useState<Medication[]>(defaultMedications);
  const [currentFallAlert, setCurrentFallAlert] = useState<FallAlert | null>(null);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [notes, setNotes] = useState<PatientNote[]>([
    { id: "n1", resident: "Harold Smith", author: "Sarah Thompson", text: "Patient reported mild dizziness this morning. Encouraged hydration; will monitor through the day.", timestamp: new Date(Date.now() - 4 * 3600_000) },
    { id: "n2", resident: "Dorothy Williams", author: "Sarah Thompson", text: "Mood improved after family video call. Ate full lunch portion.", timestamp: new Date(Date.now() - 8 * 3600_000) },
  ]);

  const addNote = useCallback((n: Omit<PatientNote, "id" | "timestamp">) => {
    setNotes((prev) => [{ ...n, id: `note-${Date.now()}`, timestamp: new Date() }, ...prev]);
  }, []);

  const unreadCount = alerts.filter((a) => !a.read).length;

  const addAlert = useCallback((a: Omit<AppAlert, "id" | "time" | "read">) => {
    setAlerts((prev) => [{ ...a, id: genId(), time: new Date(), read: false }, ...prev]);
  }, []);

  const markAlertRead = useCallback((id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  }, []);

  const markAllRead = useCallback(() => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  }, []);

  const takeMedication = useCallback((id: string) => {
    setMedications((prev) => prev.map((m) => (m.id === id ? { ...m, status: "taken" } : m)));
    addAlert({
      type: "medication",
      level: "success",
      patient: "Margaret Johnson",
      message: `Medication taken on time`,
    });
  }, [addAlert]);

  const snoozeMedication = useCallback((id: string) => {
    const until = new Date(Date.now() + 30 * 60_000);
    setMedications((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "snoozed", snoozeUntil: until } : m))
    );
  }, []);

  const triggerFallDetection = useCallback((patient: string, location: string) => {
    const fa: FallAlert = { patient, location, timestamp: new Date() };
    setCurrentFallAlert(fa);
    addAlert({
      type: "fall",
      level: "critical",
      patient,
      message: `Fall detected in ${location}! Caregiver notified immediately.`,
    });
  }, [addAlert]);

  const dismissFallAlert = useCallback(() => {
    setCurrentFallAlert(null);
  }, []);

  const triggerSOS = useCallback((patient: string) => {
    setEmergencyActive(true);
    addAlert({
      type: "sos",
      level: "critical",
      patient,
      message: "SOS Emergency activated! Location shared with caregiver and emergency services.",
    });
  }, [addAlert]);

  const dismissSOS = useCallback(() => {
    setEmergencyActive(false);
  }, []);

  return (
    <AppContext.Provider value={{
      alerts, unreadCount, addAlert, markAlertRead, markAllRead,
      medications, takeMedication, snoozeMedication,
      currentFallAlert, triggerFallDetection, dismissFallAlert,
      emergencyActive, triggerSOS, dismissSOS,
      notes, addNote,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
