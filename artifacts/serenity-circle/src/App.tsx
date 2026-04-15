import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import LoginScreen from "@/pages/LoginScreen";
import Dashboard from "@/pages/Dashboard";

const queryClient = new QueryClient();

export type Role = "elderly" | "caregiver" | "doctor" | "family";

export interface User {
  name: string;
  role: Role;
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  return (
    <QueryClientProvider client={queryClient}>
      {user ? (
        <Dashboard user={user} onLogout={() => setUser(null)} />
      ) : (
        <LoginScreen onLogin={(u) => setUser(u)} />
      )}
    </QueryClientProvider>
  );
}

export default App;
