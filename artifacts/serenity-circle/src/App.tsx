import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import LoginScreen from "@/pages/LoginScreen";
import Dashboard from "@/pages/Dashboard";
import FallDetectionModal from "@/components/FallDetectionModal";
import SOSModal from "@/components/SOSModal";

const queryClient = new QueryClient();

export type Role = "elderly" | "caregiver" | "doctor" | "family";

export interface User {
  name: string;
  role: Role;
}

function AppInner() {
  const [user, setUser] = useState<User | null>(null);
  const { currentFallAlert, dismissFallAlert, emergencyActive, dismissSOS } = useApp();

  return (
    <>
      {user ? (
        <Dashboard user={user} onLogout={() => setUser(null)} />
      ) : (
        <LoginScreen onLogin={(u) => setUser(u)} />
      )}

      {/* Global Fall Detection Overlay */}
      {currentFallAlert && (
        <FallDetectionModal alert={currentFallAlert} onDismiss={dismissFallAlert} />
      )}

      {/* Global SOS Overlay */}
      {emergencyActive && user && (
        <SOSModal patient={user.name} onDismiss={dismissSOS} />
      )}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <AppInner />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
