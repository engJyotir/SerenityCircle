import { useEffect, useState } from "react";
import type { FallAlert } from "@/context/AppContext";

interface Props {
  alert: FallAlert;
  onDismiss: () => void;
}

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function FallDetectionModal({ alert, onDismiss }: Props) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Red top bar with pulse */}
        <div className="bg-red-600 px-6 py-5 flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-3xl">⚠️</span>
            </div>
            <div className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
          </div>
          <div>
            <div className="text-white font-bold text-xl leading-tight">Fall Detected!</div>
            <div className="text-red-100 text-sm">Emergency response initiated</div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-white text-xs font-medium">Response time</div>
            <div className="text-white font-bold text-lg">{seconds}s</div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Patient info */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🧓</span>
              <div>
                <div className="font-bold text-slate-800 text-lg">{alert.patient}</div>
                <div className="text-sm text-slate-500">Patient · Elderly Care Unit</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-white rounded-xl p-3 border border-red-100">
                <div className="text-xs text-slate-400 font-medium">Location</div>
                <div className="text-sm font-bold text-slate-700 mt-0.5">📍 {alert.location}</div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-red-100">
                <div className="text-xs text-slate-400 font-medium">Detected at</div>
                <div className="text-sm font-bold text-slate-700 mt-0.5">🕐 {formatTime(alert.timestamp)}</div>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            {[
              { label: "Alerting assigned caregiver", done: true },
              { label: "Notifying family members", done: true },
              { label: "Emergency services on standby", done: seconds > 3 },
            ].map((step) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? "bg-emerald-500" : "bg-slate-200"}`}>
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

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              className="py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer"
              onClick={onDismiss}
            >
              False Alarm
            </button>
            <button
              className="py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors cursor-pointer"
              onClick={onDismiss}
            >
              Confirm & Respond
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
