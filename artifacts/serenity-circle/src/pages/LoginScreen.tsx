import { useState } from "react";
import type { Role, User } from "@/App";

interface Props {
  onLogin: (user: User) => void;
}

const roles: { id: Role; label: string; icon: string; description: string; color: string }[] = [
  {
    id: "elderly",
    label: "Elderly User",
    icon: "🧓",
    description: "Access your health info & daily care",
    color: "bg-emerald-50 border-emerald-200 hover:bg-emerald-100",
  },
  {
    id: "caregiver",
    label: "Caregiver",
    icon: "🩺",
    description: "Monitor patients & manage care plans",
    color: "bg-blue-50 border-blue-200 hover:bg-blue-100",
  },
  {
    id: "doctor",
    label: "Doctor",
    icon: "👨‍⚕️",
    description: "Review patient records & health data",
    color: "bg-violet-50 border-violet-200 hover:bg-violet-100",
  },
  {
    id: "family",
    label: "Family Member",
    icon: "👨‍👩‍👧",
    description: "Stay updated on your loved one's care",
    color: "bg-amber-50 border-amber-200 hover:bg-amber-100",
  },
];

const defaultNames: Record<Role, string> = {
  elderly: "Margaret Johnson",
  caregiver: "Sarah Thompson",
  doctor: "Dr. Robert Chen",
  family: "Emily Johnson",
};

export default function LoginScreen({ onLogin }: Props) {
  const [selected, setSelected] = useState<Role | null>(null);

  function handleLogin() {
    if (!selected) return;
    onLogin({ name: defaultNames[selected], role: selected });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Logo & Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 border-4 border-emerald-300 mb-4 shadow-md">
            <span className="text-4xl">🌿</span>
          </div>
          <h1 className="text-4xl font-bold text-emerald-800 tracking-tight">Serenity Circle</h1>
          <p className="mt-2 text-lg text-slate-500">Compassionate care, connected together</p>
        </div>

        {/* Role Selection */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          <h2 className="text-2xl font-semibold text-slate-700 mb-2 text-center">Who are you?</h2>
          <p className="text-slate-400 text-center mb-6 text-base">Select your role to continue</p>

          <div className="grid grid-cols-1 gap-3">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelected(r.id)}
                className={`
                  flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-150 cursor-pointer
                  ${r.color}
                  ${selected === r.id ? "ring-2 ring-offset-2 ring-emerald-500 scale-[1.02] shadow-md" : "shadow-xs"}
                `}
              >
                <span className="text-4xl">{r.icon}</span>
                <div>
                  <div className="text-lg font-semibold text-slate-800">{r.label}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{r.description}</div>
                </div>
                <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selected === r.id ? "bg-emerald-500 border-emerald-500" : "border-slate-300"}`}>
                  {selected === r.id && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleLogin}
            disabled={!selected}
            className={`
              w-full mt-6 py-4 rounded-2xl text-lg font-semibold transition-all duration-150
              ${selected
                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg cursor-pointer"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"}
            `}
          >
            Enter Dashboard
          </button>
        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Serenity Circle — Caring for those who matter most
        </p>
      </div>
    </div>
  );
}
