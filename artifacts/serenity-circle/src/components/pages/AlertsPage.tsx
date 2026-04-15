import type { User } from "@/App";
import Card from "@/components/Card";

interface Props {
  user: User;
}

const allAlerts = [
  { id: 1, patient: "Dorothy Williams", msg: "Blood pressure critically high: 155/95 mmHg", time: "10 min ago", level: "critical", read: false },
  { id: 2, patient: "Harold Smith", msg: "Heart rate elevated: 91 bpm — monitoring", time: "45 min ago", level: "warning", read: false },
  { id: 3, patient: "Margaret Johnson", msg: "Afternoon medication not yet taken", time: "1 hour ago", level: "warning", read: false },
  { id: 4, patient: "Dorothy Williams", msg: "Missed physiotherapy session at 11:00 AM", time: "3 hours ago", level: "info", read: true },
  { id: 5, patient: "Robert Davis", msg: "Morning check-in completed successfully", time: "5 hours ago", level: "success", read: true },
  { id: 6, patient: "Harold Smith", msg: "Medication administered by Sarah T.", time: "6 hours ago", level: "success", read: true },
  { id: 7, patient: "Margaret Johnson", msg: "Family visit logged — Emily Johnson", time: "Yesterday", level: "info", read: true },
];

const levelStyles: Record<string, { card: string; badge: string; icon: string }> = {
  critical: { card: "border-l-4 border-red-500 bg-red-50", badge: "bg-red-100 text-red-700", icon: "🚨" },
  warning: { card: "border-l-4 border-amber-400 bg-amber-50", badge: "bg-amber-100 text-amber-700", icon: "⚠️" },
  info: { card: "border-l-4 border-blue-400 bg-blue-50", badge: "bg-blue-100 text-blue-700", icon: "ℹ️" },
  success: { card: "border-l-4 border-emerald-400 bg-emerald-50", badge: "bg-emerald-100 text-emerald-700", icon: "✅" },
};

export default function AlertsPage({ user: _ }: Props) {
  const unread = allAlerts.filter((a) => !a.read);
  const read = allAlerts.filter((a) => a.read);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Alerts</h1>
          <p className="text-slate-500 text-lg mt-1">{unread.length} unread alerts</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium text-sm cursor-pointer transition-colors">
          Mark all as read
        </button>
      </div>

      {/* Unread */}
      <Card>
        <h2 className="text-lg font-semibold text-slate-700 mb-3">New Alerts</h2>
        <div className="space-y-2">
          {unread.map((a) => (
            <div key={a.id} className={`p-4 rounded-xl ${levelStyles[a.level].card}`}>
              <div className="flex items-start gap-3">
                <span className="text-xl mt-0.5">{levelStyles[a.level].icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-slate-800">{a.patient}</span>
                    <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${levelStyles[a.level].badge}`}>{a.level}</span>
                    <div className="w-2 h-2 rounded-full bg-blue-500 ml-1" title="Unread" />
                  </div>
                  <div className="text-sm text-slate-700">{a.msg}</div>
                  <div className="text-xs text-slate-400 mt-1">{a.time}</div>
                </div>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Dismiss</button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Read */}
      <Card>
        <h2 className="text-lg font-semibold text-slate-700 mb-3">Previous Alerts</h2>
        <div className="space-y-2">
          {read.map((a) => (
            <div key={a.id} className="p-4 rounded-xl border border-slate-100 bg-white opacity-70 hover:opacity-100 transition-opacity">
              <div className="flex items-start gap-3">
                <span className="text-xl mt-0.5">{levelStyles[a.level].icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-slate-700">{a.patient}</span>
                    <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${levelStyles[a.level].badge}`}>{a.level}</span>
                  </div>
                  <div className="text-sm text-slate-600">{a.msg}</div>
                  <div className="text-xs text-slate-400 mt-1">{a.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
