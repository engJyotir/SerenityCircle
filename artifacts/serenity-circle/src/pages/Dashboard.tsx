import { useState } from "react";
import type { User } from "@/App";
import Sidebar from "@/components/Sidebar";
import ElderlyDashboard from "@/components/dashboards/ElderlyDashboard";
import CaregiverDashboard from "@/components/dashboards/CaregiverDashboard";
import DoctorDashboard from "@/components/dashboards/DoctorDashboard";
import FamilyDashboard from "@/components/dashboards/FamilyDashboard";
import AlertsPage from "@/components/pages/AlertsPage";
import HealthDataPage from "@/components/pages/HealthDataPage";
import SettingsPage from "@/components/pages/SettingsPage";

export type NavSection = "dashboard" | "alerts" | "health" | "settings";

interface Props {
  user: User;
  onLogout: () => void;
}

function DashboardContent({ user, section }: { user: User; section: NavSection }) {
  if (section === "alerts") return <AlertsPage user={user} />;
  if (section === "health") return <HealthDataPage user={user} />;
  if (section === "settings") return <SettingsPage user={user} />;

  switch (user.role) {
    case "elderly":
      return <ElderlyDashboard user={user} />;
    case "caregiver":
      return <CaregiverDashboard user={user} />;
    case "doctor":
      return <DoctorDashboard user={user} />;
    case "family":
      return <FamilyDashboard user={user} />;
  }
}

export default function Dashboard({ user, onLogout }: Props) {
  const [section, setSection] = useState<NavSection>("dashboard");

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar user={user} section={section} onNavigate={setSection} onLogout={onLogout} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-6xl mx-auto">
          <DashboardContent user={user} section={section} />
        </div>
      </main>
    </div>
  );
}
