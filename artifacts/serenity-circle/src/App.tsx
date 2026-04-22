import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import LoginScreen from "@/pages/LoginScreen";
import SignInScreen from "@/pages/SignInScreen";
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
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const { currentFallAlert, dismissFallAlert, emergencyActive, dismissSOS } = useApp();

  function handleLogout() {
    setUser(null);
    setSelectedRole(null);
  }

  let screen;
  if (user) {
    screen = <Dashboard user={user} onLogout={handleLogout} />;
  } else if (selectedRole) {
    screen = (
      <SignInScreen
        role={selectedRole}
        onSignIn={(u) => setUser(u)}
        onBack={() => setSelectedRole(null)}
      />
    );
  } else {
    screen = <LoginScreen onRoleSelect={(role) => setSelectedRole(role)} />;
  }

  return (
    <>
      {screen}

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
