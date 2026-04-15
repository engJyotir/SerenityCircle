import { useEffect, useState } from "react";

interface Props {
  patient: string;
  onDismiss: () => void;
}

export default function SOSModal({ patient, onDismiss }: Props) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200" />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Pulsing header */}
        <div className="bg-red-700 px-6 py-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-red-600 animate-pulse opacity-40" />
          <div className="relative">
            <div className="text-6xl mb-2">🆘</div>
            <div className="text-white font-black text-3xl tracking-wide">EMERGENCY SOS</div>
            <div className="text-red-200 text-base mt-1">Alert sent to all emergency contacts</div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🧓</span>
              <div>
                <div className="font-bold text-slate-800">{patient}</div>
                <div className="text-sm text-slate-500">Emergency activated at {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white rounded-xl p-3 border border-red-100 text-center">
                <div className="text-xs text-slate-400">Location sent</div>
                <div className="text-sm font-bold text-slate-700 mt-0.5">📍 Room 101</div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-red-100 text-center">
                <div className="text-xs text-slate-400">Response time</div>
                <div className="text-sm font-bold text-red-600 mt-0.5">{seconds}s elapsed</div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { label: "Caregiver Sarah Thompson notified", done: true },
              { label: "Family members alerted via SMS", done: seconds > 2 },
              { label: "Emergency services contacted", done: seconds > 5 },
              { label: "Location shared with all contacts", done: true },
            ].map((step) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${step.done ? "bg-emerald-500" : "bg-slate-200"}`}>
                  {step.done ? (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-pulse" />
                  )}
                </div>
                <span className={`text-sm font-medium ${step.done ? "text-slate-700" : "text-slate-400"}`}>{step.label}</span>
              </div>
            ))}
          </div>

          <button
            onClick={onDismiss}
            className="w-full py-3.5 rounded-2xl bg-slate-700 hover:bg-slate-800 text-white font-semibold text-base transition-colors cursor-pointer mt-2"
          >
            Cancel Emergency / I am safe
          </button>
        </div>
      </div>
    </div>
  );
}
